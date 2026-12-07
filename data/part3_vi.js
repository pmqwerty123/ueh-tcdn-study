window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [] };

window.TCDN_DATA.chapters.push(
  {
    id: "ross-ch26",
    order: 10,
    block: "Khối 4: Tài chính Ngắn hạn",
    book: "Ross",
    chapterLabel: "Ross — Chương 26",
    title: "Tài chính và Hoạch định ngắn hạn",
    englishTitle: "Short-Term Finance and Planning",
    readMinutes: 14,
    summary:
      "Chương 26 giải thích cách tiền mặt vận động qua Vốn luân chuyển ròng (NWC), phân biệt Nguồn tiền và Sử dụng tiền, đo lường Chu kỳ kinh doanh và Chu kỳ tiền mặt, cân bằng chính sách tài chính ngắn hạn Linh hoạt vs. Thắt chặt, lập Dự toán tiền mặt và tính lãi suất thực tế của các khoản vay ngắn hạn.",
    sections: [
      {
        heading: "1. Truy vết Tiền mặt & Vốn luân chuyển ròng (NWC)",
        intuition:
          "Bảng cân đối kế toán luôn phải cân bằng. Vì Vốn luân chuyển ròng (NWC) bằng Tài sản ngắn hạn trừ Nợ ngắn hạn, việc tách riêng Tiền mặt khỏi các tài sản và nợ khác giúp ta thấy chính xác hoạt động kinh doanh nào tạo ra tiền và hoạt động nào hút tiền.",
        formulas: [
          {
            label: "Định nghĩa Vốn luân chuyển ròng (NWC)",
            latex: String.raw`\text{NWC} = (\text{Cash} + \text{Other Current Assets}) - \text{Current Liabilities}`,
            note: "Tách Tiền mặt (Cash) khỏi Tài sản ngắn hạn khác để quan sát biến động tiền."
          },
          {
            label: "Phương trình Tiền mặt từ Bảng cân đối kế toán",
            latex: String.raw`\text{Cash} = \text{Long-Term Debt} + \text{Equity} + \text{Current Liabilities} - \text{Current Assets (excl. Cash)} - \text{Fixed Assets}`,
            note: "Tiền mặt tăng khi Nợ hoặc Vốn chủ tăng, hoặc khi Tài sản phi tiền mặt giảm."
          }
        ]
      },
      {
        heading: "2. Bảng tra Nguồn tiền vs. Sử dụng tiền (Câu hỏi tủ UEH)",
        intuition:
          "Doanh nghiệp nhận được tiền (Nguồn tiền) khi đi vay/huy động thêm vốn (Nợ hoặc Vốn chủ tăng) hoặc khi bán/thu hồi tài sản (Tài sản phi tiền mặt giảm). Ngược lại, doanh nghiệp chi tiền (Sử dụng tiền) khi trả nợ/chia cổ tức (Nợ hoặc Vốn chủ giảm) hoặc khi mua thêm tài sản (Tài sản phi tiền mặt tăng).",
        table: {
          headers: ["Biến động khoản mục BCĐKT", "Tác động lên Tiền", "Phân loại", "Ví dụ thực tế"],
          rows: [
            [
              String.raw`**Nợ phải trả $\uparrow$** hoặc **Vốn chủ $\uparrow$**`,
              String.raw`Tiền $\uparrow$`,
              "**Nguồn tiền** (Source of Cash)",
              "Vay ngắn/dài hạn, phát hành cổ phiếu, Khoản phải trả (A/P) tăng"
            ],
            [
              String.raw`**Tài sản phi tiền mặt $\downarrow$**`,
              String.raw`Tiền $\uparrow$`,
              "**Nguồn tiền** (Source of Cash)",
              "Bán hàng tồn kho, thu hồi Khoản phải thu (A/R), thanh lý TSCĐ"
            ],
            [
              String.raw`**Nợ phải trả $\downarrow$** hoặc **Vốn chủ $\downarrow$**`,
              String.raw`Tiền $\downarrow$`,
              "**Sử dụng tiền** (Use of Cash)",
              "Trả nợ vay, thanh toán A/P, trả cổ tức tiền mặt, mua lại cổ phiếu"
            ],
            [
              String.raw`**Tài sản phi tiền mặt $\uparrow$**`,
              String.raw`Tiền $\downarrow$`,
              "**Sử dụng tiền** (Use of Cash)",
              String.raw`Mua hàng tồn kho, bán chịu tăng (A/R $\uparrow$), đầu tư TSCĐ (CapEx)`
            ]
          ]
        },
        formulas: [
          {
            label: "Biến động Tiền mặt ròng",
            latex: String.raw`\Delta \text{Cash} = \text{Total Sources of Cash} - \text{Total Uses of Cash}`,
            note: "Lưu ý: Khoản mục Tiền mặt tự thân nó không bao giờ được xếp vào Nguồn tiền hay Sử dụng tiền."
          }
        ]
      },
      {
        heading: "3. Chu kỳ kinh doanh & Chu kỳ tiền mặt",
        intuition:
          "Chu kỳ kinh doanh (Operating Cycle) đo tổng số ngày từ lúc nhập hàng tồn kho đến khi thu được tiền từ khách hàng. Vì nhà cung cấp thường cho phép mua chịu, Chu kỳ tiền mặt (Cash Cycle) trừ đi thời gian được trả chậm (Kỳ trả tiền bình quân)—cho biết chính xác số ngày tiền của chính doanh nghiệp bị kẹt lại và cần tài trợ.",
        bullets: [
          String.raw`**Kỳ tồn kho (Inventory Period):** $\text{Inventory Turnover} = \dfrac{\text{COGS}}{\text{Average Inventory}}$, $\quad \text{Inventory Period} = \dfrac{365}{\text{Inventory Turnover}}$.`,
          String.raw`**Kỳ thu tiền bình quân (A/R Period):** $\text{Receivables Turnover} = \dfrac{\text{Credit Sales}}{\text{Average A/R}}$, $\quad \text{A/R Period} = \dfrac{365}{\text{Receivables Turnover}}$.`,
          String.raw`**Kỳ trả tiền bình quân (A/P Period):** $\text{Payables Turnover} = \dfrac{\text{COGS}}{\text{Average A/P}}$, $\quad \text{A/P Period} = \dfrac{365}{\text{Payables Turnover}}$.`
        ],
        formulas: [
          {
            label: "Chu kỳ kinh doanh (Operating Cycle)",
            latex: String.raw`\text{Operating Cycle} = \text{Inventory Period} + \text{A/R Period}`,
            note: "Khoảng thời gian từ lúc nhập kho nguyên vật liệu/hàng hóa đến lúc thu tiền bán hàng."
          },
          {
            label: "Chu kỳ tiền mặt (Cash Cycle)",
            latex: String.raw`\text{Cash Cycle} = \text{Operating Cycle} - \text{A/P Period} = \text{Inventory Period} + \text{A/R Period} - \text{A/P Period}`,
            note: "Khoảng thời gian từ lúc trả tiền cho nhà cung cấp đến lúc thu được tiền từ khách hàng."
          }
        ]
      },
      {
        heading: "4. Chính sách tài chính ngắn hạn Linh hoạt vs. Thắt chặt",
        intuition:
          "Giữ nhiều tài sản ngắn hạn mang lại cảm giác an toàn nhưng gây đọng vốn; vận hành quá tinh gọn giúp tiết kiệm vốn nhưng dễ đứt hàng hoặc thiếu tiền. Chính sách tối ưu cân bằng giữa Chi phí nắm giữ (Carrying Costs: chi phí cơ hội của tiền nhàn rỗi, lưu kho, lỗi thời—tăng theo Tài sản ngắn hạn) và Chi phí thiếu hụt (Shortage Costs: hụt hàng, mất doanh thu, vay khẩn cấp—giảm khi Tài sản ngắn hạn tăng).",
        table: {
          headers: ["Đặc điểm", "Chính sách Linh hoạt (Flexible)", "Chính sách Thắt chặt (Restrictive)"],
          rows: [
            ["Tỷ lệ TSNH / Doanh thu", "Cao (nhiều tiền mặt, tồn kho lớn, bán chịu dễ)", "Thấp (tiền tối thiểu, tồn kho JIT, siết tín dụng)"],
            ["Cơ cấu tài trợ", "Ưu tiên nợ dài hạn / vốn chủ (ít rủi ro đảo nợ)", "Ưu tiên nợ ngắn hạn (lãi thấp hơn nhưng rủi ro tái tài trợ cao)"],
            ["Chi phí chi phối", "Chi phí nắm giữ cao, Chi phí thiếu hụt thấp", "Chi phí nắm giữ thấp, Chi phí thiếu hụt cao"]
          ]
        }
      },
      {
        heading: "5. Dự toán tiền mặt (Cash Budgeting)",
        intuition:
          "Lợi nhuận kế toán không trả được hóa đơn—chỉ có tiền mặt thực thu mới trả được. Dự toán tiền mặt theo dõi thời điểm doanh thu bán chịu thực sự chuyển thành tiền thu vào và thời điểm các khoản chi rời khỏi tài khoản, qua đó xác định nhu cầu vay ngắn hạn hoặc lượng tiền thặng dư để đầu tư.",
        bullets: [
          String.raw`**Thu tiền (Cash Collections):** $\text{Cash Collections}_t = (\text{Tỷ lệ thu ngay}_t \times \text{Doanh thu}_t) + (\text{Thu nợ kỳ trước}) = \text{A/R đầu kỳ} + \text{Doanh thu}_t - \text{A/R cuối kỳ}$.`,
          "**Chi tiền (Cash Disbursements):** Thanh toán A/P cho nhà cung cấp (thường trễ 1 kỳ), lương/thuế/chi phí hoạt động, chi đầu tư TSCĐ (CapEx), lãi vay và cổ tức.",
          String.raw`**Kiểm tra số dư tiền:** $\text{Dòng tiền thuần} = \text{Tổng thu} - \text{Tổng chi}$; $\quad \text{Tiền cuối kỳ} = \text{Tiền đầu kỳ} + \text{Dòng tiền thuần}$; $\quad \text{Thặng dư / (Thiếu hụt)} = \text{Tiền cuối kỳ} - \text{Số dư tiền tối thiểu}$.`
        ]
      },
      {
        heading: "6. Tài trợ ngắn hạn (Short-Term Borrowing)",
        intuition:
          "Khi vay ngắn hạn ngân hàng, lãi suất danh nghĩa trên hợp đồng thường thấp hơn chi phí thực tế doanh nghiệp phải chịu nếu có phí cam kết (trên phần hạn mức chưa rút) hoặc yêu cầu số dư bù trừ (bắt buộc giữ lại một phần tiền vay không hưởng lãi tại ngân hàng).",
        bullets: [
          "**Hạn mức tín dụng (Lines of Credit):** Không cam kết (noncommitted, thỏa thuận linh hoạt) vs. Có cam kết (committed, ràng buộc pháp lý và thường thu thêm phí cam kết trên phần hạn mức chưa sử dụng).",
          "**Số dư bù trừ (Compensating Balances):** Khi ngân hàng yêu cầu giữ tỷ lệ $cb$ của khoản vay $B$ trong tài khoản không lãi suất, tiền thực dùng chỉ là $B(1 - cb)$, làm lãi suất hiệu dụng tăng lên."
        ],
        formulas: [
          {
            label: "Lãi suất hiệu dụng khi có Số dư bù trừ",
            latex: String.raw`\text{Effective Rate (1 kỳ)} = \frac{\text{Lãi phải trả (+ Phí)}}{\text{Số tiền thực dùng}} = \frac{r}{1 - cb}, \qquad \text{EAR} = (1 + r_{\text{kỳ}})^m - 1`,
            note: "Nếu kỳ hạn vay ngắn hơn 1 năm (ví dụ 90 ngày), phải quy đổi sang EAR theo số kỳ m trong năm."
          }
        ],
        table: {
          headers: ["Công cụ tài trợ có đảm bảo", "Tài sản đảm bảo / Cơ chế", "Ai chịu rủi ro khách hàng vỡ nợ?"],
          rows: [
            ["Cầm cố Khoản phải thu (A/R Assignment)", "Thế chấp A/R để vay ngân hàng", "Bên vay (ngân hàng có quyền truy đòi)"],
            ["Bao thanh toán (Factoring)", "Bán đứt A/R với giá chiết khấu", "Đơn vị bao thanh toán (Factor, nếu miễn truy đòi)"],
            ["Vay thế chấp Hàng tồn kho", "Thế chấp toàn bộ (Blanket lien), Biên nhận tín thác (Trust receipt), hoặc Kho ngoại quan (Field warehouse)", "Bên vay"]
          ]
        }
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tính Chu kỳ kinh doanh và Chu kỳ tiền mặt",
        prompt:
          "Công ty A có Doanh thu bán chịu = 365.000 USD và Giá vốn hàng bán (COGS) = 219.000 USD. Hàng tồn kho bình quân = 30.000 USD, Khoản phải thu bình quân = 40.000 USD, Khoản phải trả bình quân = 18.000 USD. Dùng quy ước 365 ngày/năm.",
        steps: [
          String.raw`Vòng quay HTK $= \dfrac{219{,}000}{30{,}000} = 7.30\text{ lần} \implies \text{Kỳ tồn kho} = \dfrac{365}{7.30} = 50.00\text{ ngày}$.`,
          String.raw`Vòng quay A/R $= \dfrac{365{,}000}{40{,}000} = 9.125\text{ lần} \implies \text{Kỳ thu tiền} = \dfrac{365}{9.125} = 40.00\text{ ngày}$.`,
          String.raw`Chu kỳ kinh doanh $= 50.00 + 40.00 = \mathbf{90.00\text{ ngày}}$.`,
          String.raw`Vòng quay A/P $= \dfrac{219{,}000}{18{,}000} = 12.1667\text{ lần} \implies \text{Kỳ trả tiền} = \dfrac{365}{12.1667} = 30.00\text{ ngày}$.`,
          String.raw`Chu kỳ tiền mặt $= 90.00 - 30.00 = \mathbf{60.00\text{ ngày}}$.`
        ],
        answer: "Chu kỳ kinh doanh = 90,00 ngày; Chu kỳ tiền mặt = 60,00 ngày (Công ty A phải tự tài trợ vốn cho 60 ngày hoạt động)."
      },
      {
        title: "Ví dụ 2: Lập Dự toán tiền mặt hai quý (Q1–Q2)",
        prompt:
          "Đơn vị tính: nghìn USD. A/R đầu kỳ = 60, Tiền đầu kỳ = 25, Số dư tiền tối thiểu yêu cầu = 20. Doanh thu Q1 = 200 và Q2 = 300 (thu 60% ngay trong quý và 40% ở quý sau). Tổng chi tiền Q1 = 190 và Q2 = 220.",
        steps: [
          String.raw`Thu tiền Q1 $= 0.6(200) + 60 = 120 + 60 = 180$ nghìn USD; Thu tiền Q2 $= 0.6(300) + 0.4(200) = 180 + 80 = 260$ nghìn USD.`,
          String.raw`Dòng tiền thuần Q1 $= 180 - 190 = -10$ nghìn USD $\implies$ Tiền cuối Q1 $= 25 - 10 = 15$ nghìn USD $\implies$ Thiếu hụt $15 - 20 = -5$ nghìn USD (cần vay ngắn hạn 5 nghìn USD).`,
          String.raw`Dòng tiền thuần Q2 $= 260 - 220 = +40$ nghìn USD $\implies$ Tiền cuối Q2 (trước tài trợ) $= 15 + 40 = 55$ nghìn USD $\implies$ Thặng dư $55 - 20 = +35$ nghìn USD (trả nợ vay 5 nghìn USD và còn dư đầu tư 30 nghìn USD).`
        ],
        answer: "Q1 thiếu hụt 5 nghìn USD (cần vay 5 nghìn USD); Q2 thặng dư 35 nghìn USD so với mức tối thiểu 20 nghìn USD."
      },
      {
        title: "Ví dụ 3: Lãi suất hiệu dụng của Hạn mức tín dụng & Số dư bù trừ",
        prompt:
          "(a) Hạn mức tín dụng cam kết 100.000 USD với lãi suất 8%/năm và phí cam kết 0,5% trên phần chưa sử dụng; công ty rút vay 60.000 USD trong 1 năm. (b) Khoản vay 100.000 USD lãi suất 8%/năm kèm yêu cầu số dư bù trừ 20%.",
        steps: [
          String.raw`(a) Tiền lãi $= 60{,}000 \times 8\% = 4{,}800$ USD; Phí cam kết trên 40.000 USD chưa dùng $= 40{,}000 \times 0.5\% = 200$ USD.`,
          String.raw`(a) Lãi suất hiệu dụng $= \dfrac{4{,}800 + 200}{60{,}000} = \mathbf{8.33\%}$.`,
          String.raw`(b) Tiền lãi $= 100{,}000 \times 8\% = 8{,}000$ USD; Tiền thực dùng $= 100{,}000 \times (1 - 0.20) = 80{,}000$ USD.`,
          String.raw`(b) Lãi suất hiệu dụng $= \dfrac{8{,}000}{80{,}000} = \mathbf{10.00\%}$.`
        ],
        answer: "(a) Lãi suất hiệu dụng = 8,33%/năm; (b) Lãi suất hiệu dụng = 10,00%/năm."
      }
    ],
    examTraps: [
      "Bẫy Nguồn tiền vs. Sử dụng tiền: A/R hoặc Hàng tồn kho TĂNG là Sử dụng tiền (không phải nguồn tiền!), trong khi A/P TĂNG là Nguồn tiền. Bản thân Tiền mặt không bao giờ nằm trong bảng phân loại nguồn/sử dụng.",
      String.raw`Bẫy dấu Chu kỳ tiền mặt: Kỳ trả tiền (A/P Period) dài hơn sẽ LÀM GIẢM Chu kỳ tiền mặt ($\text{OC} - \text{A/P Period}$); còn Kỳ tồn kho hoặc Kỳ thu tiền dài hơn sẽ LÀM TĂNG Chu kỳ tiền mặt.`,
      "Chu kỳ tiền mặt âm: Các chuỗi bán lẻ như siêu thị/Amazon thu tiền mặt ngay (A/R rất thấp) và trả chậm cho nhà cung cấp (A/P cao), tạo ra chu kỳ tiền mặt âm—tức là nhà cung cấp đang tài trợ vốn cho doanh nghiệp!",
      String.raw`Bẫy Số dư bù trừ: Luôn lấy tổng tiền lãi (cộng phí cam kết nếu có) chia cho SỐ TIỀN THỰC DÙNG $B(1 - cb)$, tuyệt đối không chia cho mệnh giá khoản vay $B$. Nếu kỳ hạn vay dưới 1 năm, nhớ ghép lãi ra EAR.`
    ],
    keyFormulas: [
      {
        name: "Chu kỳ kinh doanh & Chu kỳ tiền mặt",
        latex: String.raw`\text{OC} = \text{Inv. Period} + \text{A/R Period}; \quad \text{CC} = \text{OC} - \text{A/P Period}`,
        tip: "Đổi vòng quay ra số ngày bằng cách lấy 365 chia cho hệ số vòng quay."
      },
      {
        name: "Lãi suất hiệu dụng với Số dư bù trừ",
        latex: String.raw`\text{Effective Rate} = \frac{r}{1 - cb}`,
        tip: "Chỉ dùng r/(1 - cb) cho 1 kỳ; nếu vay theo quý/tháng phải tính EAR = (1 + r_kỳ)^m - 1."
      }
    ]
  },
  {
    id: "ross-ch27",
    order: 11,
    block: "Khối 4: Tài chính Ngắn hạn",
    book: "Ross",
    chapterLabel: "Ross — Chương 27",
    title: "Quản trị Tiền mặt",
    englishTitle: "Cash Management",
    readMinutes: 14,
    summary:
      "Chương 27 trình bày bốn động cơ nắm giữ tiền mặt, quản trị tiền nổi (Float), phân tích NPV của hệ thống hộp thư khóa (Lockbox), hai mô hình xác định số dư tiền mặt mục tiêu kinh điển (Baumol và Miller–Orr), cùng các công cụ thị trường tiền tệ để đầu tư tiền nhàn rỗi.",
    sections: [
      {
        heading: "1. Động cơ nắm giữ tiền mặt (Motives for Holding Cash)",
        intuition:
          "Tiền mặt không sinh lời trực tiếp, nhưng doanh nghiệp vẫn phải giữ tiền để thanh toán trơn tru, phòng ngừa biến cố, chớp thời cơ và đáp ứng điều kiện ngân hàng. Cần phân biệt: Quản trị tiền mặt (Cash management) tối ưu hóa tỷ trọng giữa tiền mặt 0% lãi và tín phiếu kho bạc, còn Quản trị thanh khoản (Liquidity management) tối ưu hóa tổng lượng tiền mặt + chứng khoán khả nhượng.",
        bullets: [
          "**Động cơ giao dịch (Transaction Motive):** Đáp ứng nhu cầu chi tiêu thường nhật khi dòng tiền thu và chi không khớp thời điểm.",
          "**Động cơ dự phòng (Precautionary Motive):** Đệm an toàn cho các cú sốc thiếu hụt bất ngờ (quy mô nhỏ hơn nếu có hạn mức tín dụng dự phòng).",
          "**Động cơ đầu cơ (Speculative Motive):** Giữ sẵn thanh khoản để tận dụng cơ hội mua hàng giá hời, chiết khấu đột xuất hoặc biến động lãi suất.",
          "**Số dư bù trừ (Compensating Balances):** Mức tiền gửi tối thiểu theo yêu cầu ngân hàng để bù đắp phí dịch vụ hoặc điều kiện vay vốn."
        ]
      },
      {
        heading: "2. Quản trị tiền nổi (Float Management)",
        intuition:
          "Tiền nổi (Float) là độ trễ thời gian giữa lúc doanh nghiệp ghi nhận séc thu/chi trên sổ sách kế toán và lúc ngân hàng thực sự bù trừ tiền. Mục tiêu quản trị là tối đa hóa tiền nổi chi dương (chi chậm ra) và tối thiểu hóa tiền nổi thu âm (thu nhanh vào).",
        bullets: [
          String.raw`**Tiền nổi chi (Disbursement Float):** $\text{Available Bank Balance} - \text{Book Balance} \ge 0$ (séc đã phát hành nhưng chưa trừ khỏi tài khoản ngân hàng).`,
          String.raw`**Tiền nổi thu (Collection Float):** $\text{Available Bank Balance} - \text{Book Balance} \le 0$ (séc đã nộp nhưng ngân hàng chưa ghi có).`,
          "**3 cấu phần của tiền nổi:** Độ trễ bưu điện (Mail float) + Độ trễ xử lý nội bộ (Processing float) + Độ trễ bù trừ ngân hàng (Availability float)."
        ],
        formulas: [
          {
            label: "Tiền nổi ròng (Net Float)",
            latex: String.raw`\text{Net Float} = \text{Disbursement Float} + \text{Collection Float} = \text{Available Bank Balance} - \text{Book Balance}`,
            note: "Net Float dương nghĩa là số dư khả dụng tại ngân hàng lớn hơn số dư trên sổ sách."
          }
        ]
      },
      {
        heading: "3. Quản trị thu tiền (Lockbox NPV) & Quản trị chi tiền",
        intuition:
          "Khi hệ thống Hộp thư khóa (Lockbox) giúp rút ngắn thời gian thu tiền thêm d ngày, doanh nghiệp lập tức giải phóng vĩnh viễn một khoản tiền mặt một lần ngay hôm nay (Thu tiền mỗi ngày nhân d ngày). Ta so sánh khoản tiền giải phóng ngay đó với Hiện giá (PV) của chi phí vận hành hộp thư khóa vĩnh viễn hàng năm.",
        formulas: [
          {
            label: "Lượng tiền giải phóng & NPV Hộp thư khóa",
            latex: String.raw`\text{Cash Released Today} = \text{Daily Collections} \times \text{Days Saved}`,
            note: "Đây là dòng tiền thu về một lần ngay tại t = 0."
          },
          {
            label: "NPV của hệ thống Lockbox",
            latex: String.raw`\text{NPV}_{\text{lockbox}} = (\text{Daily Collections} \times \text{Days Saved}) - \frac{\text{Annual Lockbox Cost}}{R}`,
            note: "Chấp nhận dự án Lockbox nếu NPV > 0 (tương đương tiền lãi kiếm được hàng năm lớn hơn phí Lockbox)."
          }
        ],
        bullets: [
          "**Quản trị chi tiền (Disbursement Management):** Dùng Tài khoản số dư bằng không (**Zero-Balance Accounts — ZBA**, các tài khoản con luôn giữ 0 USD và tự động rút đúng số tiền cần trả từ tài khoản tổng khi séc đến) và Kiểm soát chi tập trung (Controlled Disbursing) để dự báo chính xác dòng tiền ra mỗi ngày."
        ]
      },
      {
        heading: "4. Mô hình Số dư tiền mặt mục tiêu: Baumol & Miller–Orr",
        intuition:
          "Cả hai mô hình đều giải bài toán đánh đổi giữa Chi phí cơ hội (giữ nhiều tiền thì mất lãi suất R) và Chi phí giao dịch (bán chứng khoán nhiều lần tốn phí cố định F). Mô hình Baumol giả định tiền chi đều đặn hoàn toàn (tất định), còn mô hình Miller–Orr cho phép dòng tiền biến động ngẫu nhiên từng ngày theo phương sai ngày.",
        formulas: [
          {
            label: "Mô hình Baumol–Allais–Tobin (BAT — Chi tiêu đều đặn)",
            latex: String.raw`C^* = \sqrt{\frac{2FT}{R}}, \qquad \text{Average Cash} = \frac{C^*}{2}, \qquad \text{Total Cost} = \frac{C^*}{2}R + \frac{T}{C^*}F`,
            note: "F = phí cố định mỗi lần bán chứng khoán; T = tổng nhu cầu tiền mặt cả năm; R = lãi suất cơ hội năm. Tại C*, Chi phí cơ hội luôn bằng Chi phí giao dịch."
          },
          {
            label: "Mô hình Miller–Orr (Dòng tiền biến động ngẫu nhiên)",
            latex: String.raw`Z^* = L + \left(\frac{3F\sigma^2}{4R_{\text{daily}}}\right)^{1/3}, \qquad H^* = 3Z^* - 2L, \qquad \bar{C} = \frac{4Z^* - L}{3}`,
            note: "L = giới hạn dưới (mức sàn); sigma^2 = phương sai dòng tiền ròng NGÀY; R_daily = lãi suất NGÀY. Mục tiêu Z* luôn nằm ở vị trí 1/3 khoảng cách từ L lên H*."
          }
        ],
        bullets: [
          String.raw`**Quy tắc hành động Miller–Orr:** Nếu tiền chạm trần $H^*$, mua $H^* - Z^*$ chứng khoán khả nhượng để kéo tiền về $Z^*$.`,
          String.raw`Nếu tiền chạm sàn $L$, bán $Z^* - L$ chứng khoán khả nhượng để bơm tiền lên $Z^*$.`,
          String.raw`Nếu tiền nằm trong khoảng $(L, H^*)$, không giao dịch gì để tiết kiệm chi phí.`
        ]
      },
      {
        heading: "5. Đầu tư tiền nhàn rỗi vào Công cụ Thị trường tiền tệ",
        intuition:
          "Tiền nhàn rỗi tạm thời hoặc theo mùa vụ được gửi vào các công cụ thị trường tiền tệ (kỳ hạn dưới 1 năm) dựa trên 4 tiêu chí: Rủi ro vỡ nợ, Kỳ hạn, Tính thanh khoản/khả nhượng và Thuế.",
        table: {
          headers: ["Công cụ (Money Market)", "Tổ chức phát hành / Cơ chế", "Đặc điểm nổi bật"],
          rows: [
            ["Tín phiếu Kho bạc (T-bills)", "Chính phủ", "Rủi ro vỡ nợ gần như bằng 0, thanh khoản cao nhất, kỳ hạn 4–52 tuần"],
            ["Thương phiếu (Commercial Paper)", "Doanh nghiệp lớn uy tín cao", "Giấy nhận nợ ngắn hạn không TSĐB (≤ 270 ngày), lợi suất cao hơn T-bill"],
            ["Chứng chỉ tiền gửi khả nhượng (CDs)", "Ngân hàng thương mại", "Tiền gửi có kỳ hạn mệnh giá lớn, giao dịch được trên thị trường thứ cấp"],
            ["Hợp đồng mua lại (Repos)", "Nhà tạo lập / Ngân hàng", "Khoản vay qua đêm hoặc ngắn hạn có tài sản thế chấp là trái phiếu Chính phủ"],
            ["Chấp phiếu ngân hàng (BAs)", "Ngân hàng bảo lãnh hối phiếu", "Phổ biến trong thanh toán ngoại thương; rủi ro vỡ nợ rất thấp"]
          ]
        }
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tính Tiền nổi (Disbursement, Collection & Net Float)",
        prompt:
          "Một công ty viết séc chi trả 5.000 USD/ngày (mất 4 ngày để bù trừ) và nhận séc thu về 8.000 USD/ngày (mất 2 ngày để bù trừ). Tính các loại tiền nổi.",
        steps: [
          String.raw`Tiền nổi chi (Disbursement Float) $= +5{,}000 \times 4 = \mathbf{+20{,}000\text{ USD}}$.`,
          String.raw`Tiền nổi thu (Collection Float) $= -8{,}000 \times 2 = \mathbf{-16{,}000\text{ USD}}$.`,
          String.raw`Tiền nổi ròng (Net Float) $= +20{,}000 + (-16{,}000) = \mathbf{+4{,}000\text{ USD}}$.`
        ],
        answer: "Disbursement Float = +20.000 USD; Collection Float = -16.000 USD; Net Float = +4.000 USD."
      },
      {
        title: "Ví dụ 2: Đánh giá NPV Hệ thống Hộp thư khóa (Lockbox)",
        prompt:
          "Doanh nghiệp thu bình quân 500.000 USD/ngày. Hệ thống Lockbox giúp giảm 2 ngày tiền nổi thu, chi phí vận hành 45.000 USD/năm (kéo dài vĩnh viễn), lãi suất đầu tư ngắn hạn R = 6%/năm.",
        steps: [
          String.raw`Tiền mặt giải phóng ngay hôm nay $= 500{,}000 \times 2 = \mathbf{1{,}000{,}000\text{ USD}}$.`,
          String.raw`Hiện giá (PV) chi phí vận hành $= \dfrac{45{,}000}{0.06} = \mathbf{750{,}000\text{ USD}}$.`,
          String.raw`$\text{NPV}_{\text{lockbox}} = 1{,}000{,}000 - 750{,}000 = \mathbf{+250{,}000\text{ USD}} > 0$. (Hoặc thu lãi hàng năm $1{,}000{,}000 \times 6\% = 60{,}000 > 45{,}000\text{ USD/năm}$.)`
        ],
        answer: "NPV = +250.000 USD > 0, nên chấp nhận sử dụng hệ thống Lockbox."
      },
      {
        title: "Ví dụ 3: Xác định Số dư tiền mục tiêu theo Baumol và Miller–Orr",
        prompt:
          "(A) Mô hình Baumol: Nhu cầu tiền cả năm T = 1.250.000 USD, phí giao dịch F = 100 USD/lần, lãi suất R = 10%/năm. (B) Mô hình Miller–Orr: Sàn tiền mặt L = 20.000 USD, phí F = 100 USD, độ lệch chuẩn dòng tiền ngày sigma = 4.000 USD, lãi suất năm = 7,3% (365 ngày).",
        steps: [
          String.raw`(A) Baumol: $C^* = \sqrt{\dfrac{2 \times 100 \times 1{,}250{,}000}{0.10}} = \sqrt{2{,}500{,}000{,}000} = \mathbf{50{,}000\text{ USD}}$.`,
          String.raw`(A) Tiền bình quân $= \dfrac{50{,}000}{2} = 25{,}000$ USD; Số lần giao dịch $= \dfrac{1{,}250{,}000}{50{,}000} = 25$ lần; Tổng chi phí $= (25{,}000 \times 0.10) + (25 \times 100) = 2{,}500 + 2{,}500 = \mathbf{5{,}000\text{ USD}}$.`,
          String.raw`(B) Miller–Orr: Phương sai ngày $\sigma^2 = 4{,}000^2 = 16{,}000{,}000$; Lãi suất ngày $R_{\text{daily}} = \dfrac{0.073}{365} = 0.0002$.`,
          String.raw`(B) Phần chênh lệch $= \left(\dfrac{3 \times 100 \times 16{,}000{,}000}{4 \times 0.0002}\right)^{1/3} = (6{,}000{,}000{,}000{,}000)^{1/3} = 18{,}171.21$ USD.`,
          String.raw`(B) Mục tiêu $Z^* = 20{,}000 + 18{,}171.21 = \mathbf{38{,}171.21\text{ USD}}$; Giới hạn trên $H^* = 3(38{,}171.21) - 2(20{,}000) = \mathbf{74{,}513.62\text{ USD}}$; Bình quân $\bar{C} = \dfrac{4(38{,}171.21) - 20{,}000}{3} = \mathbf{44{,}228.27\text{ USD}}$.`
        ],
        answer: "Baumol: C* = 50.000 USD (Tổng chi phí = 5.000 USD). Miller–Orr: Z* = 38.171,21 USD; H* = 74.513,62 USD; Bình quân = 44.228,27 USD."
      }
    ],
    examTraps: [
      String.raw`Bẫy đơn vị thời gian trong Miller–Orr (Lỗi sai phổ biến nhất!): $\sigma^2$ là phương sai NGÀY nên $R$ BẮT BUỘC phải là lãi suất NGÀY ($R_{\text{năm}}/365$ hoặc $(1+R_{\text{năm}})^{1/365}-1$), tuyệt đối không dùng lãi suất năm! Đồng thời nhớ BÌNH PHƯƠNG $\sigma$ nếu đề cho độ lệch chuẩn thay vì phương sai.`,
      String.raw`Bẫy Baumol vs. Miller–Orr: Baumol dùng $T$ và $R$ theo NĂM; Miller–Orr dùng $\sigma^2$ và $R$ theo NGÀY. Ở mức $C^*$ của Baumol, Chi phí cơ hội luôn bằng Chi phí giao dịch.`,
      String.raw`Bẫy Lockbox NPV: Kiểm tra kỹ phí Lockbox được cho theo ngày, tháng hay năm—phải quy đổi về chi phí năm rồi chia cho $R$ ($\text{Annual Cost}/R$) trước khi trừ khỏi lượng tiền giải phóng.`
    ],
    keyFormulas: [
      {
        name: "NPV Hệ thống Lockbox",
        latex: String.raw`\text{NPV} = (\text{Daily Collections} \times \text{Days Saved}) - \frac{\text{Annual Cost}}{R}`,
        tip: "Đổi toàn bộ chi phí định kỳ sang mức hàng năm trước khi chia cho lãi suất năm R."
      },
      {
        name: "Mô hình Baumol (Số dư tiền tối ưu)",
        latex: String.raw`C^* = \sqrt{\frac{2FT}{R}}, \quad \text{Total Cost} = \frac{C^*}{2}R + \frac{T}{C^*}F`,
        tip: "Cả T (nhu cầu tiền) và R (lãi suất) đều tính theo năm."
      },
      {
        name: "Mô hình Miller–Orr",
        latex: String.raw`Z^* = L + \left(\frac{3F\sigma^2}{4R_{\text{daily}}}\right)^{1/3}, \quad H^* = 3Z^* - 2L, \quad \bar{C} = \frac{4Z^* - L}{3}`,
        tip: "Nhớ bình phương độ lệch chuẩn ngày và đổi lãi suất về lãi suất ngày!"
      }
    ]
  },
  {
    id: "ross-ch28",
    order: 12,
    block: "Khối 4: Tài chính Ngắn hạn",
    book: "Ross",
    chapterLabel: "Ross — Chương 28",
    title: "Quản trị Tín dụng và Hàng tồn kho",
    englishTitle: "Credit and Inventory Management",
    readMinutes: 15,
    summary:
      "Chương 28 bao phủ ba cấu phần của chính sách tín dụng thương mại, cách tính EAR khi từ bỏ chiết khấu thanh toán (như 2/10, net 30), phân tích NPV khi cấp tín dụng một lần hoặc thay đổi chính sách bán chịu, mô hình 5 chữ C, chính sách thu hồi nợ, hệ thống ABC, mô hình EOQ và Điểm đặt hàng lại kèm tồn kho an toàn.",
    sections: [
      {
        heading: "1. Ba thành phần của Chính sách tín dụng (Credit Policy)",
        intuition:
          "Bán chịu kích thích doanh thu nhưng làm chậm dòng tiền và phát sinh rủi ro nợ xấu. Một chính sách tín dụng hoàn chỉnh trả lời ba câu hỏi: (1) Cho nợ trong bao lâu và chiết khấu ra sao, (2) Khách hàng nào đáng tin cậy, và (3) Đòi nợ quá hạn như thế nào.",
        bullets: [
          "**Điều khoản bán hàng (Terms of Sale):** Thời hạn tín dụng, tỷ lệ chiết khấu và thời hạn hưởng chiết khấu, công cụ tín dụng (ghi sổ mở hay hối phiếu).",
          "**Phân tích tín dụng (Credit Analysis):** Đánh giá xác suất khách hàng thanh toán đúng hạn.",
          "**Chính sách thu hồi nợ (Collection Policy):** Giám sát công nợ và thu hồi các khoản quá hạn."
        ]
      },
      {
        heading: "2. Điều khoản bán hàng (2/10, net 30) & Chi phí từ bỏ chiết khấu",
        intuition:
          "Điều khoản \"2/10, net 30\" nghĩa là: trả trong 10 ngày đầu sẽ được giảm 2% (chỉ trả 98% hóa đơn), hoặc trả đủ 100% vào Ngày 30. Từ bỏ khoản chiết khấu này thực chất là đi vay 98% giá trị hóa đơn thêm 20 ngày (30 - 10) với mức lãi phải trả là 2% trên số gốc 98% đó.",
        table: {
          headers: ["Điều khoản mẫu", "Ý nghĩa thực tế"],
          rows: [
            ["\"2/10, net 30\"", "Chiết khấu 2% nếu trả trong 10 ngày; trả đủ 100% chậm nhất ngày thứ 30"],
            ["\"1/15, net 45\"", "Chiết khấu 1% nếu trả trong 15 ngày; trả đủ 100% chậm nhất ngày thứ 45"],
            ["\"net 30\"", "Không có chiết khấu; thanh toán toàn bộ trong vòng 30 ngày"],
            ["\"COD\" / \"CBD\"", "Trả tiền khi giao hàng / Trả tiền trước khi giao (không cấp tín dụng)"]
          ]
        },
        formulas: [
          {
            label: "Lãi suất hiệu dụng năm (EAR) khi từ bỏ chiết khấu",
            latex: String.raw`\text{EAR} = \left(1 + \frac{d}{1 - d}\right)^{\frac{365}{\text{Net} - \text{Disc}}} - 1`,
            note: "Lãi suất một kỳ là d/(1 - d) và số kỳ trong năm là 365 / (Net Period - Discount Period)."
          }
        ]
      },
      {
        heading: "3. Phân tích NPV cấp tín dụng một lần & Thay đổi chính sách",
        intuition:
          "Khi chuyển từ bán thu tiền ngay sang bán chịu 1 tháng (net 30), tại t = 0 doanh nghiệp mất hai khoản: (1) bị chậm thu ngay doanh thu PQ của khách hàng hiện hữu, và (2) phải bỏ thêm chi phí biến đổi v(Q' - Q) để sản xuất lượng hàng tăng thêm. Đổi lại, từ tháng 1 trở đi mãi mãi, doanh nghiệp thu thêm lãi gộp đóng góp (P - v)(Q' - Q) mỗi tháng.",
        formulas: [
          {
            label: "Cấp tín dụng một lần (One-Shot Credit Sale)",
            latex: String.raw`\text{NPV} = -v + \frac{(1 - \pi)P}{1 + R} > 0 \implies \text{Xác suất vỡ nợ hòa vốn } \pi^* = 1 - \frac{v(1 + R)}{P}`,
            note: "v = chi phí biến đổi, P = giá bán, pi = xác suất vỡ nợ, R = tỷ suất chiết khấu theo kỳ tín dụng."
          },
          {
            label: "Chuyển từ Tiền mặt sang Bán chịu 1 kỳ (Permanent Policy Change)",
            latex: String.raw`\text{NPV} = -\left[PQ + v(Q' - Q)\right] + \frac{(P - v)(Q' - Q)}{R}`,
            note: "Ngoặc vuông là chi phí chuyển đổi ban đầu tại t = 0; vế sau là PV dòng tiền tăng thêm vĩnh viễn hàng tháng."
          }
        ]
      },
      {
        heading: "4. Phân tích tín dụng (5 chữ C) & Chính sách thu hồi nợ",
        intuition:
          "Để sàng lọc khách hàng trước khi bán chịu và kiểm soát nợ xấu sau khi bán, nhà quản trị dùng khung 5 chữ C kết hợp theo dõi tuổi nợ.",
        bullets: [
          "**Mô hình 5 chữ C (5 Cs of Credit):** **Character** (Tư cách/uy tín trả nợ), **Capacity** (Năng lực dòng tiền trả nợ), **Capital** (Vốn tự có), **Collateral** (Tài sản đảm bảo), **Conditions** (Điều kiện kinh tế/ngành).",
          "**Chính sách thu hồi nợ:** Theo dõi Kỳ thu tiền bình quân (ACP) và **Bảng phân tích tuổi nợ (Aging Schedule)** (% A/R nằm trong nhóm 0–30, 31–60, 61–90, >90 ngày). Quy trình xử lý tăng dần: thư nhắc nợ -> gọi điện -> công ty thu hồi nợ -> khởi kiện."
        ]
      },
      {
        heading: "5. Quản trị Hàng tồn kho (ABC, EOQ & Điểm đặt hàng lại)",
        intuition:
          "Tương tự mô hình tiền mặt Baumol, đặt lô hàng lớn giúp giảm chi phí đặt hàng mỗi năm nhưng làm phình chi phí lưu kho (Carrying Costs); đặt lô nhỏ thì ngược lại. Sản lượng đặt hàng tối ưu (EOQ) cân bằng đúng hai chi phí này. Điểm đặt hàng lại (Reorder Point) đảm bảo hàng mới kịp về trước khi kho chạm đáy trong thời gian chờ giao (Lead Time).",
        table: {
          headers: ["Nhóm ABC", "Tỷ trọng số lượng mặt hàng", "Tỷ trọng giá trị tiền", "Mức độ kiểm soát"],
          rows: [
            ["Nhóm A", "~10–20%", "~70–80%", "Giám sát chặt chẽ, kiểm kê thường xuyên, tính EOQ kỹ"],
            ["Nhóm B", "~20–30%", "~15–25%", "Kiểm soát định kỳ ở mức vừa phải"],
            ["Nhóm C", "~50–60%", "~5–10%", "Đặt mua số lượng lớn đơn giản, giữ đệm dự phòng cao"]
          ]
        },
        formulas: [
          {
            label: "Sản lượng đặt hàng tối ưu (EOQ)",
            latex: String.raw`Q^* = \sqrt{\frac{2TD}{CC}}, \qquad \text{Total Inventory Cost} = \frac{Q^*}{2}CC + \frac{D}{Q^*}T`,
            note: "Ở đây D = nhu cầu hàng năm (đơn vị), T = chi phí cố định mỗi lần đặt hàng, CC = chi phí tồn trữ 1 đơn vị/năm. (Sách Ross ký hiệu T là nhu cầu năm và F là phí đặt hàng: sqrt(2TF/CC)—cả hai hoàn toàn tương đương.)"
          },
          {
            label: "Điểm đặt hàng lại (ROP) & Tồn kho bình quân",
            latex: String.raw`\text{Reorder Point} = (\text{Daily Usage} \times \text{Lead Time}) + \text{Safety Stock}, \qquad \text{Average Inventory} = \frac{Q^*}{2} + \text{Safety Stock}`,
            note: "Tồn kho an toàn (Safety Stock) cộng thêm vào ROP và Tồn kho bình quân nhưng không làm thay đổi EOQ (Q*)."
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tính EAR khi từ bỏ chiết khấu \"2/10, net 30\"",
        prompt:
          "Nhà cung cấp đưa ra điều khoản \"2/10, net 30\" trên hóa đơn 1.000 USD. Tính lãi suất hiệu dụng năm (EAR) nếu doanh nghiệp trả vào ngày thứ 30 thay vì ngày thứ 10.",
        steps: [
          String.raw`Lãi suất của kỳ 20 ngày $= \dfrac{0.02}{1 - 0.02} = \dfrac{0.02}{0.98} = 0.020408$ (tức $2.0408\%$).`,
          String.raw`Số kỳ ghép lãi trong năm $= \dfrac{365}{30 - 10} = \dfrac{365}{20} = 18.25$ kỳ.`,
          String.raw`$\text{EAR} = (1 + 0.020408)^{18.25} - 1 = \mathbf{44.59\%}$.`
        ],
        answer: "EAR = 44,59%/năm — chi phí tín dụng thương mại cực kỳ đắt đỏ, nên tận dụng chiết khấu nếu có thể vay ngân hàng với lãi suất thấp hơn 44,59%."
      },
      {
        title: "Ví dụ 2: NPV Cấp tín dụng một lần & Thay đổi Chính sách tín dụng",
        prompt:
          "(a) Cấp tín dụng một lần: Giá bán P = 100 USD, biến phí v = 75 USD, xác suất vỡ nợ pi = 15%, lãi suất kỳ R = 2%. (b) Chuyển từ bán tiền mặt sang \"net 30\": Giá P = 50 USD, biến phí v = 30 USD, sản lượng cũ Q = 1.000 đv/tháng, sản lượng mới Q' = 1.200 đv/tháng (không vỡ nợ), lãi suất tháng R = 1%.",
        steps: [
          String.raw`(a) $\text{NPV} = -75 + \dfrac{(1 - 0.15) \times 100}{1.02} = -75 + 83.33 = \mathbf{+8.33\text{ USD}} > 0$ (nên cấp tín dụng); $\pi^* = 1 - \dfrac{75 \times 1.02}{100} = \mathbf{23.50\%}$.`,
          String.raw`(b) Chi phí chuyển đổi tại $t=0$: $PQ + v(Q' - Q) = (50 \times 1{,}000) + 30(1{,}200 - 1{,}000) = 50{,}000 + 6{,}000 = \mathbf{56{,}000\text{ USD}}$.`,
          String.raw`(b) Dòng tiền tăng thêm hàng tháng $= (50 - 30)(1{,}200 - 1{,}000) = 20 \times 200 = \mathbf{4{,}000\text{ USD/tháng}}$.`,
          String.raw`(b) $\text{PV dòng tiền tăng thêm} = \dfrac{4{,}000}{0.01} = 400{,}000\text{ USD} \implies \text{NPV} = -56{,}000 + 400{,}000 = \mathbf{+344{,}000\text{ USD}}$.`
        ],
        answer: "(a) NPV = +8,33 USD (hòa vốn ở pi* = 23,50%); (b) NPV = +344.000 USD > 0, nên chuyển sang chính sách net 30."
      },
      {
        title: "Ví dụ 3: Tính EOQ, Tổng chi phí tồn kho và Điểm đặt hàng lại (ROP)",
        prompt:
          "Nhu cầu năm D = 18.250 đơn vị (tức 50 đv/ngày trong 365 ngày), chi phí đặt hàng T = 200 USD/đơn, chi phí tồn trữ CC = 4 USD/đv/năm, thời gian giao hàng Lead Time = 5 ngày, Tồn kho an toàn = 100 đơn vị.",
        steps: [
          String.raw`$\text{EOQ } (Q^*) = \sqrt{\dfrac{2 \times 200 \times 18{,}250}{4}} = \sqrt{1{,}825{,}000} = \mathbf{1{,}350.93 \approx 1{,}351\text{ đơn vị}}$.`,
          String.raw`Số đơn hàng/năm $= \dfrac{18{,}250}{1{,}350.93} = \mathbf{13.51\text{ đơn}}$; Tổng chi phí EOQ $= \left(\dfrac{1{,}350.93}{2} \times 4\right) + (13.51 \times 200) = 2{,}701.85 + 2{,}701.85 = \mathbf{5{,}403.70\text{ USD}}$.`,
          String.raw`Điểm đặt hàng lại (không có tồn kho an toàn) $= 50 \times 5 = \mathbf{250\text{ đơn vị}}$; Có tồn kho an toàn $= 250 + 100 = \mathbf{350\text{ đơn vị}}$.`
        ],
        answer: "Q* = 1.350,93 (xấp xỉ 1.351 đơn vị); Tổng chi phí EOQ = 5.403,70 USD; ROP = 250 đv (không SS) hoặc 350 đv (có SS = 100 đv)."
      }
    ],
    examTraps: [
      "Bẫy EAR chiết khấu: Với \"2/10, net 30\", mẫu số của lãi suất kỳ là (1 - 0,02) = 0,98 chứ KHÔNG phải 1,00; và số kỳ trong năm là 365 / (30 - 10) = 18,25 chứ KHÔNG phải 365/30!",
      String.raw`Bẫy NPV chính sách tín dụng: Tuyệt đối không quên khoản trễ thu tiền $-PQ$ tại $t=0$ của nhóm khách hàng cũ! Đồng thời phải khớp lãi suất $R$ theo đúng kỳ hạn bán chịu (ví dụ lãi suất tháng cho net 30).`,
      String.raw`Bẫy EOQ & Tồn kho an toàn: Tồn kho an toàn (Safety Stock) làm thay đổi Điểm đặt hàng lại (ROP) và Tồn kho bình quân ($\frac{Q^*}{2} + \text{SS}$), tăng thêm chi phí nắm giữ $\text{SS} \times CC$, nhưng KHÔNG làm thay đổi giá trị $Q^*$ (EOQ)!`
    ],
    keyFormulas: [
      {
        name: "EAR từ bỏ chiết khấu thanh toán",
        latex: String.raw`\text{EAR} = \left(1 + \frac{d}{1 - d}\right)^{\frac{365}{\text{Net} - \text{Disc}}} - 1`,
        tip: "Nhớ lấy (1 - d) ở mẫu số và (Net - Disc) ở số ngày mỗi kỳ."
      },
      {
        name: "NPV chuyển từ Tiền mặt sang Bán chịu",
        latex: String.raw`\text{NPV} = -\left[PQ + v(Q' - Q)\right] + \frac{(P - v)(Q' - Q)}{R}`,
        tip: "Kiểm tra kỹ R phải cùng đơn vị kỳ với thời hạn tín dụng (thường là theo tháng)."
      },
      {
        name: "Sản lượng đặt hàng tối ưu (EOQ) & Điểm đặt hàng lại",
        latex: String.raw`Q^* = \sqrt{\frac{2TD}{CC}}, \quad \text{ROP} = (\text{Daily Usage} \times \text{Lead Time}) + \text{Safety Stock}`,
        tip: "Safety Stock cộng thêm vào ROP nhưng không nằm trong công thức EOQ."
      }
    ]
  }
);
