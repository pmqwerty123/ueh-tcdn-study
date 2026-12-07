/* ==========================================================================
   UEH Tài chính Doanh nghiệp — Interactive Learning App & Calculators
   Pure client-side ES6, zero fetch(), file:// and http://localhost compatible.
   Also Node.js-compatible for unit-testing window.TCDN_CALC.
   ========================================================================== */

(function (globalScope) {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PURE FINANCIAL CALCULATOR HELPERS (window.TCDN_CALC)
     Convention: ALL percentage rate inputs (apr, r, perpR, T, R0, RD, TC, d, R, R_annual)
     are expressed in percentage points (e.g. 12 means 12%, 40 means 40%).
     Percentage outputs (EAR, IRR, RE, WACC, periodRate, APR, rDailyPct) are also in %.
     ------------------------------------------------------------------------ */

  function toNum(val, fallback = 0) {
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  /**
   * (1) Discounted Cash Flow (DCF): APR -> EAR, Annuities, Deferred Perpetuity
   * @param {Object} p
   * @param {number} p.apr - Annual Percentage Rate in % (e.g. 12 for 12%)
   * @param {number} [p.compFreq=2] - Custom compounding periods per year (e.g. 2, 12, 365)
   * @param {number} p.c - Annuity cash flow per period
   * @param {number} p.r - Annuity discount/compounding rate per period in %
   * @param {number} p.n - Number of annuity periods
   * @param {number} p.perpC1 - First perpetuity cash flow C_{firstPeriod}
   * @param {number} p.perpR - Perpetuity discount rate per period in %
   * @param {number} [p.firstPeriod=1] - Period t when the first perpetuity cash flow occurs (t >= 1)
   */
  function calcDCF(p = {}) {
    const aprPct = toNum(p.apr, 12);
    const compFreq = Math.max(1, toNum(p.compFreq, 2));
    const c = toNum(p.c, 1000);
    const rPct = toNum(p.r, 10);
    const n = Math.max(0, toNum(p.n, 5));
    const perpC1 = toNum(p.perpC1, 500);
    const perpRPct = toNum(p.perpR, 8);
    const firstPeriod = Math.max(1, Math.floor(toNum(p.firstPeriod, 5)));

    const apr = aprPct / 100;
    const earMonthly = (Math.pow(1 + apr / 12, 12) - 1) * 100;
    const earQuarterly = (Math.pow(1 + apr / 4, 4) - 1) * 100;
    const earCustom = (Math.pow(1 + apr / compFreq, compFreq) - 1) * 100;
    const earContinuous = (Math.exp(apr) - 1) * 100;

    const r = rPct / 100;
    let pvOrdinary;
    let fvOrdinary;
    if (Math.abs(r) < 1e-12) {
      pvOrdinary = c * n;
      fvOrdinary = c * n;
    } else {
      pvOrdinary = c * (1 - Math.pow(1 + r, -n)) / r;
      fvOrdinary = c * (Math.pow(1 + r, n) - 1) / r;
    }
    const pvDue = pvOrdinary * (1 + r);
    const fvDue = fvOrdinary * (1 + r);

    const pr = perpRPct / 100;
    let pvAtPrevPeriod = null;
    let pv0 = null;
    if (pr > 0) {
      pvAtPrevPeriod = perpC1 / pr;
      pv0 = pvAtPrevPeriod / Math.pow(1 + pr, firstPeriod - 1);
    }

    return {
      earMonthly,
      earQuarterly,
      earCustom,
      compFreq,
      earContinuous,
      pvOrdinary,
      fvOrdinary,
      pvDue,
      fvDue,
      firstPeriod,
      pvAtPrevPeriod,
      pv0
    };
  }

  /**
   * Parse comma/semicolon/whitespace-separated cash flow strings or arrays.
   */
  function parseCashFlows(input) {
    if (Array.isArray(input)) {
      return input.map(Number).filter((x) => Number.isFinite(x));
    }
    if (typeof input === 'string') {
      return input
        .split(/[\s,;]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map(Number)
        .filter((x) => Number.isFinite(x));
    }
    return [];
  }

  function npvAtRate(cfs, rate) {
    let total = 0;
    for (let t = 0; t < cfs.length; t++) {
      total += cfs[t] / Math.pow(1 + rate, t);
    }
    return total;
  }

  function solveAllIRRs(cfs) {
    if (cfs.length < 2) return [];
    let signChanges = 0;
    let lastSign = 0;
    for (let i = 0; i < cfs.length; i++) {
      const s = cfs[i] > 0 ? 1 : cfs[i] < 0 ? -1 : 0;
      if (s !== 0) {
        if (lastSign !== 0 && s !== lastSign) signChanges++;
        lastSign = s;
      }
    }
    if (signChanges === 0) return [];

    // Sample grid across (-0.98, 10.0) to bracket all real IRRs
    const grid = [];
    for (let r = -0.98; r < 0.5; r += 0.005) grid.push(r);
    for (let r = 0.5; r < 2.0; r += 0.01) grid.push(r);
    for (let r = 2.0; r <= 10.0; r += 0.05) grid.push(r);

    const roots = [];
    const bisect = (lo, hi) => {
      let a = lo;
      let b = hi;
      let fa = npvAtRate(cfs, a);
      for (let iter = 0; iter < 90; iter++) {
        const mid = 0.5 * (a + b);
        const fm = npvAtRate(cfs, mid);
        if (Math.abs(fm) < 1e-11 || Math.abs(b - a) < 1e-11) return mid;
        if ((fa > 0 && fm > 0) || (fa < 0 && fm < 0)) {
          a = mid;
          fa = fm;
        } else {
          b = mid;
        }
      }
      return 0.5 * (a + b);
    };

    for (let i = 0; i < grid.length - 1; i++) {
      const r1 = grid[i];
      const r2 = grid[i + 1];
      const f1 = npvAtRate(cfs, r1);
      const f2 = npvAtRate(cfs, r2);
      if (!Number.isFinite(f1) || !Number.isFinite(f2)) continue;
      if (Math.abs(f1) < 1e-9) {
        if (roots.every((existing) => Math.abs(existing - r1) > 1e-5)) {
          roots.push(r1);
        }
      } else if (f1 * f2 < 0) {
        const root = bisect(r1, r2);
        if (roots.every((existing) => Math.abs(existing - root) > 1e-5)) {
          roots.push(root);
        }
      }
    }
    return roots.map((r) => r * 100);
  }

  /**
   * (2) Capital Budgeting: NPV, PI, Simple Payback, Discounted Payback, IRR
   * @param {Object} p
   * @param {number[]|string} p.cashFlows - [CF0, CF1, ...] or comma-separated string
   * @param {number} p.r - Discount rate / WACC in % (e.g. 10 for 10%)
   */
  function calcCapitalBudget(p = {}) {
    const cfs = parseCashFlows(p.cashFlows !== undefined ? p.cashFlows : [-1000, 400, 400, 400, 400]);
    const rPct = toNum(p.r, 10);
    const rate = rPct / 100;

    if (cfs.length === 0) {
      return {
        cashFlows: [],
        npv: null,
        pvInflows: null,
        pi: null,
        payback: null,
        discountedPayback: null,
        irr: null,
        allIrrs: [],
        hasMultipleSignChanges: false
      };
    }

    const npv = npvAtRate(cfs, rate);
    const pvInflows = cfs.slice(1).reduce((acc, cf, idx) => acc + cf / Math.pow(1 + rate, idx + 1), 0);
    const pi = cfs[0] < 0 ? pvInflows / Math.abs(cfs[0]) : null;

    // Simple Payback
    let payback = null;
    if (cfs[0] < 0) {
      let cum = cfs[0];
      for (let t = 1; t < cfs.length; t++) {
        const prev = cum;
        cum += cfs[t];
        if (cum >= 0 && cfs[t] > 0) {
          payback = (t - 1) + Math.abs(prev) / cfs[t];
          break;
        }
      }
    } else {
      payback = 0;
    }

    // Discounted Payback
    let discountedPayback = null;
    if (cfs[0] < 0) {
      let dCum = cfs[0];
      for (let t = 1; t < cfs.length; t++) {
        const dPrev = dCum;
        const dcf = cfs[t] / Math.pow(1 + rate, t);
        dCum += dcf;
        if (dCum >= 0 && dcf > 0) {
          discountedPayback = (t - 1) + Math.abs(dPrev) / dcf;
          break;
        }
      }
    } else {
      discountedPayback = 0;
    }

    // Sign change count
    let signChanges = 0;
    let lastSign = 0;
    for (let i = 0; i < cfs.length; i++) {
      const s = cfs[i] > 0 ? 1 : cfs[i] < 0 ? -1 : 0;
      if (s !== 0) {
        if (lastSign !== 0 && s !== lastSign) signChanges++;
        lastSign = s;
      }
    }

    const allIrrs = solveAllIRRs(cfs);
    let irr = null;
    if (allIrrs.length > 0) {
      const nonNeg = allIrrs.filter((x) => x >= -1e-6).sort((a, b) => a - b);
      irr = nonNeg.length > 0 ? nonNeg[0] : allIrrs[allIrrs.length - 1];
    }

    return {
      cashFlows: cfs,
      npv,
      pvInflows,
      pi,
      payback,
      discountedPayback,
      irr,
      allIrrs,
      hasMultipleSignChanges: signChanges > 1
    };
  }

  /**
   * (3) Gitman Ch 13: Operating Breakeven, DOL, DFL, DTL, Financial Breakeven
   * @param {Object} p
   * @param {number} p.Q - Units sold
   * @param {number} p.P - Selling price per unit
   * @param {number} p.VC - Variable operating cost per unit
   * @param {number} p.FC - Fixed operating costs
   * @param {number} p.I - Interest expense
   * @param {number} p.PD - Preferred stock dividends
   * @param {number} p.T - Corporate tax rate in % (e.g. 40 for 40%)
   */
  function calcGitmanLeverage(p = {}) {
    const Q = toNum(p.Q, 10000);
    const P = toNum(p.P, 50);
    const VC = toNum(p.VC, 30);
    const FC = toNum(p.FC, 120000);
    const I = toNum(p.I, 20000);
    const PD = toNum(p.PD, 12000);
    const taxPct = toNum(p.T, 40);
    const T = taxPct / 100;

    const unitCM = P - VC;
    const Q_BE = unitCM > 0 ? FC / unitCM : null;
    const S_BE = (P > 0 && unitCM > 0) ? FC / (1 - VC / P) : null;

    const contributionMargin = Q * unitCM;
    const EBIT = contributionMargin - FC;
    const DOL = EBIT !== 0 ? contributionMargin / EBIT : null;

    const pdGrossUp = (1 - T) !== 0 ? PD / (1 - T) : null;
    const EBIT_finBE = pdGrossUp !== null ? I + pdGrossUp : null;
    const dflDenom = pdGrossUp !== null ? (EBIT - I - pdGrossUp) : null;
    const DFL = (dflDenom !== null && dflDenom !== 0) ? EBIT / dflDenom : null;
    const DTL = (DOL !== null && DFL !== null) ? DOL * DFL : null;

    const EBT = EBIT - I;
    const netIncome = EBT * (1 - T);
    const availableToCommon = netIncome - PD;

    return {
      Q_BE,
      S_BE,
      contributionMargin,
      EBIT,
      DOL,
      DFL,
      DTL,
      pdGrossUp,
      EBIT_finBE,
      EBT,
      netIncome,
      availableToCommon
    };
  }

  /**
   * (4) Ross Ch 16: Modigliani–Miller (MM) No-Tax vs. With-Corporate-Tax
   * @param {Object} p
   * @param {number} p.EBIT - Expected perpetual EBIT
   * @param {number} p.R0 - Unlevered cost of equity in % (e.g. 12)
   * @param {number} p.RD - Cost of debt in % (e.g. 8)
   * @param {number} p.D - Market value of debt
   * @param {number} p.TC - Corporate tax rate in % (e.g. 25)
   */
  function calcMM(p = {}) {
    const EBIT = toNum(p.EBIT, 256000);
    const R0Pct = toNum(p.R0, 12);
    const RDPct = toNum(p.RD, 8);
    const D = toNum(p.D, 800000);
    const TCPct = toNum(p.TC, 25);

    const r0 = R0Pct / 100;
    const rd = RDPct / 100;
    const tc = TCPct / 100;

    // No-Tax World
    const vuNoTax = r0 > 0 ? EBIT / r0 : null;
    const vlNoTax = vuNoTax;
    const eNoTax = vlNoTax !== null ? vlNoTax - D : null;
    const reNoTax = (eNoTax !== null && eNoTax > 0)
      ? (r0 + (D / eNoTax) * (r0 - rd)) * 100
      : null;
    const waccNoTax = R0Pct;

    // With-Corporate-Tax World
    const vuTax = r0 > 0 ? (EBIT * (1 - tc)) / r0 : null;
    const pvTaxShield = tc * D;
    const vlTax = vuTax !== null ? vuTax + pvTaxShield : null;
    const eTax = vlTax !== null ? vlTax - D : null;
    const reTax = (eTax !== null && eTax > 0)
      ? (r0 + (D / eTax) * (1 - tc) * (r0 - rd)) * 100
      : null;
    const waccTax = (vlTax !== null && vlTax > 0 && reTax !== null)
      ? ((eTax / vlTax) * (reTax / 100) + (D / vlTax) * rd * (1 - tc)) * 100
      : null;

    return {
      noTax: {
        V_U: vuNoTax,
        V_L: vlNoTax,
        E: eNoTax,
        R_E: reNoTax,
        WACC: waccNoTax,
        PV_TaxShield: 0
      },
      withTax: {
        V_U: vuTax,
        V_L: vlTax,
        E: eTax,
        R_E: reTax,
        WACC: waccTax,
        PV_TaxShield: pvTaxShield
      }
    };
  }

  /**
   * (5) Ross Ch 26 & 28: Operating/Cash Cycle & Trade Credit EAR
   * @param {Object} p
   * @param {number} p.invPeriod - Inventory period (days)
   * @param {number} p.arPeriod - Accounts Receivable period (days)
   * @param {number} p.apPeriod - Accounts Payable period (days)
   * @param {number} p.d - Cash discount percentage in % (e.g. 2 for 2/10, net 30)
   * @param {number} p.discDays - Discount window (days, e.g. 10)
   * @param {number} p.netDays - Net credit period (days, e.g. 30)
   */
  function calcCashCycleAndCredit(p = {}) {
    const invPeriod = toNum(p.invPeriod, 60);
    const arPeriod = toNum(p.arPeriod, 45);
    const apPeriod = toNum(p.apPeriod, 35);

    const operatingCycle = invPeriod + arPeriod;
    const cashCycle = operatingCycle - apPeriod;

    const d = toNum(p.d, 2);
    const discDays = toNum(p.discDays, 10);
    const netDays = toNum(p.netDays, 30);

    const creditDays = netDays - discDays;
    let periodRate = null;
    let periodsPerYear = null;
    let apr = null;
    let ear = null;

    if (d >= 0 && d < 100 && creditDays > 0) {
      const frac = d / (100 - d);
      periodRate = frac * 100;
      periodsPerYear = 365 / creditDays;
      apr = periodRate * periodsPerYear;
      ear = (Math.pow(1 + frac, periodsPerYear) - 1) * 100;
    }

    return {
      operatingCycle,
      cashCycle,
      creditDays,
      periodsPerYear,
      periodRate,
      apr,
      ear
    };
  }

  /**
   * (6a) Baumol Cash Management Model
   * @param {Object} p - { T: total annual cash needed, F: fixed cost per transfer, R: annual opportunity rate in % }
   */
  function calcBaumol(p = {}) {
    const T = toNum(p.T, 1200000);
    const F = toNum(p.F, 50);
    const RPct = toNum(p.R, 6);
    const r = RPct / 100;

    if (T <= 0 || F <= 0 || r <= 0) {
      return { cStar: null, avgCash: null, trades: null, opportunityCost: null, tradingCost: null, totalCost: null };
    }
    const cStar = Math.sqrt((2 * F * T) / r);
    const avgCash = cStar / 2;
    const trades = T / cStar;
    const opportunityCost = avgCash * r;
    const tradingCost = trades * F;
    const totalCost = opportunityCost + tradingCost;
    return { cStar, avgCash, trades, opportunityCost, tradingCost, totalCost };
  }

  /**
   * (6b) Miller-Orr Cash Management Model
   * @param {Object} p - { L: lower limit, F: fixed transaction cost, sigmaDaily: daily cash flow std dev, R_annual: annual interest rate in % }
   */
  function calcMillerOrr(p = {}) {
    const L = toNum(p.L, 10000);
    const F = toNum(p.F, 50);
    const sigmaDaily = toNum(p.sigmaDaily, 2000);
    const rAnnualPct = toNum(p.R_annual, 7.3);

    const rDaily = (rAnnualPct / 100) / 365;
    if (F <= 0 || sigmaDaily < 0 || rDaily <= 0) {
      return { rDailyPct: rDaily * 100, spread: null, zStar: null, hStar: null, avgCash: null };
    }
    const spread = Math.cbrt((3 * F * sigmaDaily * sigmaDaily) / (4 * rDaily));
    const zStar = L + spread;
    const hStar = 3 * zStar - 2 * L;
    const avgCash = (4 * zStar - L) / 3;
    return { rDailyPct: rDaily * 100, spread, zStar, hStar, avgCash };
  }

  /**
   * (6c) Economic Order Quantity (EOQ) & Reorder Point (ROP)
   * @param {Object} p - { D: annual demand, T_order: fixed order cost, CC: annual carrying cost per unit, dailyUsage, leadTime, safetyStock }
   */
  function calcEOQ(p = {}) {
    const D = toNum(p.D, 24000);
    const T_order = toNum(p.T_order, 150);
    const CC = toNum(p.CC, 5);
    const dailyUsage = toNum(p.dailyUsage, 80);
    const leadTime = toNum(p.leadTime, 5);
    const safetyStock = toNum(p.safetyStock, 100);

    if (D <= 0 || T_order <= 0 || CC <= 0) {
      return { qStar: null, ordersPerYear: null, avgInventory: null, carryingCost: null, restockingCost: null, totalCost: null, rop: dailyUsage * leadTime + safetyStock };
    }
    const qStar = Math.sqrt((2 * T_order * D) / CC);
    const ordersPerYear = D / qStar;
    const avgInventory = qStar / 2;
    const carryingCost = avgInventory * CC;
    const restockingCost = ordersPerYear * T_order;
    const totalCost = carryingCost + restockingCost;
    const rop = dailyUsage * leadTime + safetyStock;
    return { qStar, ordersPerYear, avgInventory, carryingCost, restockingCost, totalCost, rop };
  }

  /**
   * (6) Combined Cash (Baumol + Miller-Orr) & Inventory (EOQ)
   */
  function calcCashAndEOQ(p = {}) {
    return {
      baumol: calcBaumol(p.baumol || p),
      millerOrr: calcMillerOrr(p.millerOrr || p),
      eoq: calcEOQ(p.eoq || p)
    };
  }

  const TCDN_CALC = {
    calcDCF,
    calcCapitalBudget,
    calcGitmanLeverage,
    calcMM,
    calcCashCycleAndCredit,
    calcBaumol,
    calcMillerOrr,
    calcEOQ,
    calcCashAndEOQ
  };

  if (typeof window !== 'undefined') {
    window.TCDN_CALC = TCDN_CALC;
  } else if (globalScope) {
    globalScope.TCDN_CALC = TCDN_CALC;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TCDN_CALC };
  }

  // Stop here when imported inside Node.js without a DOM (e.g., unit tests).
  if (typeof document === 'undefined') {
    return;
  }

  /* ------------------------------------------------------------------------
     2. BROWSER APPLICATION STATE & STORAGE
     ------------------------------------------------------------------------ */

  const STORAGE_KEYS = {
    THEME: 'tcdn_theme',
    COMPLETED_CHAPTERS: 'tcdn_completed_chapters',
    MASTERED_FLASHCARDS: 'tcdn_mastered_flashcards',
    QUIZ_BEST: 'tcdn_quiz_best'
  };

  const BLOCK_ORDER = [
    'Khối 1: Nền tảng & Định giá',
    'Khối 2: Tài trợ dài hạn, Đòn bẩy & Cấu trúc vốn',
    'Khối 3: Chính sách Cổ tức',
    'Khối 4: Tài chính Ngắn hạn'
  ];

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota / private mode errors
    }
  }

  function getData() {
    const raw = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [] };
    const chapters = [...(raw.chapters || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
    return {
      chapters,
      mcqs: raw.mcqs || [],
      writtenProblems: raw.writtenProblems || [],
      flashcards: raw.flashcards || []
    };
  }

  const state = {
    view: 'overview', // overview | chapters | formulas | flashcards | calculators | exam
    selectedChapterId: null,
    chapterSearch: '',
    mobileSidebarOpen: false,

    formulaChapterFilter: 'all',
    formulaSearch: '',

    fcChapterFilter: 'all',
    fcOnlyUnmastered: false,
    fcOrderIds: null,
    fcIndex: 0,
    fcFlipped: false,

    activeCalc: 'dcf', // dcf | capbudget | gitman | mm | cashcycle | casheoq

    examSubTab: 'mcq', // mcq | written
    examMode: 'mock', // mock (40q 75m) | practice
    practiceChapter: 'all',
    practiceType: 'all',
    examCurrentIdx: 0,
    examAnswers: {}, // { mcqId: 'A'|'B'|'C'|'D' }
    examFlags: {}, // { mcqId: true }
    examSubmitted: false,
    examShowOnlyWrong: false,
    examSecondsLeft: 75 * 60,
    examTimerRunning: false,
    examTimerId: null,
    examElapsedSeconds: 0,

    writtenOpenParts: {} // { `${probId}-${partIdx}`: true }
  };

  /* ------------------------------------------------------------------------
     3. RICH TEXT & KATEX HELPERS
     ------------------------------------------------------------------------ */

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Formats prose containing $...$ / $$...$$ math and simple markdown/HTML safely.
   * Inside math blocks, < and > are escaped so HTML parser never breaks on $r < g$,
   * while KaTeX auto-render reads textContent seamlessly.
   */
  function formatRichText(input) {
    if (input === null || input === undefined) return '';
    const text = String(input);
    const mathTokens = [];
    const mathRegex = /(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])+\$)/g;

    const withPlaceholders = text.replace(mathRegex, (match) => {
      const idx = mathTokens.length;
      mathTokens.push(
        match
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
      );
      return `\u0000MATH${idx}END\u0000`;
    });

    let out = escapeHtml(withPlaceholders);
    out = out
      .replace(/&lt;(\/?(?:strong|b|em|i|code|br\s*\/?))&gt;/gi, '<$1>')
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^\s*\n](?:[^\n*]*?[^\s*\n])?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');

    return out.replace(/\u0000MATH(\d+)END\u0000/g, (_, idx) => mathTokens[Number(idx)] || '');
  }

  /**
   * For promptHtml (explicit HTML in writtenProblems): escape < / > inside $...$ math spans
   * and bare <digit comparisons (e.g. <270) so browsers never treat them as HTML tags.
   */
  function sanitizePromptHtml(html) {
    if (!html) return '';
    return String(html)
      .replace(/<(?=\d)/g, '&lt;')
      .replace(/(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])+\$)/g, (m) =>
        m.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      );
  }

  function renderMath(el) {
    if (!el || typeof window === 'undefined') return;
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        // Never crash app on malformed math
      }
    }
  }

  function fmtNum(val, decimals = 2) {
    if (val === null || val === undefined || !Number.isFinite(val)) return 'N/A';
    return val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function fmtInt(val) {
    if (val === null || val === undefined || !Number.isFinite(val)) return 'N/A';
    return Math.round(val).toLocaleString('en-US');
  }

  function fmtPct(val, decimals = 2) {
    if (val === null || val === undefined || !Number.isFinite(val)) return 'N/A';
    return `${fmtNum(val, decimals)}%`;
  }

  /* ------------------------------------------------------------------------
     4. PROGRESS HELPERS
     ------------------------------------------------------------------------ */

  function getCompletedChapters() {
    return new Set(readStorage(STORAGE_KEYS.COMPLETED_CHAPTERS, []));
  }

  function toggleChapterCompleted(chapterId) {
    const set = getCompletedChapters();
    if (set.has(chapterId)) set.delete(chapterId);
    else set.add(chapterId);
    writeStorage(STORAGE_KEYS.COMPLETED_CHAPTERS, Array.from(set));
  }

  function getMasteredFlashcards() {
    return new Set(readStorage(STORAGE_KEYS.MASTERED_FLASHCARDS, []));
  }

  function toggleFlashcardMastered(fcId) {
    const set = getMasteredFlashcards();
    if (set.has(fcId)) set.delete(fcId);
    else set.add(fcId);
    writeStorage(STORAGE_KEYS.MASTERED_FLASHCARDS, Array.from(set));
  }

  function getQuizBest() {
    return readStorage(STORAGE_KEYS.QUIZ_BEST, null);
  }

  /* ------------------------------------------------------------------------
     5. NAVIGATION & THEME
     ------------------------------------------------------------------------ */

  function setView(viewName, opts = {}) {
    state.view = viewName;
    if (opts.chapterId) state.selectedChapterId = opts.chapterId;

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Close mobile menu
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-nav-toggle');
    if (nav) nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');

    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateThemeUI() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const icon = document.getElementById('theme-icon');
    const label = document.getElementById('theme-label');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, next);
    } catch (e) {}
    updateThemeUI();
  }

  /* ------------------------------------------------------------------------
     6. VIEW 1: OVERVIEW & ROADMAP
     ------------------------------------------------------------------------ */

  function renderOverview() {
    const { chapters, mcqs, flashcards } = getData();
    const completed = getCompletedChapters();
    const mastered = getMasteredFlashcards();
    const quizBest = getQuizBest();

    const completedCount = chapters.filter((c) => completed.has(c.id)).length;
    const totalChapters = chapters.length || 12;
    const chPct = totalChapters ? Math.round((completedCount / totalChapters) * 100) : 0;

    const masteredCount = flashcards.filter((f) => mastered.has(f.id)).length;
    const totalFc = flashcards.length;
    const fcPct = totalFc ? Math.round((masteredCount / totalFc) * 100) : 0;

    const firstUnfinished = chapters.find((c) => !completed.has(c.id)) || chapters[0];

    const blocksHtml = BLOCK_ORDER.map((blockName) => {
      const group = chapters.filter((c) => c.block === blockName);
      if (group.length === 0) return '';
      const doneInBlock = group.filter((c) => completed.has(c.id)).length;

      return `
        <div class="block-group">
          <div class="block-group-head">
            <div class="block-group-title">${escapeHtml(blockName)}</div>
            <span class="badge ${doneInBlock === group.length ? 'badge-success' : 'badge-navy'}">
              ${doneInBlock}/${group.length} chương đã học
            </span>
          </div>
          <div class="roadmap-cards">
            ${group
              .map((ch) => {
                const isDone = completed.has(ch.id);
                return `
                  <button type="button" class="roadmap-card ${isDone ? 'completed' : ''}" data-jump-chapter="${escapeHtml(ch.id)}">
                    <div class="roadmap-card-top">
                      <span class="badge badge-teal">${escapeHtml(ch.chapterLabel)}</span>
                      ${isDone ? '<span class="badge badge-success">✓ Đã học</span>' : `<span class="badge badge-navy">Chương ${ch.order}</span>`}
                    </div>
                    <div class="roadmap-card-title">${escapeHtml(ch.title)}</div>
                    <div class="roadmap-card-en">${escapeHtml(ch.englishTitle || '')}</div>
                    <div class="roadmap-card-meta">
                      <span>⏱ ~${ch.readMinutes || 15} phút</span>
                      <span>${(ch.keyFormulas || []).length} công thức →</span>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="hero-banner">
        <div class="hero-copy">
          <div class="hero-kicker">UEH • Học phần Tài chính Doanh nghiệp</div>
          <h1>Chinh phục KTHP Tài chính Doanh nghiệp</h1>
          <p>
            Hệ thống ôn tập toàn diện 12 chương chuẩn giáo trình <strong>Ross (12e)</strong> &amp; <strong>Gitman (Ch 13)</strong>,
            tổng hợp bẫy thi UEH, bảng công thức in PDF, Flashcards, 6 máy tính tài chính và đề thi thử 40 câu + 6 bài tự luận.
          </p>
          <div class="hero-actions">
            ${
              firstUnfinished
                ? `<button type="button" class="btn btn-hero-primary" id="hero-continue-btn" data-jump-chapter="${escapeHtml(firstUnfinished.id)}">
                    ${completedCount > 0 ? 'Tiếp tục học: ' : 'Bắt đầu học: '}${escapeHtml(firstUnfinished.chapterLabel)}
                   </button>`
                : ''
            }
            <button type="button" class="btn btn-hero-ghost" id="hero-mock-btn">📝 Thi thử KTHP (40 câu • 75 phút)</button>
            <button type="button" class="btn btn-hero-ghost" id="hero-calc-btn">🧮 Mở 6 Máy tính Tài chính</button>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="Tiến độ học tập">
        <div class="stat-card">
          <div class="stat-label">Tiến độ 12 Chương</div>
          <div class="stat-value">${completedCount} / ${totalChapters} <span style="font-size:0.95rem;font-weight:600;color:var(--text-soft)">(${chPct}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${chPct}%"></div></div>
          <div class="stat-sub">Lưu tự động trên trình duyệt (localStorage)</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">Điểm thi thử cao nhất</div>
          <div class="stat-value">${quizBest ? `${quizBest.score}/${quizBest.total} (${quizBest.pct}%)` : 'Chưa thi'}</div>
          <div class="stat-sub">${quizBest ? `Lần đạt tốt nhất: ${escapeHtml(quizBest.date || '')}` : `Ngân hàng ${mcqs.length} câu chuẩn UEH`}</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">Flashcards đã thuộc</div>
          <div class="stat-value">${masteredCount} / ${totalFc} <span style="font-size:0.95rem;font-weight:600;color:var(--text-soft)">(${fcPct}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${fcPct}%"></div></div>
          <div class="stat-sub">Ôn nhanh thuật ngữ &amp; công thức song ngữ</div>
        </div>
      </section>

      <section>
        <div class="section-header-row">
          <div>
            <h2>Lộ trình 4 Khối Kiến thức (12 Chương)</h2>
            <p style="color:var(--text-soft);margin:0;">Nhấp vào bất kỳ chương nào để đi thẳng đến bài giảng trực giác, ví dụ giải chi tiết và bẫy thi UEH.</p>
          </div>
        </div>
        <div class="roadmap-blocks">${blocksHtml}</div>
      </section>

      <section class="exam-briefing">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h3>Cấu trúc Đề thi KTHP UEH &amp; Lưu ý từ Test Bank Ross 12e</h3>
          <span class="badge badge-amber">Chiến lược thi UEH</span>
        </div>
        <div class="briefing-grid">
          <div class="briefing-box">
            <h4>1. Hình thức Thi LMS (100% Trắc nghiệm)</h4>
            <p style="font-size:0.9rem;color:var(--text-muted);">
              Thường gồm <strong>25–40 câu trắc nghiệm</strong> trong <strong>60–75 phút</strong>. Nhiều câu hỏi trích/biến đổi trực tiếp từ
              <em>Ngân hàng câu hỏi_Testbank TCDN</em> (Ross 12e) kèm thuật ngữ song ngữ Anh–Việt.
            </p>
          </div>
          <div class="briefing-box">
            <h4>2. Hình thức Thi Kết hợp (Hybrid)</h4>
            <p style="font-size:0.9rem;color:var(--text-muted);">
              Kết hợp <strong>Trắc nghiệm lý thuyết/tính nhanh</strong> + <strong>Tự luận tổng hợp</strong> (bài tập dòng tiền DCF/NPV,
              đòn bẩy Gitman–MM, chu kỳ tiền mặt, EOQ &amp; tín dụng thương mại).
            </p>
          </div>
          <div class="briefing-box">
            <h4>3. Top Bẫy hay ra nhất ở UEH</h4>
            <p style="font-size:0.9rem;color:var(--text-muted);">
              Quên gross-up cổ tức ưu đãi <code>PD/(1-T)</code> trong DFL; dùng APR thay vì EAR <code>365/(net-disc)</code> cho tín dụng thương mại;
              nhầm lãi suất năm vs. ngày trong Miller–Orr; lệch 1 kỳ trong Niên kim đều đầu kỳ &amp; Niên kim vĩnh cửu hoãn lại; quên <code>+1</code> trong bầu cử tích lũy.
            </p>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     7. VIEW 2: LEARN 12 CHAPTERS
     ------------------------------------------------------------------------ */

  function chapterMatchesSearch(ch, q) {
    if (!q) return true;
    const hay = [
      ch.chapterLabel,
      ch.title,
      ch.englishTitle,
      ch.summary,
      ...(ch.examTraps || []),
      ...(ch.keyFormulas || []).map((f) => `${f.name} ${f.latex} ${f.tip}`),
      ...(ch.sections || []).map((s) =>
        [
          s.heading,
          s.intuition,
          ...(s.bullets || []),
          ...(s.formulas || []).map((f) => `${f.label} ${f.latex} ${f.note}`)
        ].join(' ')
      )
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q.toLowerCase());
  }

  function renderChaptersView() {
    const { chapters } = getData();
    if (chapters.length === 0) {
      return '<div class="empty-state">Chưa có dữ liệu chương học trong <code>window.TCDN_DATA.chapters</code>.</div>';
    }

    if (!state.selectedChapterId || !chapters.some((c) => c.id === state.selectedChapterId)) {
      state.selectedChapterId = chapters[0].id;
    }

    const completed = getCompletedChapters();
    const query = state.chapterSearch.trim();
    const filtered = chapters.filter((c) => chapterMatchesSearch(c, query));

    const currentIdx = chapters.findIndex((c) => c.id === state.selectedChapterId);
    const ch = chapters[currentIdx >= 0 ? currentIdx : 0];
    const prevCh = currentIdx > 0 ? chapters[currentIdx - 1] : null;
    const nextCh = currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : null;
    const isDone = completed.has(ch.id);

    const sidebarGroupsHtml = BLOCK_ORDER.map((blockName) => {
      const inBlock = filtered.filter((c) => c.block === blockName);
      if (inBlock.length === 0) return '';
      return `
        <div class="sidebar-block-title">${escapeHtml(blockName)}</div>
        ${inBlock
          .map((item) => {
            const done = completed.has(item.id);
            const active = item.id === ch.id;
            return `
              <button type="button" class="sidebar-ch-btn ${active ? 'active' : ''}" data-select-chapter="${escapeHtml(item.id)}">
                <div>
                  <span class="sidebar-ch-label">${escapeHtml(item.chapterLabel)}</span>
                  <span class="sidebar-ch-name">${escapeHtml(item.title)}</span>
                </div>
                ${done ? '<span class="sidebar-done-dot" title="Đã học">✓</span>' : ''}
              </button>
            `;
          })
          .join('')}
      `;
    }).join('');

    const sectionsHtml = (ch.sections || [])
      .map((sec, idx) => {
        const bulletsHtml =
          sec.bullets && sec.bullets.length
            ? `<ul class="bullet-list">${sec.bullets.map((b) => `<li>${formatRichText(b)}</li>`).join('')}</ul>`
            : '';

        const formulasHtml =
          sec.formulas && sec.formulas.length
            ? `<div class="formulas-stack">
                ${sec.formulas
                  .map(
                    (f) => `
                    <div class="formula-box">
                      ${f.label ? `<div class="formula-label">${formatRichText(f.label)}</div>` : ''}
                      <div class="formula-math">$$${escapeHtml(f.latex)}$$</div>
                      ${f.note ? `<div class="formula-note">${formatRichText(f.note)}</div>` : ''}
                    </div>
                  `
                  )
                  .join('')}
               </div>`
            : '';

        const tableHtml =
          sec.table && sec.table.headers && sec.table.rows
            ? `<div class="table-wrap table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>${sec.table.headers.map((h) => `<th>${formatRichText(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${sec.table.rows
                      .map((row) => `<tr>${row.map((cell) => `<td>${formatRichText(cell)}</td>`).join('')}</tr>`)
                      .join('')}
                  </tbody>
                </table>
               </div>`
            : '';

        const headingHtml = /^\s*\d+(\.\d+)*[\.\:\s\-\)]/.test(sec.heading || '')
          ? formatRichText(sec.heading)
          : `${idx + 1}. ${formatRichText(sec.heading)}`;

        return `
          <section class="chapter-section-card">
            <h3>${headingHtml}</h3>
            ${
              sec.intuition
                ? `<div class="intuition-box">
                    <span class="intuition-label">💡 Trực giác cốt lõi</span>
                    <div>${formatRichText(sec.intuition)}</div>
                   </div>`
                : ''
            }
            ${bulletsHtml}
            ${formulasHtml}
            ${tableHtml}
          </section>
        `;
      })
      .join('');

    const examplesHtml =
      ch.examples && ch.examples.length
        ? `<div class="examples-block">
            <h2 style="font-size:1.18rem;margin:0.25rem 0 0;">Ví dụ minh họa có lời giải</h2>
            ${ch.examples
              .map((ex, i) => {
                const stepsList = Array.isArray(ex.steps)
                  ? ex.steps.map((s) => `<li>${formatRichText(s)}</li>`).join('')
                  : `<li>${formatRichText(ex.steps)}</li>`;
                const exTitleHtml = /^Ví\s*dụ(?:\s|\d|:|$)/i.test((ex.title || '').trim())
                  ? formatRichText(ex.title)
                  : `Ví dụ ${i + 1}: ${formatRichText(ex.title)}`;
                return `
                  <div class="example-card">
                    <div class="example-title">${exTitleHtml}</div>
                    <div class="example-prompt"><strong>Đề bài:</strong> ${formatRichText(ex.prompt)}</div>
                    <ol class="example-steps">${stepsList}</ol>
                    <div class="example-answer">✅ Đáp án: ${formatRichText(ex.answer)}</div>
                  </div>
                `;
              })
              .join('')}
           </div>`
        : '';

    const trapsHtml =
      ch.examTraps && ch.examTraps.length
        ? `<div class="traps-box">
            <h3>⚠️ Bẫy thi UEH cần tránh</h3>
            <ul>${ch.examTraps.map((t) => `<li>${formatRichText(t)}</li>`).join('')}</ul>
           </div>`
        : '';

    return `
      <div class="mobile-sidebar-bar">
        <button type="button" class="btn btn-primary btn-sm" id="toggle-mobile-sidebar">
          ${state.mobileSidebarOpen ? '✕ Đóng danh sách chương' : '☰ Chọn chương (' + escapeHtml(ch.chapterLabel) + ')'}
        </button>
        <span class="badge badge-teal">${ch.order}/${chapters.length}</span>
      </div>

      <div class="chapters-layout">
        <aside class="chapters-sidebar ${state.mobileSidebarOpen ? 'mobile-open' : ''}" aria-label="Danh sách 12 chương">
          <div class="sidebar-search-wrap">
            <input
              type="text"
              class="input"
              id="chapter-search-input"
              placeholder="Tìm chương, công thức, bẫy thi..."
              value="${escapeHtml(state.chapterSearch)}"
            >
            ${query ? '<button type="button" class="sidebar-search-clear" id="chapter-search-clear" title="Xóa tìm kiếm">✕</button>' : ''}
          </div>
          ${
            filtered.length
              ? sidebarGroupsHtml
              : '<p style="font-size:0.86rem;color:var(--text-soft);text-align:center;padding:1rem 0;">Không tìm thấy chương phù hợp.</p>'
          }
        </aside>

        <article class="chapter-article">
          <header class="chapter-header-card">
            <div class="chapter-meta-badges">
              <span class="badge badge-navy">${escapeHtml(ch.block)}</span>
              <span class="badge badge-teal">${escapeHtml(ch.chapterLabel)}</span>
              <span class="badge badge-amber">⏱ ~${ch.readMinutes || 15} phút đọc</span>
              ${isDone ? '<span class="badge badge-success">✓ Đã hoàn thành</span>' : ''}
            </div>
            <h1 class="chapter-title-main">${escapeHtml(ch.title)}</h1>
            <div class="chapter-title-en">${escapeHtml(ch.englishTitle || '')}</div>
            <div class="chapter-summary">${formatRichText(ch.summary)}</div>
            <div class="chapter-top-actions">
              <button type="button" class="btn ${isDone ? 'btn-teal' : 'btn-primary'}" id="toggle-complete-top" data-toggle-complete="${escapeHtml(ch.id)}">
                ${isDone ? '✓ Đã học xong (Nhấn để bỏ)' : '☐ Đánh dấu đã học'}
              </button>
              <button type="button" class="btn btn-outline-teal" data-quiz-chapter="${escapeHtml(ch.id)}">
                📝 Làm trắc nghiệm chương này
              </button>
            </div>
          </header>

          ${sectionsHtml}
          ${examplesHtml}
          ${trapsHtml}

          <div class="chapter-bottom-nav card">
            <div class="chapter-bottom-nav-group">
              <button type="button" class="btn" ${prevCh ? `data-select-chapter="${escapeHtml(prevCh.id)}"` : 'disabled'}>
                ← ${prevCh ? escapeHtml(prevCh.chapterLabel) : 'Chương đầu'}
              </button>
              <button type="button" class="btn ${isDone ? 'btn-teal' : 'btn-primary'}" data-toggle-complete="${escapeHtml(ch.id)}">
                ${isDone ? '✓ Đã học' : 'Đánh dấu đã học'}
              </button>
            </div>
            <div class="chapter-bottom-nav-group">
              <button type="button" class="btn btn-outline-teal" data-quiz-chapter="${escapeHtml(ch.id)}">
                📝 Trắc nghiệm chương này
              </button>
              <button type="button" class="btn btn-primary" ${nextCh ? `data-select-chapter="${escapeHtml(nextCh.id)}"` : 'disabled'}>
                ${nextCh ? escapeHtml(nextCh.chapterLabel) + ' →' : 'Đã hết 12 chương'}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     8. VIEW 3: FORMULA SHEET
     ------------------------------------------------------------------------ */

  function renderFormulasView() {
    const { chapters } = getData();
    const allFormulas = [];
    chapters.forEach((ch) => {
      (ch.keyFormulas || []).forEach((kf) => {
        allFormulas.push({
          chapterId: ch.id,
          chapterLabel: ch.chapterLabel,
          chapterTitle: ch.title,
          order: ch.order,
          name: kf.name,
          latex: kf.latex,
          tip: kf.tip
        });
      });
    });

    const q = state.formulaSearch.trim().toLowerCase();
    const filtered = allFormulas.filter((f) => {
      if (state.formulaChapterFilter !== 'all' && f.chapterId !== state.formulaChapterFilter) return false;
      if (!q) return true;
      return `${f.name} ${f.latex} ${f.tip || ''} ${f.chapterLabel} ${f.chapterTitle}`.toLowerCase().includes(q);
    });

    return `
      <div class="print-only-header">
        <h2>UEH Tài chính Doanh nghiệp — Bảng Công thức Trọng tâm (12 Chương)</h2>
        <p style="font-size:10pt;color:#475569;">Giáo trình Ross Corporate Finance (Ch 1–5, 15, 16, 19, 26–28) &amp; Gitman (Ch 13)</p>
      </div>

      <div class="section-header-row no-print">
        <div>
          <h2>Bảng Công thức Tổng hợp (${filtered.length} công thức)</h2>
          <p style="color:var(--text-soft);margin:0;">Tự động tổng hợp từ toàn bộ 12 chương, hỗ trợ lọc nhanh và in thành PDF ôn thi.</p>
        </div>
        <button type="button" class="btn btn-primary" id="print-formulas-btn">🖨️ In / Lưu PDF</button>
      </div>

      <div class="toolbar-card no-print">
        <div class="toolbar-filters">
          <select class="select" id="formula-chapter-filter" aria-label="Lọc theo chương">
            <option value="all" ${state.formulaChapterFilter === 'all' ? 'selected' : ''}>Tất cả 12 chương</option>
            ${chapters
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.id)}" ${state.formulaChapterFilter === c.id ? 'selected' : ''}>${escapeHtml(c.chapterLabel)} — ${escapeHtml(c.title)}</option>`
              )
              .join('')}
          </select>
          <input
            type="text"
            class="input"
            id="formula-search-input"
            placeholder="Tìm tên công thức, ký hiệu, mẹo thi..."
            value="${escapeHtml(state.formulaSearch)}"
          >
        </div>
        <span class="badge badge-teal">Hiển thị ${filtered.length} / ${allFormulas.length}</span>
      </div>

      ${
        filtered.length
          ? `<div class="formulas-grid">
              ${filtered
                .map(
                  (f) => `
                  <article class="formula-sheet-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                      <span class="badge badge-navy">${escapeHtml(f.chapterLabel)}</span>
                    </div>
                    <div class="formula-sheet-name">${formatRichText(f.name)}</div>
                    <div class="formula-math">$$${escapeHtml(f.latex)}$$</div>
                    ${f.tip ? `<div class="formula-sheet-tip"><strong>Mẹo thi:</strong> ${formatRichText(f.tip)}</div>` : ''}
                  </article>
                `
                )
                .join('')}
             </div>`
          : '<div class="empty-state">Không có công thức nào khớp bộ lọc hiện tại.</div>'
      }
    `;
  }

  /* ------------------------------------------------------------------------
     9. VIEW 4: FLASHCARDS
     ------------------------------------------------------------------------ */

  function getFilteredFlashcards() {
    const { flashcards } = getData();
    const mastered = getMasteredFlashcards();

    let list = flashcards.filter((fc) => {
      if (state.fcChapterFilter !== 'all' && fc.chapterId !== state.fcChapterFilter) return false;
      if (state.fcOnlyUnmastered && mastered.has(fc.id)) return false;
      return true;
    });

    if (state.fcOrderIds && state.fcOrderIds.length > 0) {
      const pos = new Map(state.fcOrderIds.map((id, idx) => [id, idx]));
      list = [...list].sort((a, b) => (pos.get(a.id) ?? 9999) - (pos.get(b.id) ?? 9999));
    }
    return list;
  }

  function renderFlashcardsView() {
    const { chapters, flashcards } = getData();
    const mastered = getMasteredFlashcards();
    const list = getFilteredFlashcards();

    if (state.fcIndex >= list.length) state.fcIndex = Math.max(0, list.length - 1);
    const current = list[state.fcIndex] || null;
    const totalMastered = flashcards.filter((f) => mastered.has(f.id)).length;

    return `
      <div class="flashcard-shell">
        <div class="section-header-row">
          <div>
            <h2>Flashcards Thuật ngữ &amp; Công thức</h2>
            <p style="color:var(--text-soft);margin:0;">Nhấp vào thẻ hoặc nhấn <code>Space</code> để lật • <code>←</code> / <code>→</code> để chuyển thẻ.</p>
          </div>
          <span class="badge badge-success">Đã thuộc ${totalMastered} / ${flashcards.length} thẻ</span>
        </div>

        <div class="toolbar-card">
          <div class="toolbar-filters">
            <select class="select" id="fc-chapter-filter" aria-label="Lọc flashcard theo chương">
              <option value="all" ${state.fcChapterFilter === 'all' ? 'selected' : ''}>Tất cả chương (${flashcards.length} thẻ)</option>
              ${chapters
                .map(
                  (c) =>
                    `<option value="${escapeHtml(c.id)}" ${state.fcChapterFilter === c.id ? 'selected' : ''}>${escapeHtml(c.chapterLabel)} — ${escapeHtml(c.title)}</option>`
                )
                .join('')}
            </select>
            <label style="display:inline-flex;align-items:center;gap:0.45rem;font-size:0.88rem;cursor:pointer;">
              <input type="checkbox" id="fc-unmastered-only" ${state.fcOnlyUnmastered ? 'checked' : ''}>
              <span>Chỉ xem thẻ chưa thuộc</span>
            </label>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <button type="button" class="btn btn-sm" id="fc-shuffle-btn">🔀 Xáo trộn</button>
            <button type="button" class="btn btn-sm" id="fc-reset-btn">↺ Đặt lại đã thuộc</button>
          </div>
        </div>

        ${
          current
            ? `
            <div class="flashcard-stage">
              <div class="flashcard ${state.fcFlipped ? 'flipped' : ''}" id="flashcard-card" role="button" tabindex="0" aria-label="Lật thẻ flashcard">
                <div class="flashcard-face flashcard-face-front">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="badge badge-navy">${escapeHtml(current.chapterLabel)}</span>
                    <span class="badge ${mastered.has(current.id) ? 'badge-success' : 'badge-amber'}">
                      ${mastered.has(current.id) ? '✓ Đã thuộc' : 'Chưa thuộc'}
                    </span>
                  </div>
                  <div class="flashcard-body">${formatRichText(current.front)}</div>
                  <div class="flashcard-hint">Mặt trước (Thuật ngữ / Câu hỏi) • Nhấp hoặc nhấn Space để xem đáp án</div>
                </div>

                <div class="flashcard-face flashcard-face-back">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="badge badge-teal">${escapeHtml(current.chapterLabel)} — Đáp án</span>
                    <span class="badge ${mastered.has(current.id) ? 'badge-success' : 'badge-amber'}">
                      ${mastered.has(current.id) ? '✓ Đã thuộc' : 'Chưa thuộc'}
                    </span>
                  </div>
                  <div class="flashcard-body">${formatRichText(current.back)}</div>
                  <div class="flashcard-hint">Mặt sau • Nhấn Space để lật lại</div>
                </div>
              </div>
            </div>

            <div class="flashcard-controls">
              <div class="flashcard-nav-group">
                <button type="button" class="btn" id="fc-prev-btn" ${state.fcIndex === 0 ? 'disabled' : ''}>← Trước</button>
                <button type="button" class="btn" id="fc-next-btn" ${state.fcIndex >= list.length - 1 ? 'disabled' : ''}>Tiếp →</button>
              </div>
              <span style="font-weight:600;color:var(--text-muted);">Thẻ ${state.fcIndex + 1} / ${list.length}</span>
              <div class="flashcard-nav-group">
                <button type="button" class="btn" id="fc-flip-btn">🔄 Lật thẻ</button>
                <button type="button" class="btn ${mastered.has(current.id) ? 'btn-teal' : 'btn-primary'}" id="fc-master-btn" data-fc-id="${current.id}">
                  ${mastered.has(current.id) ? '✓ Đã thuộc' : '☐ Đánh dấu đã thuộc'}
                </button>
              </div>
            </div>

            <div class="flashcard-dots">
              ${list
                .map(
                  (item, idx) => `
                  <button type="button" class="fc-dot ${idx === state.fcIndex ? 'active' : ''} ${mastered.has(item.id) ? 'mastered' : ''}" data-fc-jump="${idx}">
                    ${idx + 1}
                  </button>
                `
                )
                .join('')}
            </div>
          `
            : `<div class="empty-state">
                ${
                  state.fcOnlyUnmastered
                    ? '🎉 Tuyệt vời! Bạn đã thuộc hết tất cả thẻ trong bộ lọc này.'
                    : 'Không có thẻ flashcard nào trong bộ lọc này.'
                }
               </div>`
        }
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     10. VIEW 5: 6 INTERACTIVE FINANCIAL CALCULATORS
     ------------------------------------------------------------------------ */

  const calcInputs = {
    dcf: { apr: 12, compFreq: 2, c: 1000, r: 10, n: 5, perpC1: 500, perpR: 8, firstPeriod: 5 },
    capbudget: { cashFlows: '-1000, 400, 400, 400, 400', r: 10 },
    gitman: { Q: 10000, P: 50, VC: 30, FC: 120000, I: 20000, PD: 12000, T: 40 },
    mm: { EBIT: 256000, R0: 12, RD: 8, D: 800000, TC: 25 },
    cashcycle: { invPeriod: 60, arPeriod: 45, apPeriod: 35, d: 2, discDays: 10, netDays: 30 },
    casheoq: {
      T: 1200000, F_b: 50, R_b: 6,
      L: 10000, F_m: 50, sigmaDaily: 2000, R_annual: 7.3,
      D: 24000, T_order: 150, CC: 5, dailyUsage: 80, leadTime: 5, safetyStock: 100
    }
  };

  function renderCalculatorsView() {
    const tabs = [
      { id: 'dcf', label: '1. DCF & Lãi suất' },
      { id: 'capbudget', label: '2. Hoạch định Vốn (NPV/IRR)' },
      { id: 'gitman', label: '3. Đòn bẩy Gitman (Ch 13)' },
      { id: 'mm', label: '4. Cấu trúc Vốn MM (Ch 16)' },
      { id: 'cashcycle', label: '5. Chu kỳ Tiền & Tín dụng TM' },
      { id: 'casheoq', label: '6. Tiền mặt & Tồn kho EOQ' }
    ];

    let panelHtml = '';
    if (state.activeCalc === 'dcf') {
      const inp = calcInputs.dcf;
      const res = calcDCF(inp);
      panelHtml = `
        <div class="calc-panel">
          <h3>(1) Quy đổi APR → EAR, Niên kim &amp; Niên kim Vĩnh cửu Hoãn lại (Ross Ch 4)</h3>
          <div class="calc-grid">
            <form class="calc-form" data-calc-form="dcf">
              <div class="form-row-2">
                <div class="field-group"><label>APR danh nghĩa (%/năm)</label><input class="input" type="number" step="any" name="apr" value="${inp.apr}"></div>
                <div class="field-group"><label>Số kỳ ghép tùy chọn (m)</label><input class="input" type="number" step="1" min="1" name="compFreq" value="${inp.compFreq}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Dòng tiền Niên kim $C$</label><input class="input" type="number" step="any" name="c" value="${inp.c}"></div>
                <div class="field-group"><label>Lãi suất mỗi kỳ $r$ (%)</label><input class="input" type="number" step="any" name="r" value="${inp.r}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Số kỳ niên kim $n$</label><input class="input" type="number" step="1" min="0" name="n" value="${inp.n}"></div>
                <div class="field-group"><label>Vĩnh cửu: Dòng tiền đầu $C_t$</label><input class="input" type="number" step="any" name="perpC1" value="${inp.perpC1}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Vĩnh cửu: Lãi suất $r$ (%)</label><input class="input" type="number" step="any" name="perpR" value="${inp.perpR}"></div>
                <div class="field-group"><label>Vĩnh cửu: Kỳ nhận đầu tiên $t$</label><input class="input" type="number" step="1" min="1" name="firstPeriod" value="${inp.firstPeriod}"></div>
              </div>
              <button type="submit" class="btn btn-primary">Tính toán lại</button>
            </form>
            <div class="calc-results-box" id="calc-output-dcf">
              <h4>Kết quả DCF</h4>
              <div class="result-kv-list">
                <div class="result-kv"><span class="result-k">EAR (Ghép hàng tháng, $m=12$)</span><span class="result-v">${fmtPct(res.earMonthly, 4)}</span></div>
                <div class="result-kv"><span class="result-k">EAR (Ghép hàng quý, $m=4$)</span><span class="result-v">${fmtPct(res.earQuarterly, 4)}</span></div>
                <div class="result-kv"><span class="result-k">EAR (Ghép $m=${res.compFreq}$ lần/năm)</span><span class="result-v">${fmtPct(res.earCustom, 4)}</span></div>
                <div class="result-kv"><span class="result-k">EAR (Ghép liên tục $e^{APR}-1$)</span><span class="result-v">${fmtPct(res.earContinuous, 4)}</span></div>
                <div class="result-kv"><span class="result-k">PV Niên kim thường (cuối kỳ)</span><span class="result-v">${fmtNum(res.pvOrdinary, 2)}</span></div>
                <div class="result-kv"><span class="result-k">FV Niên kim thường (cuối kỳ)</span><span class="result-v">${fmtNum(res.fvOrdinary, 2)}</span></div>
                <div class="result-kv"><span class="result-k">PV Niên kim đầu kỳ (Annuity Due)</span><span class="result-v">${fmtNum(res.pvDue, 2)}</span></div>
                <div class="result-kv"><span class="result-k">FV Niên kim đầu kỳ (Annuity Due)</span><span class="result-v">${fmtNum(res.fvDue, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Vĩnh cửu: $PV_{t-1}$ (tại $t=${res.firstPeriod - 1}$)</span><span class="result-v">${fmtNum(res.pvAtPrevPeriod, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Vĩnh cửu hoãn lại: $PV_0$ (tại $t=0$)</span><span class="result-v">${fmtNum(res.pv0, 2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeCalc === 'capbudget') {
      const inp = calcInputs.capbudget;
      const res = calcCapitalBudget(inp);
      panelHtml = `
        <div class="calc-panel">
          <h3>(2) Hoạch định Ngân sách Vốn: NPV, PI, Payback, Discounted Payback &amp; IRR (Ross Ch 5)</h3>
          <div class="calc-grid">
            <form class="calc-form" data-calc-form="capbudget">
              <div class="field-group">
                <label>Chuỗi dòng tiền $CF_0, CF_1, \\dots, CF_n$ (phân tách bằng dấu phẩy)</label>
                <input class="input" type="text" name="cashFlows" value="${escapeHtml(inp.cashFlows)}">
              </div>
              <div class="field-group">
                <label>Chi phí sử dụng vốn / Suất chiết khấu $r$ (%/năm)</label>
                <input class="input" type="number" step="any" name="r" value="${inp.r}">
              </div>
              <button type="submit" class="btn btn-primary">Tính toán dự án</button>
              <p style="font-size:0.83rem;color:var(--text-soft);">Mẹo: Dòng tiền đầu tư ban đầu $CF_0$ nhập số âm (ví dụ <code>-1000, 400, 400, 400, 400</code>).</p>
            </form>
            <div class="calc-results-box" id="calc-output-capbudget">
              <h4>Chỉ tiêu đánh giá dự án (${res.cashFlows.length} mốc thời gian)</h4>
              <div class="result-kv-list">
                <div class="result-kv"><span class="result-k">Giá trị hiện tại thuần (NPV)</span><span class="result-v">${fmtNum(res.npv, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Hiện giá dòng tiền vào (PV Inflows)</span><span class="result-v">${fmtNum(res.pvInflows, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Chỉ số sinh lời (PI)</span><span class="result-v">${res.pi !== null ? fmtNum(res.pi, 4) : 'N/A'}</span></div>
                <div class="result-kv"><span class="result-k">Thời gian hoàn vốn giản đơn (Payback)</span><span class="result-v">${res.payback !== null ? fmtNum(res.payback, 2) + ' năm' : 'Không hoàn vốn'}</span></div>
                <div class="result-kv"><span class="result-k">Thời gian hoàn vốn có chiết khấu</span><span class="result-v">${res.discountedPayback !== null ? fmtNum(res.discountedPayback, 2) + ' năm' : 'Không hoàn vốn'}</span></div>
                <div class="result-kv"><span class="result-k">Tỷ suất sinh lời nội bộ (IRR)</span><span class="result-v">${res.irr !== null ? fmtPct(res.irr, 2) : 'Không tồn tại'}</span></div>
              </div>
              ${
                res.hasMultipleSignChanges
                  ? `<div class="traps-box" style="margin-top:0.8rem;padding:0.7rem 0.9rem;">
                      <strong>⚠️ Cảnh báo dòng tiền đổi dấu nhiều lần:</strong> Dự án có thể có nhiều IRR (${res.allIrrs.map((x) => fmtPct(x, 2)).join(', ') || 'N/A'}). Hãy dùng quy tắc <strong>NPV</strong>!
                     </div>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    } else if (state.activeCalc === 'gitman') {
      const inp = calcInputs.gitman;
      const res = calcGitmanLeverage(inp);
      panelHtml = `
        <div class="calc-panel">
          <h3>(3) Điểm hòa vốn &amp; Đòn bẩy DOL, DFL, DTL (Gitman Ch 13)</h3>
          <div class="calc-grid">
            <form class="calc-form" data-calc-form="gitman">
              <div class="form-row-2">
                <div class="field-group"><label>Sản lượng $Q$ (đơn vị)</label><input class="input" type="number" step="any" name="Q" value="${inp.Q}"></div>
                <div class="field-group"><label>Giá bán $P$ / đơn vị</label><input class="input" type="number" step="any" name="P" value="${inp.P}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Biến phí $VC$ / đơn vị</label><input class="input" type="number" step="any" name="VC" value="${inp.VC}"></div>
                <div class="field-group"><label>Định phí hoạt động $FC$</label><input class="input" type="number" step="any" name="FC" value="${inp.FC}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Chi phí lãi vay $I$</label><input class="input" type="number" step="any" name="I" value="${inp.I}"></div>
                <div class="field-group"><label>Cổ tức cổ phần ưu đãi $PD$</label><input class="input" type="number" step="any" name="PD" value="${inp.PD}"></div>
              </div>
              <div class="field-group"><label>Thuế suất TNDN $T$ (%)</label><input class="input" type="number" step="any" name="T" value="${inp.T}"></div>
              <button type="submit" class="btn btn-primary">Tính đòn bẩy</button>
            </form>
            <div class="calc-results-box" id="calc-output-gitman">
              <h4>Kết quả Hòa vốn &amp; Đòn bẩy</h4>
              <div class="result-kv-list">
                <div class="result-kv"><span class="result-k">Sản lượng hòa vốn kinh doanh ($Q_{BE}$)</span><span class="result-v">${res.Q_BE !== null ? fmtNum(res.Q_BE, 2) + ' đv' : 'N/A'}</span></div>
                <div class="result-kv"><span class="result-k">Doanh thu hòa vốn ($S_{BE}$)</span><span class="result-v">${fmtNum(res.S_BE, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Tổng số dư đảm phí $Q(P-VC)$</span><span class="result-v">${fmtNum(res.contributionMargin, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Lợi nhuận trước lãi vay &amp; thuế (EBIT)</span><span class="result-v">${fmtNum(res.EBIT, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Đòn bẩy hoạt động (DOL)</span><span class="result-v">${fmtNum(res.DOL, 4)}</span></div>
                <div class="result-kv"><span class="result-k">Cổ tức ưu đãi trước thuế $\\frac{PD}{1-T}$</span><span class="result-v">${fmtNum(res.pdGrossUp, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Điểm hòa vốn tài chính ($EBIT_{\\text{finBE}}$)</span><span class="result-v">${fmtNum(res.EBIT_finBE, 2)}</span></div>
                <div class="result-kv"><span class="result-k">Đòn bẩy tài chính (DFL)</span><span class="result-v">${fmtNum(res.DFL, 4)}</span></div>
                <div class="result-kv"><span class="result-k">Đòn bẩy tổng hợp ($DTL = DOL \\times DFL$)</span><span class="result-v">${fmtNum(res.DTL, 4)}</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeCalc === 'mm') {
      const inp = calcInputs.mm;
      const res = calcMM(inp);
      panelHtml = `
        <div class="calc-panel">
          <h3>(4) Định giá &amp; WACC theo Modigliani–Miller: Không thuế vs. Có thuế (Ross Ch 16)</h3>
          <div class="calc-grid">
            <form class="calc-form" data-calc-form="mm">
              <div class="field-group"><label>EBIT kỳ vọng vĩnh viễn</label><input class="input" type="number" step="any" name="EBIT" value="${inp.EBIT}"></div>
              <div class="form-row-2">
                <div class="field-group"><label>Chi phí vốn VSH không nợ $R_0$ (%)</label><input class="input" type="number" step="any" name="R0" value="${inp.R0}"></div>
                <div class="field-group"><label>Chi phí nợ $R_D$ (%)</label><input class="input" type="number" step="any" name="RD" value="${inp.RD}"></div>
              </div>
              <div class="form-row-2">
                <div class="field-group"><label>Giá trị thị trường của Nợ $D$</label><input class="input" type="number" step="any" name="D" value="${inp.D}"></div>
                <div class="field-group"><label>Thuế suất TNDN $T_C$ (%)</label><input class="input" type="number" step="any" name="TC" value="${inp.TC}"></div>
              </div>
              <button type="submit" class="btn btn-primary">So sánh 2 thế giới MM</button>
            </form>
            <div class="calc-results-box" id="calc-output-mm">
              <h4>Bảng so sánh MM Không thuế vs. Có thuế</h4>
              <div class="table-wrap table-responsive" style="margin-top:0;">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Chỉ tiêu</th>
                      <th>Không thuế ($T_C=0$)</th>
                      <th>Có thuế ($T_C=${inp.TC}\\%$)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Giá trị DN không nợ ($V_U$)</td><td><strong>${fmtNum(res.noTax.V_U, 2)}</strong></td><td><strong>${fmtNum(res.withTax.V_U, 2)}</strong></td></tr>
                    <tr><td>Hiện giá lá chắn thuế ($T_C \\cdot D$)</td><td>0.00</td><td><strong>${fmtNum(res.withTax.PV_TaxShield, 2)}</strong></td></tr>
                    <tr><td>Tổng giá trị DN có nợ ($V_L$)</td><td><strong>${fmtNum(res.noTax.V_L, 2)}</strong></td><td><strong>${fmtNum(res.withTax.V_L, 2)}</strong></td></tr>
                    <tr><td>Giá trị Vốn chủ sở hữu ($E = V_L - D$)</td><td>${fmtNum(res.noTax.E, 2)}</td><td>${fmtNum(res.withTax.E, 2)}</td></tr>
                    <tr><td>Chi phí Vốn CSH ($R_E$)</td><td>${fmtPct(res.noTax.R_E, 2)}</td><td>${fmtPct(res.withTax.R_E, 2)}</td></tr>
                    <tr><td>Chi phí vốn bình quân (WACC)</td><td><strong>${fmtPct(res.noTax.WACC, 2)}</strong></td><td><strong>${fmtPct(res.withTax.WACC, 2)}</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeCalc === 'cashcycle') {
      const inp = calcInputs.cashcycle;
      const res = calcCashCycleAndCredit(inp);
      panelHtml = `
        <div class="calc-panel">
          <h3>(5) Chu kỳ Tiền mặt &amp; Chi phí Tín dụng Thương mại (Ross Ch 26 &amp; 28)</h3>
          <div class="calc-grid">
            <form class="calc-form" data-calc-form="cashcycle">
              <strong style="font-size:0.9rem;color:var(--navy);">A. Chu kỳ Hoạt động &amp; Tiền mặt</strong>
              <div class="form-row-2">
                <div class="field-group"><label>Kỳ tồn kho (ngày)</label><input class="input" type="number" step="any" name="invPeriod" value="${inp.invPeriod}"></div>
                <div class="field-group"><label>Kỳ thu tiền bình quân (ngày)</label><input class="input" type="number" step="any" name="arPeriod" value="${inp.arPeriod}"></div>
              </div>
              <div class="field-group"><label>Kỳ phải trả bình quân (ngày)</label><input class="input" type="number" step="any" name="apPeriod" value="${inp.apPeriod}"></div>

              <strong style="font-size:0.9rem;color:var(--navy);margin-top:0.4rem;">B. Điều khoản Tín dụng (d/discDays, net netDays)</strong>
              <div class="form-row-2">
                <div class="field-group"><label>Tỷ lệ chiết khấu $d$ (%)</label><input class="input" type="number" step="any" name="d" value="${inp.d}"></div>
                <div class="field-group"><label>Số ngày hưởng CK</label><input class="input" type="number" step="1" name="discDays" value="${inp.discDays}"></div>
              </div>
              <div class="field-group"><label>Thời hạn thanh toán tối đa (net)</label><input class="input" type="number" step="1" name="netDays" value="${inp.netDays}"></div>
              <button type="submit" class="btn btn-primary">Tính chu kỳ &amp; EAR</button>
            </form>
            <div class="calc-results-box" id="calc-output-cashcycle">
              <h4>Kết quả Chu kỳ &amp; Chi phí từ bỏ chiết khấu</h4>
              <div class="result-kv-list">
                <div class="result-kv"><span class="result-k">Chu kỳ hoạt động (Operating Cycle)</span><span class="result-v">${fmtNum(res.operatingCycle, 2)} ngày</span></div>
                <div class="result-kv"><span class="result-k">Chu kỳ tiền mặt (Cash Cycle)</span><span class="result-v">${fmtNum(res.cashCycle, 2)} ngày</span></div>
                <div class="result-kv"><span class="result-k">Số ngày tín dụng thêm ($net - disc$)</span><span class="result-v">${res.creditDays} ngày</span></div>
                <div class="result-kv"><span class="result-k">Số kỳ mỗi năm ($365 / (net-disc)$)</span><span class="result-v">${fmtNum(res.periodsPerYear, 2)} kỳ</span></div>
                <div class="result-kv"><span class="result-k">Lãi suất mỗi kỳ $\\frac{d}{1-d}$</span><span class="result-v">${fmtPct(res.periodRate, 4)}</span></div>
                <div class="result-kv"><span class="result-k">APR danh nghĩa</span><span class="result-v">${fmtPct(res.apr, 2)}</span></div>
                <div class="result-kv"><span class="result-k">EAR thực tế (Chi phí bỏ chiết khấu)</span><span class="result-v">${fmtPct(res.ear, 2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      const inp = calcInputs.casheoq;
      const res = calcCashAndEOQ({
        baumol: { T: inp.T, F: inp.F_b, R: inp.R_b },
        millerOrr: { L: inp.L, F: inp.F_m, sigmaDaily: inp.sigmaDaily, R_annual: inp.R_annual },
        eoq: { D: inp.D, T_order: inp.T_order, CC: inp.CC, dailyUsage: inp.dailyUsage, leadTime: inp.leadTime, safetyStock: inp.safetyStock }
      });
      panelHtml = `
        <div class="calc-panel">
          <h3>(6) Quản trị Tiền mặt (Baumol, Miller–Orr) &amp; Hàng tồn kho EOQ (Ross Ch 27 &amp; 28)</h3>
          <form data-calc-form="casheoq">
            <div class="calc-subcards">
              <div class="calc-subcard">
                <h4>A. Mô hình Baumol</h4>
                <div class="calc-form">
                  <div class="field-group"><label>Tổng nhu cầu tiền năm $T$</label><input class="input" type="number" step="any" name="T" value="${inp.T}"></div>
                  <div class="field-group"><label>Chi phí cố định/lần bán CK $F$</label><input class="input" type="number" step="any" name="F_b" value="${inp.F_b}"></div>
                  <div class="field-group"><label>Chi phí cơ hội năm $R$ (%)</label><input class="input" type="number" step="any" name="R_b" value="${inp.R_b}"></div>
                </div>
                <div class="result-kv-list" style="margin-top:0.85rem;">
                  <div class="result-kv"><span class="result-k">Mức tiền tối ưu $C^*$</span><span class="result-v">${fmtNum(res.baumol.cStar, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Tiền mặt bình quân ($C^*/2$)</span><span class="result-v">${fmtNum(res.baumol.avgCash, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Số lần giao dịch/năm</span><span class="result-v">${fmtNum(res.baumol.trades, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Tổng chi phí năm</span><span class="result-v">${fmtNum(res.baumol.totalCost, 2)}</span></div>
                </div>
              </div>

              <div class="calc-subcard">
                <h4>B. Mô hình Miller–Orr</h4>
                <div class="calc-form">
                  <div class="field-group"><label>Giới hạn dưới $L$</label><input class="input" type="number" step="any" name="L" value="${inp.L}"></div>
                  <div class="field-group"><label>Chi phí giao dịch cố định $F$</label><input class="input" type="number" step="any" name="F_m" value="${inp.F_m}"></div>
                  <div class="field-group"><label>Độ lệch chuẩn dòng tiền ngày $\\sigma$</label><input class="input" type="number" step="any" name="sigmaDaily" value="${inp.sigmaDaily}"></div>
                  <div class="field-group"><label>Lãi suất năm $R_{\\text{năm}}$ (%)</label><input class="input" type="number" step="any" name="R_annual" value="${inp.R_annual}"></div>
                </div>
                <div class="result-kv-list" style="margin-top:0.85rem;">
                  <div class="result-kv"><span class="result-k">Lãi suất ngày ($R_{\\text{năm}}/365$)</span><span class="result-v">${fmtPct(res.millerOrr.rDailyPct, 5)}</span></div>
                  <div class="result-kv"><span class="result-k">Điểm hoàn về $Z^*$</span><span class="result-v">${fmtNum(res.millerOrr.zStar, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Giới hạn trên $H^* = 3Z^* - 2L$</span><span class="result-v">${fmtNum(res.millerOrr.hStar, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Số dư bình quân $\\bar{C}$</span><span class="result-v">${fmtNum(res.millerOrr.avgCash, 2)}</span></div>
                </div>
              </div>

              <div class="calc-subcard">
                <h4>C. Mô hình EOQ &amp; ROP</h4>
                <div class="calc-form">
                  <div class="form-row-2">
                    <div class="field-group"><label>Nhu cầu năm $D$</label><input class="input" type="number" step="any" name="D" value="${inp.D}"></div>
                    <div class="field-group"><label>Chi phí đặt hàng $T$</label><input class="input" type="number" step="any" name="T_order" value="${inp.T_order}"></div>
                  </div>
                  <div class="form-row-2">
                    <div class="field-group"><label>Chi phí lưu kho $CC$</label><input class="input" type="number" step="any" name="CC" value="${inp.CC}"></div>
                    <div class="field-group"><label>Tiêu thụ/ngày</label><input class="input" type="number" step="any" name="dailyUsage" value="${inp.dailyUsage}"></div>
                  </div>
                  <div class="form-row-2">
                    <div class="field-group"><label>Thời gian chờ (ngày)</label><input class="input" type="number" step="any" name="leadTime" value="${inp.leadTime}"></div>
                    <div class="field-group"><label>Tồn kho an toàn</label><input class="input" type="number" step="any" name="safetyStock" value="${inp.safetyStock}"></div>
                  </div>
                </div>
                <div class="result-kv-list" style="margin-top:0.85rem;">
                  <div class="result-kv"><span class="result-k">Sản lượng đặt tối ưu $Q^*$</span><span class="result-v">${fmtNum(res.eoq.qStar, 2)} đv</span></div>
                  <div class="result-kv"><span class="result-k">Số đơn hàng/năm</span><span class="result-v">${fmtNum(res.eoq.ordersPerYear, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Tổng chi phí tồn kho tối thiểu</span><span class="result-v">${fmtNum(res.eoq.totalCost, 2)}</span></div>
                  <div class="result-kv"><span class="result-k">Điểm đặt hàng lại (ROP)</span><span class="result-v">${fmtNum(res.eoq.rop, 2)} đv</span></div>
                </div>
              </div>
            </div>
            <div style="margin-top:1rem;"><button type="submit" class="btn btn-primary">Cập nhật cả 3 mô hình</button></div>
          </form>
        </div>
      `;
    }

    return `
      <div class="section-header-row">
        <div>
          <h2>6 Máy tính Tài chính Tương tác</h2>
          <p style="color:var(--text-soft);margin:0;">Nhập dữ liệu trực tiếp để kiểm tra bài tập Ross &amp; Gitman tức thì.</p>
        </div>
      </div>

      <div class="calc-tabs" role="tablist">
        ${tabs
          .map(
            (t) =>
              `<button type="button" class="calc-tab-btn ${state.activeCalc === t.id ? 'active' : ''}" data-calc-tab="${t.id}">${escapeHtml(t.label)}</button>`
          )
          .join('')}
      </div>

      ${panelHtml}
    `;
  }

  /* ------------------------------------------------------------------------
     11. VIEW 6: MOCK EXAM (40 MCQs) & 6 WRITTEN PROBLEMS
     ------------------------------------------------------------------------ */

  function getActiveMcqs() {
    const { mcqs } = getData();
    if (state.examMode === 'mock') return mcqs;
    return mcqs.filter((q) => {
      if (state.practiceChapter !== 'all' && q.chapterId !== state.practiceChapter) return false;
      if (state.practiceType !== 'all' && q.type !== state.practiceType) return false;
      return true;
    });
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
    state.examTimerRunning = false;
  }

  function startExamTimer() {
    if (state.examTimerRunning || state.examSubmitted) return;
    state.examTimerRunning = true;
    state.examTimerId = setInterval(() => {
      state.examSecondsLeft = Math.max(0, state.examSecondsLeft - 1);
      state.examElapsedSeconds += 1;
      const timerEl = document.getElementById('exam-timer-pill');
      if (timerEl) {
        timerEl.textContent = `⏱ ${formatTimer(state.examSecondsLeft)}`;
        timerEl.classList.toggle('warning', state.examSecondsLeft <= 600 && state.examSecondsLeft > 180);
        timerEl.classList.toggle('danger', state.examSecondsLeft <= 180);
      }
      if (state.examSecondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
  }

  function resetExamSession(keepFilters = true) {
    stopExamTimer();
    state.examCurrentIdx = 0;
    state.examAnswers = {};
    state.examFlags = {};
    state.examSubmitted = false;
    state.examShowOnlyWrong = false;
    state.examSecondsLeft = 75 * 60;
    state.examElapsedSeconds = 0;
    if (!keepFilters) {
      state.practiceChapter = 'all';
      state.practiceType = 'all';
    }
  }

  function submitExam() {
    stopExamTimer();
    state.examSubmitted = true;

    const list = getActiveMcqs();
    let correctCount = 0;
    list.forEach((q) => {
      if (state.examAnswers[q.id] === q.answer) correctCount++;
    });

    // Save best score when taking full 40-question mock exam
    if (state.examMode === 'mock' && list.length > 0) {
      const pct = Math.round((correctCount / list.length) * 100);
      const prevBest = getQuizBest();
      if (!prevBest || pct >= prevBest.pct) {
        const now = new Date();
        writeStorage(STORAGE_KEYS.QUIZ_BEST, {
          score: correctCount,
          total: list.length,
          pct,
          date: now.toLocaleDateString('vi-VN')
        });
      }
    }

    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMcqCard(q, displayIndex, total, isReview) {
    const userAns = state.examAnswers[q.id] || null;
    const isFlagged = !!state.examFlags[q.id];
    const letters = ['A', 'B', 'C', 'D'];

    return `
      <article class="mcq-card" id="mcq-card-${q.id}">
        <div class="mcq-card-head">
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
            <span class="badge badge-navy">Câu ${displayIndex + 1} / ${total}</span>
            <span class="badge badge-teal">${escapeHtml(q.chapterLabel)}</span>
            <span class="badge ${q.type === 'Tính toán' ? 'badge-amber' : 'badge-navy'}">${escapeHtml(q.type)}</span>
          </div>
          ${
            !isReview
              ? `<button type="button" class="btn btn-sm ${isFlagged ? 'btn-amber' : ''}" data-flag-mcq="${q.id}">
                  ${isFlagged ? '🚩 Đã đặt cờ' : '⚑ Đặt cờ xem lại'}
                 </button>`
              : `<span class="badge ${userAns === q.answer ? 'badge-success' : 'badge-amber'}">
                  ${userAns === q.answer ? '✓ Đúng' : userAns ? `✕ Sai (Bạn chọn ${userAns}, đúng ${q.answer})` : `○ Bỏ trống (Đáp án ${q.answer})`}
                 </span>`
          }
        </div>

        <div class="mcq-question">${formatRichText(q.question)}</div>

        <div class="mcq-options">
          ${letters
            .map((L) => {
              const text = (q.options && q.options[L]) || '';
              let cls = 'mcq-option';
              if (isReview) {
                if (L === q.answer) cls += ' correct';
                else if (userAns === L && L !== q.answer) cls += ' wrong';
              } else if (userAns === L) {
                cls += ' selected';
              }
              return `
                <button type="button" class="${cls}" data-pick-mcq="${q.id}" data-pick-opt="${L}" ${isReview ? 'disabled' : ''}>
                  <span class="opt-letter">${L}</span>
                  <span>${formatRichText(text)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          isReview
            ? `<div class="mcq-explanation">
                <strong>Giải thích chi tiết:</strong><br>
                ${formatRichText(q.explanation)}
               </div>`
            : ''
        }
      </article>
    `;
  }

  function renderExamView() {
    const { chapters, mcqs, writtenProblems } = getData();

    const subtabsHtml = `
      <div class="subtabs">
        <button type="button" class="subtab-btn ${state.examSubTab === 'mcq' ? 'active' : ''}" data-exam-subtab="mcq">
          📝 Trắc nghiệm (${mcqs.length} câu)
        </button>
        <button type="button" class="subtab-btn ${state.examSubTab === 'written' ? 'active' : ''}" data-exam-subtab="written">
          ✍️ Tự luận (${writtenProblems.length} bài tổng hợp)
        </button>
      </div>
    `;

    if (state.examSubTab === 'written') {
      return `
        ${subtabsHtml}
        <div class="section-header-row">
          <div>
            <h2>Bài tập Tự luận Tổng hợp KTHP UEH (${writtenProblems.length} Bài)</h2>
            <p style="color:var(--text-soft);margin:0;">Nhấn vào từng câu (a), (b)... để tự giải trước khi đối chiếu lời giải từng bước.</p>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <button type="button" class="btn btn-sm" id="written-expand-all">Mở tất cả lời giải</button>
            <button type="button" class="btn btn-sm" id="written-collapse-all">Thu gọn tất cả</button>
          </div>
        </div>

        <div class="written-list">
          ${writtenProblems
            .map(
              (prob) => {
                const probTitleHtml = /^\s*bài\s+\d+\b/i.test(prob.title || '')
                  ? escapeHtml(prob.title)
                  : `Bài ${prob.id}: ${escapeHtml(prob.title)}`;
                return `
              <article class="written-card">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <h3>${probTitleHtml}</h3>
                  <span class="badge badge-teal">${escapeHtml(Array.isArray(prob.chapters) ? prob.chapters.join(' • ') : prob.chapters || '')}</span>
                </div>
                <div class="written-prompt">${sanitizePromptHtml(prob.promptHtml)}</div>
                ${(prob.parts || [])
                  .map((part, pIdx) => {
                    const key = `${prob.id}-${pIdx}`;
                    const isOpen = !!state.writtenOpenParts[key];
                    return `
                      <div class="written-part">
                        <div style="margin-bottom:0.55rem;">
                          <strong>${escapeHtml(part.label || '')}</strong> ${formatRichText(part.question)}
                        </div>
                        <button type="button" class="btn btn-sm ${isOpen ? 'btn-teal' : 'btn-outline-teal'}" data-toggle-written="${key}">
                          ${isOpen ? '▲ Ẩn lời giải chi tiết' : '▼ Xem lời giải chi tiết'}
                        </button>
                        ${isOpen ? `<div class="written-solution">${formatRichText(part.solution)}</div>` : ''}
                      </div>
                    `;
                  })
                  .join('')}
              </article>
            `;
              }
            )
            .join('')}
        </div>
      `;
    }

    // Tab 1: MCQ
    const list = getActiveMcqs();
    if (state.examCurrentIdx >= list.length) state.examCurrentIdx = Math.max(0, list.length - 1);
    const currentQ = list[state.examCurrentIdx] || null;
    const answeredCount = list.filter((q) => !!state.examAnswers[q.id]).length;

    const timerWarning = state.examSecondsLeft <= 600 && state.examSecondsLeft > 180;
    const timerDanger = state.examSecondsLeft <= 180;

    // Results summary when submitted
    let resultsHtml = '';
    if (state.examSubmitted && list.length > 0) {
      let score = 0;
      const byChapter = new Map();
      list.forEach((q) => {
        const isCorrect = state.examAnswers[q.id] === q.answer;
        if (isCorrect) score++;
        if (!byChapter.has(q.chapterLabel)) {
          byChapter.set(q.chapterLabel, { ok: 0, total: 0 });
        }
        const entry = byChapter.get(q.chapterLabel);
        entry.total++;
        if (isCorrect) entry.ok++;
      });
      const pct = Math.round((score / list.length) * 100);
      const scale10 = ((score / list.length) * 10).toFixed(2);

      resultsHtml = `
        <div class="results-summary-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
            <div>
              <h2 style="margin-bottom:0.25rem;">Kết quả bài làm: ${score} / ${list.length} câu đúng (${pct}%)</h2>
              <p style="margin:0;color:var(--text-muted);">
                Quy đổi thang 10: <strong>${scale10} / 10</strong>
                ${state.examMode === 'mock' ? ` • Thời gian làm bài: <strong>${formatTimer(state.examElapsedSeconds)}</strong>` : ''}
              </p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="btn btn-sm ${state.examShowOnlyWrong ? 'btn-amber' : ''}" id="toggle-wrong-only">
                ${state.examShowOnlyWrong ? '✓ Đang lọc chỉ câu sai' : '🔍 Chỉ xem câu sai'}
              </button>
              <button type="button" class="btn btn-primary btn-sm" id="exam-retry-btn">↻ Làm lại bài mới</button>
            </div>
          </div>
          <div class="breakdown-grid">
            ${Array.from(byChapter.entries())
              .map(
                ([label, stat]) => `
                <div class="breakdown-item">
                  <div style="display:flex;justify-content:space-between;font-weight:600;">
                    <span>${escapeHtml(label)}</span>
                    <span style="color:${stat.ok === stat.total ? 'var(--success)' : 'var(--amber)'}">${stat.ok}/${stat.total}</span>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    const reviewList = state.examSubmitted
      ? list.filter((q) => !state.examShowOnlyWrong || state.examAnswers[q.id] !== q.answer)
      : [];

    return `
      ${subtabsHtml}

      <div class="exam-mode-bar">
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
          <button type="button" class="btn btn-sm ${state.examMode === 'mock' ? 'btn-primary' : ''}" data-set-exam-mode="mock">
            ⏱ Thi thử KTHP (40 câu • 75 phút)
          </button>
          <button type="button" class="btn btn-sm ${state.examMode === 'practice' ? 'btn-primary' : ''}" data-set-exam-mode="practice">
            🎯 Luyện tập theo Chương / Loại
          </button>
        </div>

        ${
          state.examMode === 'mock'
            ? `<div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
                <span class="timer-pill ${timerWarning ? 'warning' : ''} ${timerDanger ? 'danger' : ''}" id="exam-timer-pill">
                  ⏱ ${formatTimer(state.examSecondsLeft)}
                </span>
                ${
                  !state.examSubmitted
                    ? `<button type="button" class="btn btn-sm" id="exam-timer-toggle">
                        ${state.examTimerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu đếm giờ'}
                       </button>`
                    : ''
                }
               </div>`
            : `<div style="display:flex;flex-wrap:wrap;gap:0.5rem;flex:1;justify-content:flex-end;">
                <select class="select" style="max-width:250px;" id="practice-chapter-select" ${state.examSubmitted ? 'disabled' : ''}>
                  <option value="all" ${state.practiceChapter === 'all' ? 'selected' : ''}>Tất cả 12 chương</option>
                  ${chapters
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c.id)}" ${state.practiceChapter === c.id ? 'selected' : ''}>${escapeHtml(c.chapterLabel)}</option>`
                    )
                    .join('')}
                </select>
                <select class="select" style="max-width:170px;" id="practice-type-select" ${state.examSubmitted ? 'disabled' : ''}>
                  <option value="all" ${state.practiceType === 'all' ? 'selected' : ''}>Mọi loại câu</option>
                  <option value="Lý thuyết" ${state.practiceType === 'Lý thuyết' ? 'selected' : ''}>Lý thuyết</option>
                  <option value="Tính toán" ${state.practiceType === 'Tính toán' ? 'selected' : ''}>Tính toán</option>
                </select>
               </div>`
        }
      </div>

      ${resultsHtml}

      ${
        list.length === 0
          ? '<div class="empty-state">Không có câu hỏi nào phù hợp bộ lọc này.</div>'
          : state.examSubmitted
            ? `<div>
                ${
                  reviewList.length
                    ? reviewList
                        .map((q) => renderMcqCard(q, list.indexOf(q), list.length, true))
                        .join('')
                    : '<div class="empty-state">🎉 Xuất sắc! Bạn không sai câu nào trong bài này.</div>'
                }
               </div>`
            : `
            <div class="exam-layout">
              <div>
                ${currentQ ? renderMcqCard(currentQ, state.examCurrentIdx, list.length, false) : ''}
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
                  <button type="button" class="btn" id="mcq-prev-btn" ${state.examCurrentIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
                  <span style="font-size:0.88rem;color:var(--text-soft);">Đã chọn ${answeredCount} / ${list.length} câu</span>
                  <button type="button" class="btn btn-primary" id="mcq-next-btn" ${state.examCurrentIdx >= list.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
                </div>
              </div>

              <aside class="palette-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>Bảng câu hỏi</strong>
                  <span class="badge badge-teal">${answeredCount}/${list.length}</span>
                </div>
                <div class="palette-grid">
                  ${list
                    .map((q, idx) => {
                      const ans = state.examAnswers[q.id];
                      const flagged = state.examFlags[q.id];
                      const cur = idx === state.examCurrentIdx;
                      return `
                        <button
                          type="button"
                          class="palette-btn ${ans ? 'answered' : ''} ${flagged ? 'flagged' : ''} ${cur ? 'current' : ''}"
                          data-jump-mcq="${idx}"
                          title="Câu ${idx + 1}"
                        >${idx + 1}</button>
                      `;
                    })
                    .join('')}
                </div>
                <div style="font-size:0.78rem;color:var(--text-soft);margin-bottom:0.85rem;">
                  Chấm cam góc phải = đã đặt cờ xem lại.
                </div>
                <button type="button" class="btn btn-teal" style="width:100%;" id="submit-exam-btn">
                  ✓ Nộp bài &amp; Chấm điểm
                </button>
                <button type="button" class="btn btn-sm" style="width:100%;margin-top:0.5rem;" id="reset-exam-btn">
                  ↺ Làm lại từ đầu
                </button>
              </aside>
            </div>
            `
      }
    `;
  }

  /* ------------------------------------------------------------------------
     12. MAIN RENDER & EVENT DELEGATION
     ------------------------------------------------------------------------ */

  function renderApp() {
    const main = document.getElementById('app-main');
    if (!main) return;

    let html = '';
    switch (state.view) {
      case 'overview':
        html = renderOverview();
        break;
      case 'chapters':
        html = renderChaptersView();
        break;
      case 'formulas':
        html = renderFormulasView();
        break;
      case 'flashcards':
        html = renderFlashcardsView();
        break;
      case 'calculators':
        html = renderCalculatorsView();
        break;
      case 'exam':
        html = renderExamView();
        break;
      default:
        html = renderOverview();
    }

    main.innerHTML = html;
    renderMath(main);
  }

  function updateCalcLive(formEl) {
    const type = formEl.dataset.calcForm;
    if (!type || !calcInputs[type]) return;
    const formData = new FormData(formEl);
    for (const [key, value] of formData.entries()) {
      calcInputs[type][key] = key === 'cashFlows' ? value : toNum(value, calcInputs[type][key]);
    }
    renderApp();
  }

  function bindGlobalEvents() {
    const main = document.getElementById('app-main');

    // Topbar navigation
    document.getElementById('brand-home')?.addEventListener('click', () => setView('overview'));
    document.getElementById('brand-home')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setView('overview');
      }
    });

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

    document.getElementById('mobile-nav-toggle')?.addEventListener('click', () => {
      const nav = document.getElementById('main-nav');
      const btn = document.getElementById('mobile-nav-toggle');
      if (!nav) return;
      const open = nav.classList.toggle('open');
      btn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Delegated clicks inside #app-main
    main?.addEventListener('click', (e) => {
      const target = e.target.closest('button, [data-jump-chapter], #flashcard-card');
      if (!target) return;

      // Overview jump buttons
      if (target.dataset.jumpChapter) {
        state.mobileSidebarOpen = false;
        setView('chapters', { chapterId: target.dataset.jumpChapter });
        return;
      }
      if (target.id === 'hero-mock-btn') {
        state.examSubTab = 'mcq';
        state.examMode = 'mock';
        resetExamSession(true);
        setView('exam');
        startExamTimer();
        return;
      }
      if (target.id === 'hero-calc-btn') {
        setView('calculators');
        return;
      }

      // Chapters view
      if (target.id === 'toggle-mobile-sidebar') {
        state.mobileSidebarOpen = !state.mobileSidebarOpen;
        renderApp();
        return;
      }
      if (target.id === 'chapter-search-clear') {
        state.chapterSearch = '';
        renderApp();
        return;
      }
      if (target.dataset.selectChapter) {
        state.selectedChapterId = target.dataset.selectChapter;
        state.mobileSidebarOpen = false;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (target.dataset.toggleComplete) {
        toggleChapterCompleted(target.dataset.toggleComplete);
        renderApp();
        return;
      }
      if (target.dataset.quizChapter) {
        state.examSubTab = 'mcq';
        state.examMode = 'practice';
        state.practiceChapter = target.dataset.quizChapter;
        state.practiceType = 'all';
        resetExamSession(true);
        setView('exam');
        return;
      }

      // Formula sheet print
      if (target.id === 'print-formulas-btn') {
        window.print();
        return;
      }

      // Flashcards
      if (target.id === 'flashcard-card' || target.id === 'fc-flip-btn') {
        state.fcFlipped = !state.fcFlipped;
        const card = document.getElementById('flashcard-card');
        if (card) card.classList.toggle('flipped', state.fcFlipped);
        return;
      }
      if (target.id === 'fc-prev-btn') {
        if (state.fcIndex > 0) {
          state.fcIndex--;
          state.fcFlipped = false;
          renderApp();
        }
        return;
      }
      if (target.id === 'fc-next-btn') {
        const list = getFilteredFlashcards();
        if (state.fcIndex < list.length - 1) {
          state.fcIndex++;
          state.fcFlipped = false;
          renderApp();
        }
        return;
      }
      if (target.id === 'fc-master-btn') {
        const fcId = Number(target.dataset.fcId);
        toggleFlashcardMastered(Number.isNaN(fcId) ? target.dataset.fcId : fcId);
        renderApp();
        return;
      }
      if (target.dataset.fcJump !== undefined) {
        state.fcIndex = Number(target.dataset.fcJump) || 0;
        state.fcFlipped = false;
        renderApp();
        return;
      }
      if (target.id === 'fc-shuffle-btn') {
        const { flashcards } = getData();
        const ids = flashcards.map((f) => f.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        state.fcOrderIds = ids;
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderApp();
        return;
      }
      if (target.id === 'fc-reset-btn') {
        writeStorage(STORAGE_KEYS.MASTERED_FLASHCARDS, []);
        state.fcOnlyUnmastered = false;
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderApp();
        return;
      }

      // Calculators
      if (target.dataset.calcTab) {
        state.activeCalc = target.dataset.calcTab;
        renderApp();
        return;
      }

      // Exam view
      if (target.dataset.examSubtab) {
        state.examSubTab = target.dataset.examSubtab;
        renderApp();
        return;
      }
      if (target.dataset.setExamMode) {
        const nextMode = target.dataset.setExamMode;
        if (nextMode !== state.examMode) {
          state.examMode = nextMode;
          resetExamSession(true);
          renderApp();
        }
        return;
      }
      if (target.id === 'exam-timer-toggle') {
        if (state.examTimerRunning) stopExamTimer();
        else startExamTimer();
        renderApp();
        return;
      }
      if (target.dataset.pickMcq) {
        if (state.examMode === 'mock' && !state.examTimerRunning && !state.examSubmitted) {
          startExamTimer();
        }
        const qId = Number(target.dataset.pickMcq);
        const key = Number.isNaN(qId) ? target.dataset.pickMcq : qId;
        state.examAnswers[key] = target.dataset.pickOpt;
        renderApp();
        return;
      }
      if (target.dataset.flagMcq) {
        const qId = Number(target.dataset.flagMcq);
        const key = Number.isNaN(qId) ? target.dataset.flagMcq : qId;
        state.examFlags[key] = !state.examFlags[key];
        renderApp();
        return;
      }
      if (target.dataset.jumpMcq !== undefined) {
        state.examCurrentIdx = Number(target.dataset.jumpMcq) || 0;
        renderApp();
        return;
      }
      if (target.id === 'mcq-prev-btn') {
        if (state.examCurrentIdx > 0) {
          state.examCurrentIdx--;
          renderApp();
        }
        return;
      }
      if (target.id === 'mcq-next-btn') {
        const list = getActiveMcqs();
        if (state.examCurrentIdx < list.length - 1) {
          state.examCurrentIdx++;
          renderApp();
        }
        return;
      }
      if (target.id === 'submit-exam-btn') {
        submitExam();
        return;
      }
      if (target.id === 'reset-exam-btn' || target.id === 'exam-retry-btn') {
        resetExamSession(true);
        renderApp();
        return;
      }
      if (target.id === 'toggle-wrong-only') {
        state.examShowOnlyWrong = !state.examShowOnlyWrong;
        renderApp();
        return;
      }

      // Written problems
      if (target.dataset.toggleWritten) {
        const key = target.dataset.toggleWritten;
        state.writtenOpenParts[key] = !state.writtenOpenParts[key];
        renderApp();
        return;
      }
      if (target.id === 'written-expand-all') {
        const { writtenProblems } = getData();
        writtenProblems.forEach((p) => {
          (p.parts || []).forEach((_, idx) => {
            state.writtenOpenParts[`${p.id}-${idx}`] = true;
          });
        });
        renderApp();
        return;
      }
      if (target.id === 'written-collapse-all') {
        state.writtenOpenParts = {};
        renderApp();
        return;
      }
    });

    // Inputs & Selects inside #app-main
    main?.addEventListener('input', (e) => {
      const el = e.target;
      if (el.id === 'chapter-search-input') {
        const pos = el.selectionStart;
        state.chapterSearch = el.value;
        renderApp();
        const nextEl = document.getElementById('chapter-search-input');
        if (nextEl) {
          nextEl.focus();
          if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
        }
      } else if (el.id === 'formula-search-input') {
        const pos = el.selectionStart;
        state.formulaSearch = el.value;
        renderApp();
        const nextEl = document.getElementById('formula-search-input');
        if (nextEl) {
          nextEl.focus();
          if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
        }
      }
    });

    main?.addEventListener('change', (e) => {
      const el = e.target;
      if (el.id === 'formula-chapter-filter') {
        state.formulaChapterFilter = el.value;
        renderApp();
      } else if (el.id === 'fc-chapter-filter') {
        state.fcChapterFilter = el.value;
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderApp();
      } else if (el.id === 'fc-unmastered-only') {
        state.fcOnlyUnmastered = el.checked;
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderApp();
      } else if (el.id === 'practice-chapter-select') {
        state.practiceChapter = el.value;
        resetExamSession(true);
        renderApp();
      } else if (el.id === 'practice-type-select') {
        state.practiceType = el.value;
        resetExamSession(true);
        renderApp();
      } else if (el.closest('form[data-calc-form]')) {
        // Live recalculate when user edits any calculator field and blurs/changes
        updateCalcLive(el.closest('form[data-calc-form]'));
      }
    });

    main?.addEventListener('submit', (e) => {
      const form = e.target.closest('form[data-calc-form]');
      if (form) {
        e.preventDefault();
        updateCalcLive(form);
      }
    });

    // Keyboard shortcuts for Flashcards view
    document.addEventListener('keydown', (e) => {
      if (state.view !== 'flashcards') return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        const card = document.getElementById('flashcard-card');
        if (card) card.classList.toggle('flipped', state.fcFlipped);
      } else if (e.key === 'ArrowLeft') {
        if (state.fcIndex > 0) {
          e.preventDefault();
          state.fcIndex--;
          state.fcFlipped = false;
          renderApp();
        }
      } else if (e.key === 'ArrowRight') {
        const list = getFilteredFlashcards();
        if (state.fcIndex < list.length - 1) {
          e.preventDefault();
          state.fcIndex++;
          state.fcFlipped = false;
          renderApp();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. BOOTSTRAP
     ------------------------------------------------------------------------ */

  function init() {
    updateThemeUI();
    bindGlobalEvents();
    renderApp();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-run KaTeX once deferred CDN scripts finish loading
  window.addEventListener('load', () => {
    renderMath(document.getElementById('app-main'));
  });
})(typeof window !== 'undefined' ? window : globalThis);
