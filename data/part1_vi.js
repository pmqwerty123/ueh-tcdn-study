window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [] };

window.TCDN_DATA.chapters.push(
  {
    id: "ross-ch1",
    order: 1,
    block: "Khối 1: Nền tảng & Định giá",
    book: "Ross",
    chapterLabel: "Ross — Chương 1",
    title: "Tổng quan về Tài chính Doanh nghiệp",
    englishTitle: "Introduction to Corporate Finance",
    readMinutes: 10,
    summary:
      "Chương 1 đặt nền móng cho toàn bộ môn Tài chính doanh nghiệp: doanh nghiệp trả lời ba quyết định tài chính cốt lõi nào trên bảng cân đối kế toán, mục tiêu tối thượng của nhà quản trị tài chính là gì, vấn đề đại diện phát sinh ra sao giữa cổ đông và ban điều hành, cũng như vai trò của thị trường sơ cấp và thứ cấp.",
    sections: [
      {
        heading: "1.1 Mô hình Bảng cân đối kế toán & 3 Câu hỏi Cốt lõi",
        intuition:
          "Hãy hình dung doanh nghiệp như một bảng cân đối kế toán chia làm hai vế: bên trái là những tài sản bạn sở hữu, bên phải là cách bạn huy động tiền để mua tài sản đó. Tài chính doanh nghiệp xoay quanh đúng 3 câu hỏi gắn liền với hai vế này.",
        formulas: [
          {
            label: "Mô hình Bảng cân đối kế toán của Doanh nghiệp",
            latex: String.raw`\text{Tổng Tài sản} = \text{Nợ phải trả} + \text{Vốn chủ sở hữu}`,
            note: "Tài sản nằm ở vế trái (quyết định đầu tư); Nợ và Vốn chủ sở hữu nằm ở vế phải (quyết định tài trợ).",
            variables: [
              { symbol: String.raw`\text{Tổng Tài sản}`, meaning: "Tổng giá trị thị trường của tài sản ngắn hạn và tài sản dài hạn mà doanh nghiệp kiểm soát (vế trái)" },
              { symbol: String.raw`\text{Nợ phải trả}`, meaning: "Nghĩa vụ tài chính phải hoàn trả cho chủ nợ/trái chủ, gồm nợ ngắn hạn và nợ dài hạn" },
              { symbol: String.raw`\text{Vốn chủ sở hữu}`, meaning: "Phần giá trị còn lại thuộc về cổ đông sau khi trừ toàn bộ nợ phải trả" }
            ],
            meaning:
              "Phương trình phản ánh một nguyên lý kinh tế căn bản: mọi tài sản mà doanh nghiệp nắm giữ đều phải được tài trợ bởi tiền đi vay (Nợ) hoặc tiền của chủ sở hữu (Vốn CSH). Nhờ sự cân bằng này, mọi quyết định tài chính đều quy về việc chọn tài sản nào ở vế trái (Hoạch định ngân sách vốn) và chọn tỷ lệ nguồn vốn nào ở vế phải (Cấu trúc vốn) sao cho giá trị doanh nghiệp đạt mức cao nhất.",
            whenToUse:
              "Dùng khi phân loại các quyết định của Giám đốc tài chính (CFO) vào 3 nhóm câu hỏi lớn trong câu trắc nghiệm lý thuyết UEH; lưu ý tài chính luôn nhìn theo giá trị thị trường thay vì giá trị sổ sách."
          }
        ],
        table: {
          headers: ["Câu hỏi cốt lõi", "Vị trí trên Bảng CĐKT", "Quyết định trọng tâm", "Thuật ngữ tiếng Anh"],
          rows: [
            [
              "1. Hoạch định ngân sách vốn",
              "Vế trái: Tài sản dài hạn",
              "Doanh nghiệp nên đầu tư vào những dự án/tài sản dài hạn nào?",
              "Capital Budgeting"
            ],
            [
              "2. Cấu trúc vốn",
              "Vế phải: Nợ & Vốn CSH dài hạn",
              "Doanh nghiệp nên huy động vốn dài hạn theo tỷ lệ Nợ / Vốn CSH nào?",
              "Capital Structure"
            ],
            [
              "3. Quản trị vốn luân chuyển ròng",
              "Phần trên: TSNH − Nợ NH",
              "Quản lý tiền mặt, tồn kho, phải thu và phải trả hằng ngày như thế nào?",
              "Net Working Capital Management"
            ]
          ]
        }
      },
      {
        heading: "1.2 Các loại hình Doanh nghiệp (Forms of Business Organization)",
        intuition:
          "Cách tổ chức pháp lý quyết định chủ sở hữu có phải chịu trách nhiệm bằng tài sản cá nhân hay không, bị đánh thuế mấy lần và huy động vốn lớn dễ hay khó.",
        table: {
          headers: ["Đặc điểm", "Doanh nghiệp tư nhân (Sole Proprietorship)", "Công ty hợp danh (Partnership)", "Công ty cổ phần (Corporation)"],
          rows: [
            [
              "Trách nhiệm pháp lý",
              "Vô hạn (Unlimited)",
              "Vô hạn (TV hợp danh); Hữu hạn (TV góp vốn)",
              "Hữu hạn (Limited) trong phạm vi vốn góp"
            ],
            [
              "Thời hạn & Chuyển nhượng",
              "Gắn với chủ sở hữu; khó chuyển nhượng",
              "Chấm dứt khi thành viên hợp danh rút lui",
              "Đời sống vĩnh viễn; cổ phiếu tự do chuyển nhượng"
            ],
            [
              "Thuế",
              "Chỉ chịu thuế TNCN (1 lần)",
              "Chỉ chịu thuế TNCN (1 lần)",
              "Đánh thuế hai lần (Double taxation): thuế TNDN + thuế cổ tức"
            ],
            [
              "Huy động vốn",
              "Rất hạn chế (tài sản cá nhân)",
              "Hạn chế",
              "Dễ dàng nhất qua thị trường vốn"
            ]
          ]
        }
      },
      {
        heading: "1.3 Mục tiêu Quản trị Tài chính & Vấn đề Đại diện",
        intuition:
          "Lợi nhuận kế toán có thể bị bóp méo và bỏ qua yếu tố thời gian lẫn rủi ro. Vì vậy, thước đo đúng nhất cho sự giàu có của chủ sở hữu là giá trị thị trường hiện tại của cổ phiếu.",
        bullets: [
          String.raw`**Mục tiêu tối thượng**: **Tối đa hóa giá trị hiện tại của mỗi cổ phần đang lưu hành** (*Maximize the current value per share of existing stock*) — tương đương tối đa hóa giá trị thị trường vốn chủ sở hữu hiện hữu.`,
          String.raw`**Tại sao không chọn "Tối đa hóa lợi nhuận"?** Lợi nhuận kế toán bỏ qua **thời điểm** nhận tiền, sự khác biệt giữa **lợi nhuận và dòng tiền thực** ($\text{Lợi nhuận} \neq \text{Tiền mặt}$), và **rủi ro** của dòng tiền.`,
          "**Vấn đề đại diện (Agency Problem)**: Xung đột lợi ích giữa **bên ủy quyền** (cổ đông — *principals*) và **bên nhận ủy quyền** (ban điều hành — *agents*) khi quyền sở hữu tách rời quyền kiểm soát.",
          "**Chi phí đại diện trực tiếp (Direct Agency Costs)**: Chi tiêu tư lợi của ban giám đốc (xe sang, chuyên cơ) cộng với chi phí giám sát, kiểm toán mà cổ đông phải gánh.",
          "**Chi phí đại diện gián tiếp (Indirect Agency Costs)**: Cơ hội bị bỏ lỡ khi nhà quản lý ngại rủi ro, từ chối các dự án có $\\text{NPV} > 0$ chỉ để giữ an toàn chiếc ghế của mình.",
          "**Cơ chế kiểm soát**: Thù lao gắn với cổ phiếu (quyền chọn cổ phiếu), Hội đồng quản trị giám sát, nguy cơ bị thâu tóm / cuộc chiến ủy quyền (*proxy fights*) và kiểm toán độc lập."
        ]
      },
      {
        heading: "1.4 Thị trường Sơ cấp vs. Thị trường Thứ cấp",
        intuition:
          "Thị trường sơ cấp là nơi doanh nghiệp bán chứng khoán mới để thu tiền về; thị trường thứ cấp là nơi nhà đầu tư mua đi bán lại chứng khoán cũ với nhau.",
        bullets: [
          "**Thị trường sơ cấp (Primary Market)**: Doanh nghiệp phát hành chứng khoán **mới** trực tiếp cho nhà đầu tư để huy động tiền mặt (IPO, phát hành thêm cổ phiếu, phát hành trái phiếu mới).",
          "**Thị trường thứ cấp (Secondary Market)**: Nhà đầu tư giao dịch chứng khoán **đã phát hành** với nhau (sàn HOSE, NYSE hoặc thị trường phi tập trung OTC/dealer). Doanh nghiệp nhận 0 USD trực tiếp, nhưng thị trường thứ cấp tạo ra **thanh khoản** và **khám phá giá liên tục**, giúp doanh nghiệp phát hành mới ở thị trường sơ cấp rẻ hơn."
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1.1: Phân biệt Thị trường Sơ cấp vs. Thứ cấp & Chi phí Đại diện",
        prompt:
          "Công ty ABC niêm yết trên sàn HOSE. (a) Nhà đầu tư Lan mua 1,000 cổ phiếu ABC từ nhà đầu tư Minh trên HOSE với giá 50,000 VND/cp. (b) Giám đốc ABC thuê công ty kiểm toán độc lập với phí 20,000 USD/năm, đồng thời từ chối một dự án mở rộng nhà máy có NPV = +500,000 USD vì sợ biến động ngắn hạn làm mình mất chức. Hãy phân loại các giao dịch và chi phí trên.",
        steps: [
          "Câu (a): Cổ phiếu ABC là chứng khoán đang lưu hành được chuyển nhượng giữa hai nhà đầu tư (Lan và Minh). Đây là giao dịch trên **thị trường thứ cấp (Secondary Market)** — công ty ABC thu về 0 USD.",
          "Câu (b) — Phí kiểm toán 20,000 USD: Đây là chi phí để cổ đông giám sát hành vi của ban điều hành, thuộc **chi phí đại diện trực tiếp (Direct Agency Cost)**.",
          "Câu (b) — Từ chối dự án NPV = +500,000 USD: Giá trị cơ hội bị đánh mất do ban điều hành quá ngại rủi ro thuộc **chi phí đại diện gián tiếp (Indirect Agency Cost)**."
        ],
        answer:
          "(a) Thị trường thứ cấp (ABC nhận 0 USD); (b) Phí kiểm toán là chi phí đại diện trực tiếp, còn bỏ lỡ dự án NPV dương là chi phí đại diện gián tiếp."
      }
    ],
    examTraps: [
      "Bẫy mục tiêu doanh nghiệp: Đáp án 'Tối đa hóa lợi nhuận sau thuế / EPS / thị phần' là SAI; chỉ có 'Tối đa hóa giá trị hiện tại cổ phần đang lưu hành' mới phản ánh đủ dòng tiền, thời điểm và rủi ro.",
      "Bẫy chi phí đại diện: Phí kiểm toán hay chi tiêu xa hoa cho sếp là chi phí đại diện TRỰC TIẾP; bỏ lỡ dự án tốt có NPV > 0 là chi phí đại diện GIÁN TIẾP.",
      "Bẫy thị trường: Giao dịch khớp lệnh giữa các nhà đầu tư trên HOSE là thị trường THỨ CẤP — doanh nghiệp phát hành không nhận được đồng tiền mặt nào."
    ],
    keyFormulas: [
      {
        name: "Phương trình Bảng cân đối kế toán",
        latex: String.raw`\text{Tổng Tài sản} = \text{Nợ phải trả} + \text{Vốn chủ sở hữu}`,
        tip: "Vế trái quyết định Hoạch định ngân sách vốn; Vế phải quyết định Cấu trúc vốn."
      }
    ]
  },
  {
    id: "ross-ch2",
    order: 2,
    block: "Khối 1: Nền tảng & Định giá",
    book: "Ross",
    chapterLabel: "Ross — Chương 2",
    title: "Báo cáo Tài chính và Dòng tiền",
    englishTitle: "Financial Statements and Cash Flow",
    readMinutes: 16,
    summary:
      "Chương 2 chuyển hóa số liệu kế toán sang góc nhìn dòng tiền tài chính: phân biệt giá trị sổ sách và giá trị thị trường, thuế suất trung bình vs. thuế suất biên, lá chắn thuế khấu hao, tính vốn luân chuyển ròng (NWC) và chứng minh Đồng nhất thức Dòng tiền CF(A) = CF(B) + CF(S).",
    sections: [
      {
        heading: "2.1 Bảng cân đối kế toán & Báo cáo Kết quả Hoạt động Kinh doanh",
        intuition:
          "Bảng cân đối kế toán giống như bức ảnh chụp nhanh tại một thời điểm, còn Báo cáo KQHDKD giống như đoạn phim quay lại doanh thu và chi phí trong cả một kỳ. Tài chính luôn ưu tiên tiền mặt thực và giá thị trường hiện tại.",
        bullets: [
          "**Tính thanh khoản (Liquidity)**: Tốc độ và mức độ dễ dàng chuyển đổi tài sản thành tiền mặt mà không bị mất giá đáng kể. Tài sản trên bảng cân đối kế toán được xếp theo thứ tự thanh khoản giảm dần.",
          "**Giá trị sổ sách vs. Giá trị thị trường (Book vs. Market Value)**: Giá trị sổ sách ghi nhận theo giá gốc kế toán; giá trị thị trường là số tiền thực tế thu được nếu bán tài sản hôm nay. **Mọi quyết định tài chính đều dựa trên giá trị thị trường.**",
          "**Khoản mục phi tiền mặt (Non-cash items)**: **Khấu hao (Depreciation)** làm giảm lợi nhuận kế toán và giảm tiền thuế phải nộp, dù không có đồng tiền mặt nào thực sự chảy ra khỏi công ty."
        ]
      },
      {
        heading: "2.2 Thuế suất Trung bình, Thuế suất Biên & Lá chắn Thuế Khấu hao",
        intuition:
          "Trong biểu thuế lũy tiến, những phần thu nhập đầu tiên chịu thuế suất thấp hơn, còn đồng thu nhập tăng thêm cuối cùng chịu thuế suất cao nhất mà bạn chạm tới. Đồng thời, chi phí khấu hao giúp giảm lợi nhuận chịu thuế nên tạo ra khoản tiết kiệm thuế tiền mặt thật sự.",
        formulas: [
          {
            label: "Thuế suất trung bình (Average Tax Rate — ATR)",
            latex: String.raw`\text{ATR} = \frac{\text{Tổng tiền thuế phải nộp}}{\text{Tổng thu nhập chịu thuế}}`,
            note: "Phản ánh tỷ lệ % thuế bình quân trên toàn bộ thu nhập chịu thuế.",
            variables: [
              { symbol: String.raw`\text{ATR}`, meaning: "Thuế suất trung bình (Average Tax Rate), tính bằng tỷ lệ %" },
              { symbol: String.raw`\text{Tổng tiền thuế phải nộp}`, meaning: "Tổng số tiền thuế tính cộng dồn qua tất cả các bậc thuế lũy tiến" },
              { symbol: String.raw`\text{Tổng thu nhập chịu thuế}`, meaning: "Tổng thu nhập trước thuế (EBT) thuộc diện phải tính thuế" }
            ],
            meaning:
              "ATR cho biết tính trung bình trên mỗi USD thu nhập chịu thuế thì doanh nghiệp phải đóng bao nhiêu phần trăm tiền thuế. Vì biểu thuế lũy tiến đánh thuế thấp ở các bậc đầu và cao dần ở các bậc sau, ATR luôn nhỏ hơn hoặc bằng thuế suất của bậc cao nhất mà doanh nghiệp chạm tới.",
            whenToUse:
              "Dùng khi cần báo cáo tỷ lệ thuế bình quân trên toàn kỳ kế toán; tuyệt đối KHÔNG dùng ATR để đánh giá một dự án mới hay quyết định vay nợ."
          },
          {
            label: "Thuế suất biên (Marginal Tax Rate — MTR)",
            latex: String.raw`\text{MTR} = \frac{\Delta\text{Tiền thuế phải nộp}}{\Delta\text{Thu nhập chịu thuế}}`,
            note: "Luôn dùng Thuế suất biên (MTR) để thẩm định dự án mới hoặc tính lá chắn thuế.",
            variables: [
              { symbol: String.raw`\text{MTR}`, meaning: "Thuế suất biên — thuế suất áp dụng cho 1 USD thu nhập tăng thêm kế tiếp" },
              { symbol: String.raw`\Delta\text{Tiền thuế phải nộp}`, meaning: "Phần tiền thuế tăng thêm khi thu nhập chịu thuế tăng thêm 1 USD" },
              { symbol: String.raw`\Delta\text{Thu nhập chịu thuế}`, meaning: "Phần thu nhập chịu thuế tăng thêm (thường xét ở cận biên +1 USD)" }
            ],
            meaning:
              "Mọi quyết định tài chính mới (nhận thêm một dự án hay khấu trừ thêm lãi vay) đều làm thay đổi thu nhập ở phần ngọn, tức là phần nằm trong bậc thuế cao nhất hiện tại của doanh nghiệp. Do đó, chính thuế suất tại bậc biên này mới quyết định số tiền thuế thực tế phát sinh thêm hay tiết kiệm được.",
            whenToUse:
              "Luôn dùng MTR khi đề hỏi 'thuế suất để ra quyết định đầu tư/tài trợ', tính lá chắn thuế lãi vay hoặc chi phí sử dụng nợ sau thuế."
          },
          {
            label: "Thuế nộp thêm theo biểu thuế lũy tiến (Incremental Progressive Tax)",
            latex: String.raw`\Delta\text{Thuế} = \sum_{k} \Delta\text{TNCT}_k \times t_k`,
            note: "Tính thuế phải nộp thêm khi thu nhập tăng từ mức cũ lên mức mới vượt qua nhiều bậc thuế.",
            variables: [
              { symbol: String.raw`\Delta\text{Thuế}`, meaning: "Số tiền thuế thu nhập doanh nghiệp tăng thêm phải nộp" },
              { symbol: String.raw`\Delta\text{TNCT}_k`, meaning: "Phần thu nhập chịu thuế tăng thêm rơi vào đúng khung bậc thuế thứ k" },
              { symbol: String.raw`t_k`, meaning: "Thuế suất lũy tiến tương ứng của bậc thuế thứ k" }
            ],
            meaning:
              "Khi thu nhập chịu thuế nhảy vọt đủ lớn để vượt qua ranh giới của một hoặc nhiều bậc thuế, ta không thể lấy toàn bộ phần tăng thêm nhân với một thuế suất duy nhất. Thay vào đó, phần thu nhập mới phải được cắt lớp theo từng khung bậc còn dư để nhân đúng thuế suất từng bậc rồi cộng lại.",
            whenToUse:
              "Hay gặp trong các câu UEH yêu cầu tính số thuế nộp thêm khi doanh nghiệp có thêm thu nhập từ dự án mới làm nhảy từ bậc thuế thấp lên bậc cao hơn."
          },
          {
            label: "Lá chắn thuế từ Khấu hao (Depreciation Tax Shield)",
            latex: String.raw`\text{Lá chắn thuế khấu hao} = \text{Khấu hao} \times T`,
            note: "Khoản tiền thuế tiết kiệm được nhờ chi phí khấu hao hợp lệ được trừ trước khi tính thuế.",
            variables: [
              { symbol: String.raw`\text{Khấu hao}`, meaning: "Chi phí khấu hao tài sản cố định trong kỳ (chi phí phi tiền mặt)" },
              { symbol: String.raw`T`, meaning: "Thuế suất thuế thu nhập doanh nghiệp biên (Marginal Tax Rate)" }
            ],
            meaning:
              "Mặc dù khấu hao không làm tiền mặt chảy ra khỏi doanh nghiệp, nó vẫn được kế toán trừ khỏi EBIT để tính thu nhập chịu thuế EBT. Nhờ vậy, tiền thuế phải nộp cho Nhà nước giảm đi đúng bằng Khấu hao × T — đây chính là dòng tiền tiết kiệm thuế thực tế làm tăng OCF.",
            whenToUse:
              "Dùng khi phân tích dòng tiền dự án (phương pháp Top-Down / Tax Shield: OCF = (Doanh thu − Chi phí)(1−T) + Khấu hao × T) hoặc câu hỏi hỏi giá trị dòng tiền tiết kiệm từ khấu hao."
          }
        ]
      },
      {
        heading: "2.3 Vốn luân chuyển ròng & Đồng nhất thức Dòng tiền",
        intuition:
          "Tiền mặt mới là vua, không phải lợi nhuận kế toán. Mọi đồng dòng tiền tự do do tài sản doanh nghiệp tạo ra bắt buộc phải chảy về hai nhóm cung cấp vốn: chủ nợ (trái chủ) hoặc chủ sở hữu (cổ đông).",
        formulas: [
          {
            label: "Vốn luân chuyển ròng (NWC) & Thay đổi NWC",
            latex: String.raw`\text{NWC} = \text{Tài sản ngắn hạn} - \text{Nợ ngắn hạn}, \qquad \Delta\text{NWC} = \text{NWC}_{\text{cuối kỳ}} - \text{NWC}_{\text{đầu kỳ}}`,
            note: "Khi NWC tăng (ΔNWC > 0), doanh nghiệp phải bỏ thêm tiền mặt tài trợ cho hoạt động ngắn hạn.",
            variables: [
              { symbol: String.raw`\text{NWC}`, meaning: "Vốn luân chuyển ròng (Net Working Capital) tại một thời điểm" },
              { symbol: String.raw`\text{Tài sản ngắn hạn}`, meaning: "Tiền mặt, khoản phải thu, hàng tồn kho và TSNH khác trên Bảng CĐKT" },
              { symbol: String.raw`\text{Nợ ngắn hạn}`, meaning: "Phải trả người bán, vay ngắn hạn và các khoản nợ phải trả trong vòng 1 năm" },
              { symbol: String.raw`\Delta\text{NWC}`, meaning: "Mức thay đổi NWC từ đầu kỳ sang cuối kỳ (dòng tiền chi thêm nếu dương)" }
            ],
            meaning:
              "NWC đo lường lượng vốn ngắn hạn thuần bị chôn vào chu kỳ kinh doanh hàng ngày (tồn kho + phải thu − phải trả nhà cung cấp). Nếu NWC cuối kỳ cao hơn đầu kỳ, nghĩa là doanh nghiệp đã rót thêm tiền mặt vào hàng tồn kho hoặc cho khách hàng nợ nhiều hơn, nên phải trừ ΔNWC khi tính dòng tiền tự do.",
            whenToUse:
              "Luôn tính bước đầu khi có bảng cân đối kế toán 2 thời điểm; chú ý dấu: ΔNWC > 0 làm GIẢM CF(A), còn ΔNWC < 0 (giải phóng vốn lưu động) làm TĂNG CF(A)."
          },
          {
            label: "Dòng tiền từ Hoạt động kinh doanh (OCF)",
            latex: String.raw`\text{OCF} = \text{EBIT} + \text{Khấu hao} - \text{Thuế}`,
            note: "Cộng lại khấu hao (chi phí phi tiền mặt) và chưa trừ chi phí lãi vay (vì lãi vay thuộc dòng tiền tài trợ CF(B)).",
            variables: [
              { symbol: String.raw`\text{OCF}`, meaning: "Dòng tiền hoạt động kinh doanh (Operating Cash Flow)" },
              { symbol: String.raw`\text{EBIT}`, meaning: "Lợi nhuận trước lãi vay và thuế (Earnings Before Interest and Taxes)" },
              { symbol: String.raw`\text{Khấu hao}`, meaning: "Chi phí khấu hao trong kỳ (phi tiền mặt nên được cộng ngược lại)" },
              { symbol: String.raw`\text{Thuế}`, meaning: "Tiền thuế TNDN thực tế phát sinh trên Báo cáo KQHDKD" }
            ],
            meaning:
              "OCF đo lường lượng tiền mặt thuần sinh ra từ hoạt động sản xuất kinh doanh cốt lõi, độc lập với cách doanh nghiệp vay nợ hay phát hành cổ phiếu. Do đó ta xuất phát từ EBIT (chưa trừ lãi vay), cộng lại Khấu hao (vì không chi tiền thật) rồi trừ đi tiền Thuế thực nộp.",
            whenToUse:
              "Công thức chuẩn mực của giáo trình Ross khi lập dòng tiền từ BCTC (khác với định nghĩa kế toán CFO bắt đầu từ Lợi nhuận ròng, vì Ross tách riêng lãi vay sang CF(B))."
          },
          {
            label: "Chi tiêu Vốn ròng (Net Capital Spending — NCS)",
            latex: String.raw`\text{NCS} = \text{TSCĐ ròng}_{\text{cuối kỳ}} - \text{TSCĐ ròng}_{\text{đầu kỳ}} + \text{Khấu hao}`,
            note: "Phản ánh tiền ròng đã chi để mua mới tài sản cố định trừ đi phần thanh lý.",
            variables: [
              { symbol: String.raw`\text{NCS}`, meaning: "Chi tiêu vốn ròng (Net Capital Spending)" },
              { symbol: String.raw`\text{TSCĐ ròng}_{\text{cuối kỳ}}, \text{TSCĐ ròng}_{\text{đầu kỳ}}`, meaning: "Giá trị còn lại của tài sản cố định ròng (Net Fixed Assets) cuối và đầu kỳ" },
              { symbol: String.raw`\text{Khấu hao}`, meaning: "Khấu hao trích trong kỳ (làm giảm TSCĐ ròng về mặt sổ sách)" }
            ],
            meaning:
              "Trong kỳ, TSCĐ ròng giảm đi một lượng bằng Khấu hao nếu công ty không mua sắm gì mới. Vì vậy, để biết thực chất doanh nghiệp đã chi ròng bao nhiêu tiền mua thêm (hoặc bán bớt) máy móc nhà xưởng, ta lấy chênh lệch TSCĐ ròng cuối trừ đầu rồi cộng ngược lại phần khấu hao đã bị trừ sổ sách.",
            whenToUse:
              "Áp dụng mọi bài toán Bảng CĐKT có Net Fixed Assets 2 năm và Khấu hao trong kỳ; bẫy phổ biến nhất là quên cộng lại Khấu hao."
          },
          {
            label: "Đồng nhất thức Dòng tiền (Cash Flow Identity)",
            latex: String.raw`\text{CF(A)} = \text{OCF} - \text{NCS} - \Delta\text{NWC} = \text{CF(B)} + \text{CF(S)}`,
            note: "Dòng tiền từ tài sản CF(A) luôn bằng Dòng tiền trả cho chủ nợ CF(B) cộng Dòng tiền trả cho cổ đông CF(S).",
            variables: [
              { symbol: String.raw`\text{CF(A)}`, meaning: "Dòng tiền từ Tài sản (Cash Flow from Assets / Free Cash Flow của DN)" },
              { symbol: String.raw`\text{CF(B)}`, meaning: "Dòng tiền thuần trả cho Chủ nợ / Trái chủ (Cash Flow to Creditors)" },
              { symbol: String.raw`\text{CF(S)}`, meaning: "Dòng tiền thuần trả cho Cổ đông (Cash Flow to Stockholders)" }
            ],
            meaning:
              "Đồng nhất thức này là phiên bản dòng tiền của phương trình kế toán Tài sản = Nợ + VCSH: toàn bộ tiền mặt còn dư sau khi tài sản tạo ra OCF và tái đầu tư vào TSCĐ (NCS) lẫn vốn lưu động (ΔNWC) không thể tự biến mất, mà bắt buộc phải phân phối về cho chủ nợ hoặc cổ đông.",
            whenToUse:
              "Dùng để kiểm tra chéo bài tự luận BCTC (hai vế CF(A) và CF(B)+CF(S) phải khớp tuyệt đối) hoặc tìm nhanh một thành phần bị khuyết khi biết các số liệu còn lại."
          },
          {
            label: "Dòng tiền trả Chủ nợ (CF(B))",
            latex: String.raw`\text{CF(B)} = \text{Lãi vay đã trả} - (\text{Nợ dài hạn}_{\text{cuối}} - \text{Nợ dài hạn}_{\text{đầu}})`,
            note: "Nếu vay ròng thêm nhiều hơn tiền lãi trả ra, CF(B) sẽ âm (chủ nợ bơm thêm tiền vào doanh nghiệp).",
            variables: [
              { symbol: String.raw`\text{Lãi vay đã trả}`, meaning: "Chi phí lãi vay trả cho chủ nợ trong kỳ" },
              { symbol: String.raw`\text{Nợ dài hạn}_{\text{cuối}} - \text{Nợ dài hạn}_{\text{đầu}}`, meaning: "Vay nợ dài hạn mới ròng (Net New Borrowing)" }
            ],
            meaning:
              "Xét từ góc nhìn dòng tiền giữa công ty và trái chủ, công ty chi tiền ra để trả Lãi vay (dòng dương chảy tới chủ nợ), nhưng lại nhận tiền vào nếu phát hành thêm Nợ dài hạn mới. Chênh lệch hai luồng tiền này cho ra dòng tiền thuần chảy về phía chủ nợ.",
            whenToUse:
              "Dùng khi tính vế phải của Đồng nhất thức dòng tiền; chỉ đưa Nợ dài hạn vào Net New Borrowing (nợ ngắn hạn đã nằm trong ΔNWC)."
          },
          {
            label: "Dòng tiền trả Cổ đông (CF(S))",
            latex: String.raw`\text{CF(S)} = \text{Cổ tức đã trả} - (\text{Vốn góp CP}_{\text{cuối}} - \text{Vốn góp CP}_{\text{đầu}})`,
            note: "Lưu ý cực quan trọng: Huy động vốn cổ phần mới ròng KHÔNG bao gồm Lợi nhuận giữ lại (Retained Earnings).",
            variables: [
              { symbol: String.raw`\text{Cổ tức đã trả}`, meaning: "Tổng cổ tức tiền mặt chi trả cho cổ đông trong kỳ" },
              { symbol: String.raw`\text{Vốn góp CP}_{\text{cuối}} - \text{Vốn góp CP}_{\text{đầu}}`, meaning: "Vốn cổ phần huy động mới ròng (Cổ phiếu thường + Thặng dư vốn cổ phần)" }
            ],
            meaning:
              "Công ty trả tiền cho cổ đông thông qua cổ tức tiền mặt (hoặc mua lại cổ phiếu, khiến vốn góp CP giảm nên trừ một số âm thành cộng thêm tiền chảy về cổ đông), và thu tiền từ cổ đông khi phát hành cổ phần mới. Lợi nhuận giữ lại chỉ là bút toán chuyển lợi nhuận nội bộ, không phải tiền mặt mới cổ đông nộp vào.",
            whenToUse:
              "Dùng khi tính vế phải của Đồng nhất thức dòng tiền; nếu đề chỉ cho Tổng VCSH mà không tách Vốn góp CP với LN giữ lại, lấy ΔTổng VCSH − Bổ sung LN giữ lại."
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 2.1: Tính Thuế suất Trung bình & Thuế suất Biên",
        prompt:
          "Giả sử biểu thuế lũy tiến gồm: 15% cho 50,000 USD đầu tiên, 25% cho phần từ 50,001–75,000 USD, và 34% cho phần từ 75,001–100,000 USD. Doanh nghiệp có thu nhập chịu thuế là 80,000 USD.",
        steps: [
          String.raw`Tính tổng thuế theo từng bậc: $\text{Total Tax} = (50,000 \times 0.15) + (25,000 \times 0.25) + (5,000 \times 0.34) = 7,500 + 6,250 + 1,700 = 15,450\text{ USD}$.`,
          String.raw`Thuế suất trung bình: $\text{ATR} = \frac{15,450}{80,000} = 19.3125\%$.`,
          String.raw`Thuế suất biên: 1 USD thu nhập tăng thêm tiếp theo (từ 80,000 lên 80,001 USD) nằm ở bậc 75,001–100,000 USD nên chịu $\text{MTR} = 34\%$.`
        ],
        answer: "Tổng thuế = 15,450 USD; ATR = 19.3125%; MTR = 34%."
      },
      {
        title: "Ví dụ 2.2: Đồng nhất thức Dòng tiền CF(A) = CF(B) + CF(S)",
        prompt:
          "Số liệu (đơn vị: triệu USD): Doanh thu = 1,200; Giá vốn = 700; Khấu hao = 150; Lãi vay = 50; Thuế suất = 20%; Cổ tức = 80. Bảng CĐKT: Tài sản ngắn hạn tăng từ 400 lên 480; Nợ ngắn hạn tăng từ 220 lên 250; TSCĐ ròng tăng từ 900 lên 1,020; Nợ dài hạn tăng từ 450 lên 500; Cổ phiếu thường & Thặng dư vốn cổ phần giảm từ 300 xuống 260.",
        steps: [
          String.raw`Bước 1 (Báo cáo KQHDKD): $\text{EBIT} = 1,200 - 700 - 150 = 350$; $\text{EBT} = 350 - 50 = 300$; $\text{Thuế} = 300 \times 20\% = 60$; $\text{Lợi nhuận ròng} = 240$ (Bổ sung LN giữ lại $= 240 - 80 = 160$).`,
          String.raw`Bước 2 (Tính OCF, NCS, $\Delta\text{NWC}$): $\text{OCF} = 350 + 150 - 60 = 440$; $\text{NCS} = 1,020 - 900 + 150 = 270$; $\Delta\text{NWC} = (480 - 250) - (400 - 220) = 230 - 180 = 50$.`,
          String.raw`Suy ra $\text{CF(A)} = 440 - 270 - 50 = 120\text{ triệu USD}$.`,
          String.raw`Bước 3 (Tính CF(B) và CF(S)): $\text{CF(B)} = 50 - (500 - 450) = 0$; $\text{CF(S)} = 80 - (260 - 300) = 80 - (-40) = 120$ (công ty đã mua lại 40 triệu USD cổ phiếu).`,
          String.raw`Kiểm tra đồng nhất thức: $\text{CF(B)} + \text{CF(S)} = 0 + 120 = 120 = \text{CF(A)}$.`
        ],
        answer: "OCF = 440; NCS = 270; ΔNWC = 50; CF(A) = 120 triệu USD = CF(B) + CF(S) (0 + 120)."
      }
    ],
    examTraps: [
      "Bẫy khấu hao: Đừng bao giờ quên CỘNG LẠI Khấu hao trong cả OCF và NCS. Nếu TSCĐ ròng tăng 120 triệu USD và khấu hao 150 triệu USD, chi tiêu vốn ròng thực tế là 270 triệu USD!",
      "Bẫy vốn cổ phần mới ròng: Tuyệt đối KHÔNG tính Lợi nhuận giữ lại vào 'Vốn cổ phần huy động mới ròng' — chỉ dùng Cổ phiếu thường + Thặng dư vốn (hoặc lấy ΔTổng VCSH − Bổ sung LN giữ lại).",
      "Bẫy thuế suất: Khi dự án làm thu nhập tăng nhảy bậc, phải cắt lớp từng bậc thuế chứ không nhân toàn bộ phần tăng thêm với một thuế suất mới; và lá chắn thuế khấu hao luôn tính bằng Khấu hao × MTR.",
      "CF(A) có thể âm: Hoàn toàn bình thường với doanh nghiệp tăng trưởng nóng đang chi đầu tư lớn và gọi vốn từ bên ngoài (CF(B) + CF(S) < 0)."
    ],
    keyFormulas: [
      {
        name: "Lá chắn thuế từ Khấu hao",
        latex: String.raw`\text{Lá chắn thuế khấu hao} = \text{Khấu hao} \times T`,
        tip: "Khấu hao là chi phí phi tiền mặt nhưng giúp tiết kiệm tiền thuế thật."
      },
      {
        name: "Dòng tiền từ Hoạt động (OCF)",
        latex: String.raw`\text{OCF} = \text{EBIT} + \text{Khấu hao} - \text{Thuế}`,
        tip: "Công thức chuẩn của Ross; không trừ lãi vay."
      },
      {
        name: "Chi tiêu Vốn ròng (NCS)",
        latex: String.raw`\text{NCS} = \text{TSCĐ ròng}_{\text{cuối kỳ}} - \text{TSCĐ ròng}_{\text{đầu kỳ}} + \text{Khấu hao}`,
        tip: "Luôn cộng lại khấu hao trong kỳ."
      },
      {
        name: "Đồng nhất thức Dòng tiền",
        latex: String.raw`\text{CF(A)} = \text{OCF} - \text{NCS} - \Delta\text{NWC} = \text{CF(B)} + \text{CF(S)}`,
        tip: "Công cụ kiểm tra chéo cực hiệu quả trong bài tập tự luận."
      }
    ]
  },
  {
    id: "ross-ch3",
    order: 3,
    block: "Khối 1: Nền tảng & Định giá",
    book: "Ross",
    chapterLabel: "Ross — Chương 3",
    title: "Phân tích Báo cáo Tài chính và Mô hình Tài chính",
    englishTitle: "Financial Statements Analysis and Financial Models",
    readMinutes: 16,
    summary:
      "Chương 3 cung cấp bộ công cụ chẩn đoán sức khỏe tài chính qua báo cáo quy mô chung, 5 nhóm chỉ số tài chính, đẳng thức DuPont phân rã ROE, và mô hình lập kế hoạch tài chính dài hạn: Nhu cầu tài trợ bên ngoài (EFN), Tăng trưởng nội tại (IGR) và Tăng trưởng bền vững (SGR).",
    sections: [
      {
        heading: "3.1 Báo cáo Quy mô chung & 5 Nhóm Chỉ số Tài chính",
        intuition:
          "Để so sánh công ty lớn với công ty nhỏ một cách công bằng, ta chuẩn hóa Bảng cân đối kế toán theo % Tổng Tài sản và Báo cáo KQHDKD theo % Doanh thu, sau đó soi 5 khía cạnh sức khỏe của doanh nghiệp.",
        table: {
          headers: ["Nhóm chỉ số", "Chỉ số tiêu biểu", "Công thức", "Ý nghĩa đo lường"],
          rows: [
            [
              "1. Thanh khoản (Liquidity)",
              "Hiện hành / Nhanh / Tiền",
              String.raw`$\frac{\text{TSNH}}{\text{NNH}}$ / $\frac{\text{TSNH}-\text{HTK}}{\text{NNH}}$ / $\frac{\text{Tiền}}{\text{NNH}}$`,
              "Khả năng trả nợ ngắn hạn"
            ],
            [
              "2. Đòn bẩy (Leverage)",
              "D/E / TIE / Cash Coverage",
              String.raw`$\frac{\text{TD}}{\text{TE}}$ / $\frac{\text{EBIT}}{\text{Lãi vay}}$ / $\frac{\text{EBIT}+\text{KH}}{\text{Lãi vay}}$`,
              "Gánh nặng nợ dài hạn & khả năng trả lãi"
            ],
            [
              "3. Hiệu quả (Turnover)",
              "Vòng quay HTK / Số ngày HTK / TAT",
              String.raw`$\frac{\text{COGS}}{\text{HTK}}$ / $\frac{365}{\text{VQ HTK}}$ / $\frac{\text{Doanh thu}}{\text{Tổng TS}}$`,
              "Hiệu suất biến tài sản thành doanh thu"
            ],
            [
              "4. Sinh lời (Profitability)",
              "Biên LN (PM) / ROA / ROE",
              String.raw`$\frac{\text{NI}}{\text{Doanh thu}}$ / $\frac{\text{NI}}{\text{Tổng TS}}$ / $\frac{\text{NI}}{\text{VCSH}}$`,
              "Lợi nhuận trên mỗi đồng doanh thu, tài sản, vốn"
            ],
            [
              "5. Giá trị thị trường",
              "P/E / M-to-B / EV",
              String.raw`$\frac{\text{Giá}}{\text{EPS}}$ / $\frac{\text{MV VCSH}}{\text{BV VCSH}}$ / $\text{MV VCSH}+\text{MV Nợ}-\text{Tiền}$`,
              "Kỳ vọng thị trường & giá trị thâu tóm"
            ]
          ]
        },
        formulas: [
          {
            label: "Hệ số nhân Vốn chủ sở hữu (Equity Multiplier — EM)",
            latex: String.raw`\text{EM} = \frac{\text{Tổng Tài sản}}{\text{Tổng VCSH}} = 1 + \frac{\text{Tổng Nợ}}{\text{Tổng VCSH}}`,
            note: "Mắt xích chuyển đổi từ đòn bẩy D/E sang tỷ suất sinh lợi ROE trong mô hình DuPont.",
            variables: [
              { symbol: String.raw`\text{EM}`, meaning: "Hệ số nhân Vốn chủ sở hữu (Equity Multiplier)" },
              { symbol: String.raw`\text{Tổng Tài sản}`, meaning: "Tổng giá trị tài sản của doanh nghiệp (Nợ + VCSH)" },
              { symbol: String.raw`\text{Tổng VCSH}`, meaning: "Tổng vốn chủ sở hữu (Total Equity)" },
              { symbol: String.raw`\text{Tổng Nợ} / \text{Tổng VCSH}`, meaning: "Tỷ lệ Nợ trên Vốn chủ sở hữu (D/E)" }
            ],
            meaning:
              "Vì Tổng Tài sản = Tổng Nợ + Tổng VCSH, chia cả hai vế cho Tổng VCSH ta lập tức thu được EM = 1 + D/E. EM cho biết với mỗi 1 USD vốn chủ sở hữu góp vào, doanh nghiệp đang điều khiển được bao nhiêu USD tổng tài sản nhờ sử dụng thêm đòn bẩy nợ.",
            whenToUse:
              "Dùng thường xuyên khi đề bài UEH chỉ cho tỷ lệ Nợ/Vốn chủ (D/E) hoặc Tỷ lệ Nợ/Tổng tài sản (D/A) và yêu cầu tính EM hoặc ROE theo DuPont (nhớ: EM = 1 / (1 − D/A))."
          }
        ],
        bullets: [
          String.raw`**Số ngày thu tiền bình quân (Days' Sales in Receivables)**: $\frac{365}{\text{Doanh thu} / \text{Khoản phải thu}}$.`
        ]
      },
      {
        heading: "3.2 Đẳng thức DuPont (The DuPont Identity)",
        intuition:
          "ROE cho biết cổ đông kiếm được bao nhiêu trên vốn góp, nhưng chưa nói lý do. DuPont tách ROE thành 3 đòn bẩy quản trị: bán hàng có lời không (PM), xoay vòng tài sản nhanh không (TAT), và vay nợ nhiều không (EM).",
        formulas: [
          {
            label: "Đẳng thức DuPont 3 nhân tố",
            latex: String.raw`\text{ROE} = \underbrace{\frac{\text{Lợi nhuận ròng}}{\text{Doanh thu}}}_{\text{Biên LN (PM)}} \times \underbrace{\frac{\text{Doanh thu}}{\text{Tổng Tài sản}}}_{\text{Vòng quay Tổng TS (TAT)}} \times \underbrace{\frac{\text{Tổng Tài sản}}{\text{Tổng VCSH}}}_{\text{Hệ số nhân VCSH (EM)}} = \text{ROA} \times \text{EM}`,
            note: "Kiểm soát chi phí (tăng PM), tối ưu vận hành (tăng TAT) hoặc dùng đòn bẩy tài chính (tăng EM) đều đẩy ROE lên.",
            variables: [
              { symbol: String.raw`\text{ROE}`, meaning: "Tỷ suất sinh lời trên Vốn chủ sở hữu (Return on Equity)" },
              { symbol: String.raw`\text{PM}`, meaning: "Biên lợi nhuận ròng (Profit Margin = Lợi nhuận ròng / Doanh thu)" },
              { symbol: String.raw`\text{TAT}`, meaning: "Vòng quay Tổng tài sản (Total Asset Turnover = Doanh thu / Tổng Tài sản)" },
              { symbol: String.raw`\text{EM}`, meaning: "Hệ số nhân Vốn chủ sở hữu (Equity Multiplier = Tổng Tài sản / Tổng VCSH)" },
              { symbol: String.raw`\text{ROA}`, meaning: "Tỷ suất sinh lời trên Tổng tài sản (PM × TAT = Lợi nhuận ròng / Tổng Tài sản)" }
            ],
            meaning:
              "Khi nhân ba phân số lại với nhau, Doanh thu và Tổng Tài sản tự triệt tiêu để trả về Lợi nhuận ròng / Tổng VCSH. Giá trị thực tiễn của DuPont nằm ở việc chẩn đoán nguyên nhân: hai công ty cùng có ROE = 16% nhưng một công ty có thể đến từ biên lợi nhuận cao (PM), còn công ty kia lại đến từ vay nợ rủi ro cao (EM).",
            whenToUse:
              "Áp dụng cho mọi bài tập phân tích hiệu quả doanh nghiệp, bài toán cho 3 trong 4 đại lượng (ROE, PM, TAT, D/E) để tìm đại lượng còn thiếu."
          }
        ]
      },
      {
        heading: "3.3 Tỷ lệ phần trăm Doanh thu, EFN, IGR và SGR",
        intuition:
          "Khi doanh thu tăng, doanh nghiệp phải mua thêm máy móc, hàng tồn kho (tài sản cần tăng). Một phần vốn được bù tự động nhờ nợ phải trả nhà cung cấp và lợi nhuận giữ lại; phần thiếu hụt còn lại chính là Nhu cầu tài trợ bên ngoài (EFN).",
        formulas: [
          {
            label: "Nhu cầu Tài trợ Bên ngoài (EFN)",
            latex: String.raw`\text{EFN} = \left(\frac{A^*}{S_0}\right)\Delta S - \left(\frac{L^*}{S_0}\right)\Delta S - \text{PM} \cdot S_1 \cdot b`,
            note: "A* là tài sản biến đổi theo doanh thu (toàn bộ Tài sản nếu chạy 100% công suất), L* là nợ tự phát (thường là Phải trả người bán), S1 = S0(1+g), và b = 1 − Tỷ lệ chi trả cổ tức.",
            variables: [
              { symbol: String.raw`A^*`, meaning: "Tổng tài sản biến đổi tỷ lệ thuận theo doanh thu (bằng Tổng TS nếu hoạt động 100% công suất)" },
              { symbol: String.raw`L^*`, meaning: "Nợ ngắn hạn tự phát biến đổi theo doanh thu (chủ yếu là Phải trả người bán)" },
              { symbol: String.raw`S_0, S_1`, meaning: String.raw`Doanh thu kỳ gốc ($S_0$) và doanh thu dự phóng kỳ tới ($S_1 = S_0(1+g)$)` },
              { symbol: String.raw`\Delta S`, meaning: String.raw`Mức tăng doanh thu tuyệt đối ($S_1 - S_0 = g \times S_0$)` },
              { symbol: String.raw`\text{PM}, b`, meaning: "Biên lợi nhuận ròng (PM) và Tỷ lệ lợi nhuận giữ lại (b = 1 − tỷ lệ chia cổ tức)" }
            ],
            meaning:
              "Số hạng thứ nhất đo lượng tài sản phải đầu tư thêm để gánh mức tăng doanh thu ΔS; số hạng thứ hai trừ đi phần vốn miễn phí từ nhà cung cấp tăng tự phát; số hạng thứ ba trừ tiếp phần lợi nhuận giữ lại tự tích lũy ở kỳ tới. Nếu EFN > 0, công ty cần đi vay mới hoặc phát hành cổ phiếu; nếu EFN < 0, công ty thừa tiền mặt.",
            whenToUse:
              "Dùng khi lập kế hoạch tài chính theo phương pháp tỷ lệ % doanh thu. Lưu ý bẫy UEH: nếu công ty chưa chạy hết công suất (ví dụ 80% công suất), TSCĐ có thể KHÔNG cần tăng cho tới khi vượt công suất tối đa!"
          },
          {
            label: "Tốc độ Tăng trưởng Nội tại (Internal Growth Rate — IGR)",
            latex: String.raw`\text{IGR} = \frac{\text{ROA} \times b}{1 - \text{ROA} \times b}`,
            note: "Mức tăng trưởng doanh thu tối đa khi KHÔNG vay thêm nợ mới và KHÔNG phát hành cổ phần mới.",
            variables: [
              { symbol: String.raw`\text{IGR}`, meaning: "Tốc độ tăng trưởng nội tại tối đa (Internal Growth Rate)" },
              { symbol: String.raw`\text{ROA}`, meaning: "Tỷ suất sinh lời trên Tổng tài sản (Lợi nhuận ròng / Tổng Tài sản cuối kỳ)" },
              { symbol: String.raw`b`, meaning: "Tỷ lệ lợi nhuận giữ lại (Plowback / Retention Ratio = 1 − Cổ tức / Lợi nhuận ròng)" }
            ],
            meaning:
              "Công thức này xuất phát trực tiếp từ việc giải phương trình EFN = 0 khi giả định toàn bộ Tài sản tăng theo doanh thu và công ty không huy động bất kỳ nguồn nợ hay vốn cổ phần bên ngoài nào. Mẫu số (1 − ROA × b) xuất hiện do ROA trong công thức được tính trên Tổng tài sản cuối kỳ.",
            whenToUse:
              "Dùng khi đề hỏi 'tốc độ tăng trưởng tối đa mà KHÔNG cần huy động vốn từ bên ngoài' (không vay thêm nợ, không phát hành cổ phiếu)."
          },
          {
            label: "Tốc độ Tăng trưởng Bền vững (Sustainable Growth Rate — SGR)",
            latex: String.raw`\text{SGR} = \frac{\text{ROE} \times b}{1 - \text{ROE} \times b}`,
            note: "Mức tăng trưởng tối đa khi KHÔNG phát hành cổ phần mới, nhưng vay thêm nợ vừa đủ để giữ nguyên tỷ lệ D/E.",
            variables: [
              { symbol: String.raw`\text{SGR}`, meaning: "Tốc độ tăng trưởng bền vững tối đa (Sustainable Growth Rate)" },
              { symbol: String.raw`\text{ROE}`, meaning: "Tỷ suất sinh lời trên Vốn chủ sở hữu (Lợi nhuận ròng / Tổng VCSH cuối kỳ)" },
              { symbol: String.raw`b`, meaning: "Tỷ lệ lợi nhuận giữ lại (Retention Ratio)" }
            ],
            meaning:
              "Khi công ty giữ lại lợi nhuận, Vốn chủ sở hữu tăng lên theo tỷ lệ ROE × b (nếu tính trên VCSH đầu kỳ), cho phép công ty vay thêm nợ mới tương ứng để giữ đòn bẩy D/E không đổi mà không cần bán thêm cổ phiếu ra bên ngoài. Nhờ có thêm sức vay nợ song hành, SGR luôn cao hơn IGR khi doanh nghiệp sử dụng nợ.",
            whenToUse:
              "Dùng khi đề hỏi 'tăng trưởng tối đa mà KHÔNG phát hành vốn cổ phần mới bên ngoài, giữ nguyên cấu trúc vốn D/E'. Chú ý: nếu tăng tỷ lệ giữ lại b, cả IGR và SGR đều tăng."
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 3.1: Phân tích DuPont, EFN, IGR và SGR",
        prompt:
          "Cho doanh thu S0 = 2,000 USD; Lợi nhuận ròng = 160 USD; Tổng tài sản = 1,600 USD; Phải trả người bán = 200 USD; Nợ dài hạn = 400 USD; Vốn chủ sở hữu = 1,000 USD; Cổ tức = 64 USD. Doanh nghiệp đang hoạt động 100% công suất.",
        steps: [
          String.raw`Bước 1 (DuPont & Tỷ lệ giữ lại): $\text{PM} = \frac{160}{2,000} = 8\%$; $\text{TAT} = \frac{2,000}{1,600} = 1.25\times$; $\text{EM} = \frac{1,600}{1,000} = 1.60$.`,
          String.raw`Suy ra $\text{ROE} = 8\% \times 1.25 \times 1.60 = 16\%$ (khớp với $\frac{160}{1,000} = 16\%$), $\text{ROA} = \frac{160}{1,600} = 10\%$. Tỷ lệ chi trả $d = \frac{64}{160} = 40\% \implies b = 1 - 0.40 = 0.60$.`,
          String.raw`Bước 2 (Tính EFN khi doanh thu tăng 25%): $S_1 = 2,000 \times 1.25 = 2,500\text{ USD} \implies \Delta S = 500\text{ USD}$.`,
          String.raw`Tài sản cần tăng $= \left(\frac{1,600}{2,000}\right) \times 500 = 400\text{ USD}$; Phải trả người bán tăng tự phát $= \left(\frac{200}{2,000}\right) \times 500 = 50\text{ USD}$; LN giữ lại bổ sung $= 0.08 \times 2,500 \times 0.60 = 120\text{ USD}$. Vậy $\text{EFN} = 400 - 50 - 120 = 230\text{ USD}$.`,
          String.raw`Bước 3 (Tính IGR & SGR): $\text{IGR} = \frac{0.10 \times 0.60}{1 - 0.10 \times 0.60} = \frac{0.06}{0.94} = 6.38\%$; $\text{SGR} = \frac{0.16 \times 0.60}{1 - 0.16 \times 0.60} = \frac{0.096}{0.904} = 10.62\%$.`
        ],
        answer: "ROE = 16%; EFN (g = 25%) = 230 USD; IGR = 6.38%; SGR = 10.62%."
      }
    ],
    examTraps: [
      "Bẫy doanh thu dự phóng trong EFN: Lợi nhuận giữ lại dự kiến phải nhân với DOANH THU DỰ PHÓNG S1 (PM × S1 × b), KHÔNG nhân với S0!",
      "Bẫy nợ tự phát: Chỉ Phải trả người bán / chi phí phải trả mới tăng tự phát theo doanh thu; Vay ngắn hạn (Notes Payable) và Nợ dài hạn KHÔNG tự động tăng.",
      "So sánh IGR vs. SGR: Khi doanh nghiệp có vay nợ (ROE > ROA), luôn có SGR > IGR vì giữ nguyên D/E giúp mở thêm hạn mức vay nợ mới tương ứng với phần vốn CSH tăng thêm."
    ],
    keyFormulas: [
      {
        name: "Đẳng thức DuPont 3 nhân tố",
        latex: String.raw`\text{ROE} = \underbrace{\frac{\text{Lợi nhuận ròng}}{\text{Doanh thu}}}_{\text{Biên LN (PM)}} \times \underbrace{\frac{\text{Doanh thu}}{\text{Tổng Tài sản}}}_{\text{Vòng quay Tổng TS (TAT)}} \times \underbrace{\frac{\text{Tổng Tài sản}}{\text{Tổng VCSH}}}_{\text{Hệ số nhân VCSH (EM)}} = \text{ROA} \times \text{EM}`,
        tip: "3 đòn bẩy: Biên lợi nhuận × Vòng quay tài sản × Đòn bẩy tài chính."
      },
      {
        name: "Nhu cầu Tài trợ Bên ngoài (EFN)",
        latex: String.raw`\text{EFN} = \left(\frac{A^*}{S_0}\right)\Delta S - \left(\frac{L^*}{S_0}\right)\Delta S - \text{PM} \cdot S_1 \cdot b`,
        tip: "Nhớ dùng S1 (doanh thu kỳ tới) ở số hạng cuối."
      },
      {
        name: "Tốc độ Tăng trưởng Nội tại (IGR)",
        latex: String.raw`\text{IGR} = \frac{\text{ROA} \times b}{1 - \text{ROA} \times b}`,
        tip: "Không dùng bất kỳ nguồn vốn bên ngoài nào (cả nợ lẫn cổ phần)."
      },
      {
        name: "Tốc độ Tăng trưởng Bền vững (SGR)",
        latex: String.raw`\text{SGR} = \frac{\text{ROE} \times b}{1 - \text{ROE} \times b}`,
        tip: "Không phát hành cổ phần mới; giữ nguyên tỷ lệ D/E."
      }
    ]
  },
  {
    id: "ross-ch4",
    order: 4,
    block: "Khối 1: Nền tảng & Định giá",
    book: "Ross",
    chapterLabel: "Ross — Chương 4",
    title: "Định giá Dòng tiền Chiết khấu (DCF)",
    englishTitle: "Discounted Cash Flow Valuation",
    readMinutes: 18,
    summary:
      "Chương 4 trình bày nguyên lý cốt lõi nhất của tài chính: Giá trị thời gian của tiền (TVM), quy đổi lãi suất danh nghĩa (APR) sang lãi suất hiệu dụng (EAR), phương trình Fisher cho lãi suất thực, lãi suất thực của khoản vay trả lãi trước, các công thức đóng cho dòng tiền đều và dòng tiền vĩnh viễn, và bảng lịch trả nợ vay.",
    sections: [
      {
        heading: "4.1 Giá trị Thời gian của Tiền, Ghép lãi, Fisher & Vay Trả lãi trước",
        intuition:
          "Một USD hôm nay luôn đáng giá hơn một USD ngày mai vì bạn có thể đem đầu tư ngay lập tức để sinh lãi. Khi ghép lãi nhiều lần trong năm, lãi suất thực hưởng (EAR) luôn cao hơn lãi suất niêm yết (APR), và nếu ngân hàng thu lãi trước lúc giải ngân thì lãi suất thực chịu càng cao hơn nữa.",
        formulas: [
          {
            label: "Giá trị Tương lai (FV) & Hiện tại (PV) đơn kỳ",
            latex: String.raw`\text{FV}_t = \text{PV}(1 + r)^t, \qquad \text{PV} = \frac{\text{FV}_t}{(1 + r)^t}`,
            note: "Quy đổi một khoản tiền duy nhất qua t kỳ với lãi suất r mỗi kỳ.",
            variables: [
              { symbol: String.raw`\text{PV}`, meaning: "Giá trị hiện tại tại thời điểm t = 0" },
              { symbol: String.raw`\text{FV}_t`, meaning: "Giá trị tương lai tại thời điểm cuối kỳ thứ t" },
              { symbol: String.raw`r`, meaning: "Lãi suất chiết khấu / lãi suất sinh lời mỗi kỳ (cùng đơn vị thời gian với t)" },
              { symbol: String.raw`t`, meaning: "Số kỳ ghép lãi hoặc chiết khấu" }
            ],
            meaning:
              String.raw`Nhân với $(1+r)^t$ phản ánh lãi kép (lãi sinh ra lại tiếp tục đẻ ra lãi ở các kỳ sau); chia cho $(1+r)^t$ là thao tác chiết khấu ngược để tìm giá trị quy đổi về hôm nay của một số tiền sẽ nhận trong tương lai.`,
            whenToUse:
              "Dùng cho bài toán một khoản tiền đơn lẻ; luôn kiểm tra r và t phải cùng đơn vị (ví dụ: r theo tháng thì t phải tính theo số tháng)."
          },
          {
            label: "Ghép lãi nhiều lần trong năm & Lãi suất hiệu dụng (EAR)",
            latex: String.raw`\text{FV}_t = C_0\left(1 + \frac{\text{APR}}{m}\right)^{m \cdot t}, \qquad \text{EAR} = \left(1 + \frac{\text{APR}}{m}\right)^m - 1`,
            note: "m là số kỳ ghép lãi trong 1 năm (12 nếu theo tháng, 4 nếu theo quý).",
            variables: [
              { symbol: String.raw`\text{APR}`, meaning: "Lãi suất danh nghĩa năm (Annual Percentage Rate) niêm yết đơn thuần" },
              { symbol: String.raw`m`, meaning: "Số lần ghép lãi trong 1 năm (m = 12 theo tháng, m = 4 theo quý, m = 365 theo ngày)" },
              { symbol: String.raw`\text{EAR}`, meaning: "Lãi suất hiệu dụng năm (Effective Annual Rate) — lãi suất thực hưởng sau 1 năm" },
              { symbol: String.raw`C_0, t`, meaning: "Số vốn gốc ban đầu tại t = 0 và số năm đầu tư t" }
            ],
            meaning:
              "APR chỉ lấy lãi suất mỗi kỳ nhân đơn thuần với m mà bỏ qua hiệu ứng lãi nhập gốc trong năm. Vì tiền lãi phát sinh ở kỳ đầu năm tiếp tục sinh lãi trong phần còn lại của năm, tỷ lệ tăng trưởng thực sự sau trọn 1 năm (EAR) luôn lớn hơn APR khi m > 1.",
            whenToUse:
              "Dùng bất cứ khi nào đề bài cho 'lãi suất danh nghĩa X%/năm, ghép lãi theo tháng/quý' để so sánh hai phương án vay/gửi khác kỳ ghép lãi."
          },
          {
            label: "Ghép lãi Liên tục (Continuous Compounding)",
            latex: String.raw`\text{FV}_t = C_0 e^{rt}, \qquad \text{EAR} = e^r - 1`,
            note: "Giới hạn khi số kỳ ghép lãi m tiến ra vô cùng.",
            variables: [
              { symbol: String.raw`e`, meaning: "Cơ số logarit tự nhiên (xấp xỉ 2.7182818)" },
              { symbol: String.raw`r`, meaning: "Lãi suất danh nghĩa năm ghép lãi liên tục" },
              { symbol: String.raw`t`, meaning: "Số năm đầu tư" }
            ],
            meaning:
              String.raw`Khi tần suất ghép lãi tăng lên từng giờ, từng giây ($m \to \infty$), biểu thức $(1 + r/m)^m$ hội tụ về hằng số toán học $e^r$. Đây là mức trần toán học cao nhất mà một mức APR danh nghĩa có thể đạt được.`,
            whenToUse:
              "Áp dụng khi đề bài ghi rõ cụm từ 'ghép lãi liên tục' (continuous compounding)."
          },
          {
            label: "Phương trình Fisher — Lãi suất Thực vs. Danh nghĩa",
            latex: String.raw`(1 + R) = (1 + r)(1 + h) \iff r = \frac{1 + R}{1 + h} - 1`,
            note: "Công thức xấp xỉ r ≈ R − h chỉ chính xác khi R và h rất nhỏ; bài thi UEH thường đòi công thức chính xác!",
            variables: [
              { symbol: String.raw`R`, meaning: "Lãi suất danh nghĩa (Nominal interest rate) tính bằng tiền" },
              { symbol: String.raw`r`, meaning: "Lãi suất thực (Real interest rate) tính theo sức mua hàng hóa" },
              { symbol: String.raw`h`, meaning: "Tỷ lệ lạm phát (Inflation rate) trong kỳ" }
            ],
            meaning:
              "Nếu bạn gửi tiết kiệm để nhận lãi suất danh nghĩa R, số tiền tăng thêm (1 + R) đồng thời bị lạm phát làm giảm sức mua theo hệ số (1 + h). Do đó, sức mua thực tế chỉ tăng theo tỷ lệ (1 + R)/(1 + h) — phần tích chéo r × h giải thích vì sao công thức chính xác khác với phép trừ đơn giản R − h.",
            whenToUse:
              "Dùng khi đề UEH cho lãi suất danh nghĩa và tỷ lệ lạm phát để hỏi lãi suất thực (hoặc ngược lại). Luôn ưu tiên công thức chính xác (1+R)/(1+h) − 1 trừ khi đề bảo 'xấp xỉ'."
          },
          {
            label: "Lãi suất hiệu dụng Khoản vay Trả lãi trước (Discount / Upfront-Interest Loan)",
            latex: String.raw`r_{\text{eff}} = \frac{\text{Lãi}}{\text{Tiền thực nhận}} = \frac{I}{P - I} = \frac{r_{\text{nom}}}{1 - r_{\text{nom}}}`,
            note: "Vì trả lãi ngay lúc giải ngân (t = 0), số tiền thực tế bạn cầm về ít hơn số tiền danh nghĩa vay.",
            variables: [
              { symbol: String.raw`r_{\text{eff}}`, meaning: "Lãi suất thực tế mỗi kỳ của khoản vay trả lãi trước" },
              { symbol: String.raw`I`, meaning: String.raw`Số tiền lãi bị khấu trừ ngay tại thời điểm giải ngân ($I = P \times r_{\text{nom}}$)` },
              { symbol: String.raw`P`, meaning: "Mệnh giá khoản vay phải hoàn trả khi đáo hạn" },
              { symbol: String.raw`r_{\text{nom}}`, meaning: "Lãi suất niêm yết (chiết khấu) của khoản vay" }
            ],
            meaning:
              String.raw`Khi vay $P$ đồng nhưng ngân hàng thu trước $I$ đồng tiền lãi ngay ngày đầu, bạn thực chất chỉ sử dụng được $(P - I)$ đồng vốn trong kỳ rồi đến cuối kỳ phải trả đủ $P$ đồng. Chi phí vốn thực sự luôn bằng số tiền lãi chia cho số tiền THỰC NHẬN ở mẫu số, nên luôn cao hơn mức lãi suất danh nghĩa $r_{\text{nom}}$.`,
            whenToUse:
              String.raw`Cực hay ra trong ngân hàng 240 câu UEH cho vay ngắn hạn chiết khấu/trả lãi trước. Nếu kỳ hạn là 1 tháng hay 1 quý, nhớ quy đổi tiếp sang năm bằng $(1 + r_{\text{eff}})^m - 1$.`
          }
        ]
      },
      {
        heading: "4.2 Dòng tiền Vĩnh viễn & Dòng tiền Đều (Perpetuities & Annuities)",
        intuition:
          "Thay vì chiết khấu thủ công hàng chục dòng tiền lẻ, các công thức đóng cộng dồn toàn bộ chuỗi dòng tiền đều chỉ trong một bước. Quy tắc vàng: công thức chuẩn luôn trả về giá trị tại thời điểm ĐỨNG TRƯỚC dòng tiền đầu tiên đúng 1 kỳ!",
        table: {
          headers: ["Loại dòng tiền", "Trực giác / Thời điểm", "Giá trị Hiện tại (PV)", "Giá trị Tương lai (FV)"],
          rows: [
            [
              "Vĩnh viễn (Perpetuity)",
              "Nhận đều $C$ mãi mãi, bắt đầu $t=1$",
              String.raw`$\text{PV}_0 = \frac{C}{r}$`,
              String.raw`$\infty$`
            ],
            [
              "Vĩnh viễn tăng trưởng (Growing Perpetuity)",
              "Bắt đầu $C_1$ tại $t=1$, tăng $g < r$",
              String.raw`$\text{PV}_0 = \frac{C_1}{r - g}$`,
              String.raw`$\infty$`
            ],
            [
              "Đều cuối kỳ (Ordinary Annuity)",
              "Nhận $C$ trong $t$ kỳ ($t=1\dots T$)",
              String.raw`$\text{PV}_0 = C\left[\frac{1 - (1+r)^{-t}}{r}\right]$`,
              String.raw`$\text{FV}_t = C\left[\frac{(1+r)^t - 1}{r}\right]$`
            ],
            [
              "Đều đầu kỳ (Annuity Due)",
              "Dòng tiền đến sớm 1 kỳ ($t=0\dots T-1$)",
              String.raw`$\text{PV}_{\text{due}} = \text{PV}_{\text{ord}} \times (1+r)$`,
              String.raw`$\text{FV}_{\text{due}} = \text{FV}_{\text{ord}} \times (1+r)$`
            ],
            [
              "Đều tăng trưởng (Growing Annuity)",
              "Bắt đầu $C_1$, tăng $g$ trong $t$ kỳ ($r \neq g$)",
              String.raw`$\text{PV}_0 = \frac{C_1}{r - g}\left[1 - \left(\frac{1+g}{1+r}\right)^t\right]$`,
              String.raw`$\text{FV}_t = \text{PV}_0(1+r)^t$`
            ]
          ]
        },
        formulas: [
          {
            label: "Dòng tiền Vĩnh viễn (Perpetuity) & Vĩnh viễn Tăng trưởng",
            latex: String.raw`\text{PV}_0 = \frac{C}{r}, \qquad \text{PV}_0^{\text{tăng}} = \frac{C_1}{r - g} \quad (r > g)`,
            note: "Kết quả luôn rơi vào đúng 1 kỳ trước dòng tiền đầu tiên.",
            variables: [
              { symbol: String.raw`C, C_1`, meaning: String.raw`Khoản tiền cố định mỗi kỳ ($C$) hoặc khoản tiền tại cuối kỳ đầu tiên ($C_1$)` },
              { symbol: String.raw`r`, meaning: "Lãi suất chiết khấu mỗi kỳ" },
              { symbol: String.raw`g`, meaning: "Tốc độ tăng trưởng vĩnh viễn mỗi kỳ (bắt buộc r > g để chuỗi hội tụ)" }
            ],
            meaning:
              "Nếu gửi một khoản vốn PV vào ngân hàng với lãi suất r, mỗi kỳ bạn rút đúng phần tiền lãi PV × r = C mà vốn gốc vẫn còn nguyên mãi mãi — do đó PV = C/r. Khi dòng tiền tăng trưởng đều với tốc độ g, phần lợi suất tăng thêm g bù vào phần chiết khấu, khiến mẫu số thu hẹp còn r − g.",
            whenToUse:
              "Dùng cho cổ phiếu ưu đãi vĩnh viễn (g = 0), mô hình tăng trưởng cổ tức Gordon, hoặc dòng tiền đều vô hạn. Cẩn thận: nếu dòng tiền đầu tiên xuất hiện tại t = k, công thức đặt bạn tại t = k − 1 nên phải chiết khấu thêm (k − 1) kỳ về t = 0!"
          },
          {
            label: "Hiện giá & Giá trị tương lai Dòng tiền Đều cuối kỳ (Ordinary Annuity)",
            latex: String.raw`\text{PV}_0 = C\left[\frac{1 - (1+r)^{-t}}{r}\right], \qquad \text{FV}_t = C\left[\frac{(1+r)^t - 1}{r}\right]`,
            note: "Áp dụng cho chuỗi t dòng tiền bằng nhau C xuất hiện ở cuối mỗi kỳ (t = 1, 2, ..., T).",
            variables: [
              { symbol: String.raw`C`, meaning: "Số tiền cố định phát sinh ở cuối mỗi kỳ" },
              { symbol: String.raw`r`, meaning: "Lãi suất chiết khấu hoặc ghép lãi mỗi kỳ" },
              { symbol: String.raw`t`, meaning: "Tổng số kỳ thanh toán bằng nhau" }
            ],
            meaning:
              String.raw`Một dòng tiền đều hữu hạn $t$ kỳ thực chất bằng hiệu giữa hai dòng tiền vĩnh viễn: một chuỗi bắt đầu từ $t = 1$ trừ đi một chuỗi giống hệt bắt đầu từ $t + 1$ (có giá trị tại $t = 0$ là $(C/r)(1+r)^{-t}$). Rút gọn biểu thức này cho ra ngay công thức đóng của $\text{PV}_0$, và nhân $\text{PV}_0$ với $(1+r)^t$ sẽ ra $\text{FV}_t$.`,
            whenToUse:
              "Dùng cho trái phiếu trả coupon đều, trả góp mua nhà/xe cuối kỳ, hay tiết kiệm định kỳ cuối mỗi tháng/năm. Nhớ khớp đơn vị của C, r và t."
          },
          {
            label: "Dòng tiền Đều đầu kỳ (Annuity Due)",
            latex: String.raw`\text{PV}_{\text{due}} = \text{PV}_{\text{ord}} \times (1+r), \qquad \text{FV}_{\text{due}} = \text{FV}_{\text{ord}} \times (1+r)`,
            note: "Mọi khoản tiền đến sớm hơn 1 kỳ nên giá trị hiện tại và tương lai đều cao hơn đúng hệ số (1 + r).",
            variables: [
              { symbol: String.raw`\text{PV}_{\text{ord}}, \text{FV}_{\text{ord}}`, meaning: "Hiện giá và Giá trị tương lai của dòng tiền đều cuối kỳ tương ứng có cùng C, r, t" },
              { symbol: String.raw`r`, meaning: "Lãi suất mỗi kỳ" }
            ],
            meaning:
              "So với dòng tiền cuối kỳ (t = 1 đến T), mỗi khoản tiền của dòng tiền đầu kỳ (t = 0 đến T − 1) được nhận sớm hơn đúng 1 kỳ. Vì nhận sớm hơn 1 kỳ, từng đồng tiền đều ít bị chiết khấu đi 1 lần (khi tính PV) hoặc được sinh lãi thêm 1 kỳ (khi tính FV), tương đương nhân toàn bộ kết quả cuối kỳ với (1 + r).",
            whenToUse:
              "Dùng khi đề có chữ 'đầu mỗi năm / đầu mỗi tháng / trả ngay hôm nay' (ví dụ: tiền thuê nhà trả đầu tháng, kế hoạch gửi tiết kiệm ngay từ t = 0)."
          },
          {
            label: "Hiện giá Dòng tiền Đều Tăng trưởng (Growing Annuity)",
            latex: String.raw`\text{PV}_0 = \frac{C_1}{r - g}\left[1 - \left(\frac{1+g}{1+r}\right)^t\right] \quad (r \neq g)`,
            note: String.raw`Nếu $r = g$ thì công thức rút gọn thành $\text{PV}_0 = t \times C_1 / (1 + r)$.`,
            variables: [
              { symbol: String.raw`C_1`, meaning: "Khoản tiền đầu tiên nhận được tại t = 1" },
              { symbol: String.raw`r`, meaning: "Lãi suất chiết khấu mỗi kỳ" },
              { symbol: String.raw`g`, meaning: "Tốc độ tăng trưởng đều của dòng tiền qua các kỳ" },
              { symbol: String.raw`t`, meaning: "Số kỳ hữu hạn của chuỗi dòng tiền" }
            ],
            meaning:
              String.raw`Giống dòng tiền đều cố định, dòng tiền đều tăng trưởng hữu hạn bằng hiệu giữa một chuỗi vĩnh viễn tăng trưởng bắt đầu ở $t = 1$ và một chuỗi vĩnh viễn tăng trưởng bị cắt bỏ từ $t + 1$ (lúc đó dòng tiền đã tăng lên $C_1(1+g)^t$). Khác với dòng tiền vĩnh viễn, công thức này VẪN hoạt động bình thường ngay cả khi $g > r$ miễn là $t$ hữu hạn.`,
            whenToUse:
              "Dùng khi định giá hợp đồng thuê, lương hoặc dự án có dòng tiền tăng đều g%/năm trong đúng t năm nhất định."
          }
        ]
      },
      {
        heading: "4.3 Lịch trả nợ vay (Loan Amortization)",
        intuition:
          "Khoản vay trả góp cố định (như vay mua nhà) thực chất là một dòng tiền đều cuối kỳ: Số tiền vay ban đầu = PV của chuỗi tiền trả góp. Mỗi kỳ, lãi tính trên dư nợ đầu kỳ, phần tiền còn lại dùng để giảm nợ gốc.",
        formulas: [
          {
            label: "Phân bổ Lãi và Gốc trong từng kỳ trả góp",
            latex: String.raw`\text{Lãi vay}_t = r \times \text{Dư nợ đầu kỳ}_t, \qquad \text{Gốc đã trả}_t = \text{PMT} - \text{Lãi vay}_t`,
            note: "Dư nợ giảm dần qua các kỳ nên phần tiền lãi giảm dần và phần trả gốc tăng dần, dù tổng PMT không đổi.",
            variables: [
              { symbol: String.raw`\text{PMT}`, meaning: String.raw`Số tiền trả góp cố định mỗi kỳ (giải từ $\text{PV}_0 = \text{Số tiền vay}$)` },
              { symbol: String.raw`r`, meaning: "Lãi suất vay mỗi kỳ" },
              { symbol: String.raw`\text{Dư nợ đầu kỳ}_t`, meaning: "Số nợ gốc còn lại tại đầu kỳ t (bằng Dư nợ cuối kỳ t − 1)" },
              { symbol: String.raw`\text{Gốc đã trả}_t`, meaning: "Phần tiền dùng để khấu trừ giảm trực tiếp dư nợ gốc trong kỳ t" }
            ],
            meaning:
              "Trong các khoản vay trả đều (amortized loan), tiền trả mỗi kỳ PMT gồm hai phần: trả tiền lãi cho phần nợ gốc bạn đang giữ trong kỳ đó, và phần dư còn lại mới được trừ vào nợ gốc. Vì nợ gốc giảm dần qua mỗi kỳ, tiền lãi phải trả kỳ sau ít hơn kỳ trước và phần trả gốc ngày càng tăng lên cho đến khi dư nợ về đúng 0.",
            whenToUse:
              "Dùng khi lập bảng kế hoạch trả nợ vay hoặc giải bài toán tìm dư nợ còn lại sau k năm (mẹo nhanh: Dư nợ còn lại tại năm k chính bằng PV của (T − k) kỳ trả PMT còn lại!)."
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 4.1: EAR, Dòng tiền Tăng trưởng, Đầu kỳ & Vĩnh viễn Trì hoãn",
        prompt:
          "(a) Ngân hàng niêm yết APR = 12%: tính EAR nếu ghép lãi hàng tháng và liên tục. (b) Với r = 10%, t = 4 năm: tính PV dòng tiền tăng trưởng bắt đầu C1 = 1,000 USD, g = 5%; và so sánh PV dòng tiền đều cuối kỳ vs. đầu kỳ với C = 1,000 USD. (c) Dòng tiền vĩnh viễn trả 500 USD bắt đầu tại t = 5, tăng g = 4%/năm mãi mãi, r = 9%: tính PV0.",
        steps: [
          String.raw`Câu (a): Ghép lãi tháng ($m=12$): $\text{EAR} = \left(1 + \frac{0.12}{12}\right)^{12} - 1 = (1.01)^{12} - 1 = 12.6825\%$. Ghép lãi liên tục: $\text{EAR} = e^{0.12} - 1 = 12.7497\%$.`,
          String.raw`Câu (b) — Dòng tiền đều tăng trưởng: $\text{PV}_0 = \frac{1,000}{0.10 - 0.05}\left[1 - \left(\frac{1.05}{1.10}\right)^4\right] = 20,000 \times 0.169793 = 3,395.86\text{ USD}$.`,
          String.raw`Câu (b) — Cuối kỳ vs. Đầu kỳ: $\text{PV}_{\text{ord}} = 1,000\left[\frac{1 - 1.10^{-4}}{0.10}\right] = 3,169.87\text{ USD}$; $\text{PV}_{\text{due}} = 3,169.87 \times 1.10 = 3,486.85\text{ USD}$.`,
          String.raw`Câu (c) — Vĩnh viễn trì hoãn: Khoản trả đầu tại $t=5$ nên công thức $\frac{C_5}{r-g}$ cho giá trị tại $t=4$: $\text{PV}_4 = \frac{500}{0.09 - 0.04} = 10,000\text{ USD}$. Chiết khấu thêm 4 năm về $t=0$: $\text{PV}_0 = \frac{10,000}{(1.09)^4} = 7,084.25\text{ USD}$.`
        ],
        answer:
          "(a) 12.6825% & 12.7497%; (b) Growing Annuity = 3,395.86 USD; Ordinary = 3,169.87 USD vs. Due = 3,486.85 USD; (c) PV0 = 7,084.25 USD."
      },
      {
        title: "Ví dụ 4.2: Lập lịch trả nợ vay 3 năm",
        prompt:
          "Vay 10,000 USD với lãi suất r = 10%/năm, trả góp đều vào cuối mỗi năm trong 3 năm.",
        steps: [
          String.raw`Tìm khoản trả đều hàng năm: $10,000 = \text{PMT}\left[\frac{1 - (1.10)^{-3}}{0.10}\right] = \text{PMT}(2.486852) \implies \text{PMT} = 4,021.15\text{ USD}$.`,
          "Năm 1: Dư nợ đầu = 10,000.00; Lãi = 1,000.00; Trả gốc = 4,021.15 − 1,000.00 = 3,021.15; Dư nợ cuối = 6,978.85 USD.",
          "Năm 2: Dư nợ đầu = 6,978.85; Lãi = 697.89; Trả gốc = 4,021.15 − 697.89 = 3,323.26; Dư nợ cuối = 3,655.59 USD.",
          "Năm 3: Dư nợ đầu = 3,655.59; Lãi = 365.56; Trả gốc = 4,021.15 − 365.56 = 3,655.59; Dư nợ cuối = 0.00 USD."
        ],
        answer: "PMT = 4,021.15 USD/năm; dư nợ giảm từ 10,000 → 6,978.85 → 3,655.59 → 0.00 USD."
      }
    ],
    examTraps: [
      "Bẫy lệch thời điểm (Delayed Perpetuity): Công thức PV = C1/(r−g) chỉ đưa về t = 0 nếu dòng tiền đầu ở t = 1. Nếu dòng tiền đầu ở t = k, công thức đặt bạn tại t = k − 1, bắt buộc chiết khấu thêm (k − 1) kỳ về t = 0!",
      String.raw`Bẫy khớp kỳ lãi suất: Không bao giờ ghép dòng tiền hàng tháng với lãi suất năm. Phải đổi về lãi suất kỳ ($r_{\text{kỳ}} = \text{APR} / m$) khớp đúng tần suất dòng tiền.`,
      "Bẫy vay trả lãi trước & Fisher: Khi vay trả lãi trước, luôn lấy Tiền lãi / Tiền thực nhận (P − I) chứ không phải Tiền lãi / P; còn bài toán lạm phát nên dùng (1+R)/(1+h) − 1 thay vì trừ nhẩm R − h."
    ],
    keyFormulas: [
      {
        name: "Lãi suất hiệu dụng năm (EAR)",
        latex: String.raw`\text{EAR} = \left(1 + \frac{\text{APR}}{m}\right)^m - 1`,
        tip: "Dùng để so sánh các khoản vay/gửi có kỳ ghép lãi khác nhau."
      },
      {
        name: "Phương trình Fisher (Lãi suất Thực)",
        latex: String.raw`(1 + R) = (1 + r)(1 + h) \iff r = \frac{1 + R}{1 + h} - 1`,
        tip: "Đổi giữa lãi suất danh nghĩa R, lãi suất thực r và lạm phát h."
      },
      {
        name: "Lãi suất hiệu dụng Vay trả lãi trước",
        latex: String.raw`r_{\text{eff}} = \frac{\text{Lãi}}{\text{Tiền thực nhận}} = \frac{I}{P - I} = \frac{r_{\text{nom}}}{1 - r_{\text{nom}}}`,
        tip: String.raw`Tiền thực nhận ít hơn mệnh giá vay nên lãi suất thực luôn lớn hơn $r_{\text{nom}}$.`
      },
      {
        name: "Dòng tiền Vĩnh viễn & Vĩnh viễn Tăng trưởng",
        latex: String.raw`\text{PV}_0 = \frac{C}{r}, \qquad \text{PV}_0^{\text{tăng}} = \frac{C_1}{r - g} \quad (r > g)`,
        tip: "Kết quả nằm ngay trước C1 một kỳ; nhớ chiết khấu tiếp nếu bị trì hoãn."
      },
      {
        name: "Hiện giá Dòng tiền Đều cuối kỳ (Ordinary Annuity)",
        latex: String.raw`\text{PV}_0 = C\left[\frac{1 - (1+r)^{-t}}{r}\right]`,
        tip: "Nhân thêm (1+r) nếu là dòng tiền đầu kỳ (Annuity Due)."
      },
      {
        name: "Hiện giá Dòng tiền Đều Tăng trưởng",
        latex: String.raw`\text{PV}_0 = \frac{C_1}{r - g}\left[1 - \left(\frac{1+g}{1+r}\right)^t\right] \quad (r \neq g)`,
        tip: "Áp dụng khi chuỗi tăng trưởng g có thời hạn hữu hạn t kỳ (r ≠ g)."
      }
    ]
  },
  {
    id: "ross-ch5",
    order: 5,
    block: "Khối 1: Nền tảng & Định giá",
    book: "Ross",
    chapterLabel: "Ross — Chương 5",
    title: "NPV và Các Tiêu chuẩn Thẩm định Dự án",
    englishTitle: "Net Present Value and Other Investment Rules",
    readMinutes: 16,
    summary:
      "Chương 5 so sánh 5 thước đo thẩm định dự án đầu tư: NPV (tiêu chuẩn vàng), Thời gian hoàn vốn (PBP), Thời gian hoàn vốn có chiết khấu (DPBP), Tỷ suất sinh lợi nội bộ (IRR) và Chỉ số sinh lợi (PI) — đặc biệt đi sâu 3 cạm bẫy kinh điển của IRR, lưu ý IRR > 0 chưa đủ để NPV > 0, và tỷ suất giao nhau (Crossover Rate).",
    sections: [
      {
        heading: "5.1 5 Tiêu chuẩn Thẩm định Cốt lõi & Tính cộng gộp giá trị",
        intuition:
          "Một dự án tốt phải tạo ra giá trị hiện tại lớn hơn chi phí bỏ ra. Nhờ Tính cộng gộp giá trị (Value Additivity), $\\text{NPV}(A+B) = \\text{NPV}(A) + \\text{NPV}(B)$ nên ta có thể đánh giá độc lập từng dự án.",
        table: {
          headers: ["Tiêu chuẩn", "Trực giác & Quy tắc quyết định", "Công thức", "Đánh giá"],
          rows: [
            [
              "NPV (Giá trị hiện tại thuần)",
              "Tài sản ròng tăng thêm hôm nay. Chấp nhận nếu $\\text{NPV} > 0$.",
              String.raw`$\text{NPV} = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+r)^t}$`,
              "Tiêu chuẩn vàng (luôn đáng tin)"
            ],
            [
              "PBP (Thời gian hoàn vốn)",
              "Số năm thu hồi vốn gốc. Chấp nhận nếu $\\text{PBP} \\le \\text{ngưỡng}$.",
              "Tổng $\\text{CF}$ tích lũy chạm $0$",
              "Bỏ qua TVM & dòng tiền sau hoàn vốn"
            ],
            [
              "DPBP (Hoàn vốn có chiết khấu)",
              "Số năm dòng tiền chiết khấu bù đủ vốn gốc.",
              "Tổng $\\text{PV}(\\text{CF})$ tích lũy chạm $0$",
              "Khắc phục TVM; vẫn bỏ qua CF sau hoàn vốn"
            ],
            [
              "IRR (Tỷ suất sinh lợi nội bộ)",
              "Lãi suất hòa vốn ($\\text{NPV}=0$). Chấp nhận nếu $\\text{IRR} > r$.",
              String.raw`$0 = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+\text{IRR})^t}$`,
              "Lỗi khi đi vay, đa nghiệm, loại trừ lẫn nhau"
            ],
            [
              "PI (Chỉ số sinh lợi)",
              "Giá trị thu về trên mỗi 1 USD đầu tư ($I_0 = -\\text{CF}_0$). Chấp nhận nếu $\\text{PI} > 1$.",
              String.raw`$\text{PI} = \frac{\text{PV}(\text{CF tương lai})}{I_0} = 1 + \frac{\text{NPV}}{I_0}$`,
              "Tốt nhất khi giới hạn vốn; lỗi về quy mô"
            ]
          ]
        },
        formulas: [
          {
            label: "Giá trị Hiện tại Thuần (NPV)",
            latex: String.raw`\text{NPV} = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+r)^t}`,
            note: "Chấp nhận dự án nếu NPV > 0; luôn đúng cho cả dự án độc lập lẫn loại trừ lẫn nhau.",
            variables: [
              { symbol: String.raw`\text{CF}_0`, meaning: "Dòng tiền ban đầu tại t = 0 (thường mang dấu âm vì là chi phí đầu tư)" },
              { symbol: String.raw`\text{CF}_t`, meaning: "Dòng tiền ròng tại cuối kỳ thứ t (t = 1, ..., T)" },
              { symbol: String.raw`r`, meaning: "Chi phí sử dụng vốn / tỷ suất sinh lời đòi hỏi của dự án" },
              { symbol: String.raw`T`, meaning: "Vòng đời của dự án" }
            ],
            meaning:
              "NPV đo trực tiếp số tiền giàu thêm (hoặc mất đi) tính theo giá trị hôm nay nếu doanh nghiệp thực hiện dự án so với việc đem tiền đầu tư vào thị trường vốn có cùng mức rủi ro ở tỷ suất r. Nếu NPV > 0, giá trị thị trường của cổ phiếu sẽ tăng thêm đúng bằng phần NPV đó.",
            whenToUse:
              "Là tiêu chuẩn ưu tiên số 1 trong mọi bài toán thẩm định dự án; bất cứ khi nào NPV mâu thuẫn với IRR, PBP hay PI ở các dự án loại trừ lẫn nhau, luôn chọn theo NPV."
          },
          {
            label: "Tỷ suất Sinh lợi Nội bộ (IRR) & Điều kiện So sánh với r",
            latex: String.raw`0 = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+\text{IRR})^t}`,
            note: "CẢNH BÁO BẪY UEH: Chỉ riêng IRR > 0 KHÔNG đảm bảo NPV > 0! Dự án đầu tư chuẩn chỉ có NPV > 0 khi IRR > r.",
            variables: [
              { symbol: String.raw`\text{IRR}`, meaning: "Tỷ suất sinh lợi nội bộ — mức lãi suất chiết khấu làm NPV của dự án bằng đúng 0" },
              { symbol: String.raw`\text{CF}_0, \text{CF}_t`, meaning: "Dòng tiền ban đầu và dòng tiền các kỳ sau của dự án" },
              { symbol: String.raw`r`, meaning: "Chi phí sử dụng vốn của doanh nghiệp (lãi suất rào cản)" }
            ],
            meaning:
              "IRR chính là 'tỷ suất hòa vốn' nội tại mà dự án tạo ra mỗi năm trên phần vốn còn nằm lại trong dự án. Tuy nhiên, một dự án có IRR = 6% (> 0%) vẫn sẽ cho NPV ÂM và làm mất tiền cổ đông nếu chi phí vốn của doanh nghiệp là r = 10% — vì vậy luôn phải so sánh IRR với chi phí vốn r chứ không bao giờ so với 0!",
            whenToUse:
              "Dùng cho dự án độc lập có dòng tiền thông thường (− ở t=0, + ở các kỳ sau); tuyệt đối cảnh giác câu bẫy lý thuyết UEH nói 'IRR > 0 suy ra NPV > 0' (SAI!)."
          },
          {
            label: "Chỉ số Sinh lợi (Profitability Index — PI)",
            latex: String.raw`\text{PI} = \frac{\text{PV}(\text{CF tương lai})}{I_0} = 1 + \frac{\text{NPV}}{I_0}`,
            note: String.raw`Đo hiệu suất sinh lời trên mỗi 1 USD vốn đầu tư ban đầu ($I_0 = -\text{CF}_0$).`,
            variables: [
              { symbol: String.raw`\text{PI}`, meaning: "Chỉ số sinh lợi (Profitability Index / Benefit-Cost Ratio)" },
              { symbol: String.raw`\text{PV}(\text{CF tương lai})`, meaning: "Tổng hiện giá các dòng tiền từ t = 1 đến T (chiết khấu theo r)" },
              { symbol: String.raw`I_0`, meaning: String.raw`Chi phí đầu tư ban đầu tại $t = 0$ (lấy giá trị dương $I_0 = -\text{CF}_0$)` }
            ],
            meaning:
              String.raw`Do $\text{NPV} = \text{PV}(\text{CF tương lai}) - I_0$, chia cả hai vế cho $I_0$ ta thấy ngay $\text{PI} = 1 + \text{NPV}/I_0$. Vậy $\text{PI} > 1$ hoàn toàn tương đương với $\text{NPV} > 0$ cho một dự án độc lập, đồng thời cho biết mỗi 1 USD bỏ ra ban đầu mang về bao nhiêu USD giá trị hiện tại.`,
            whenToUse:
              "Dùng để xếp hạng các dự án độc lập, chia nhỏ được khi công ty bị giới hạn ngân sách vốn (Capital Rationing); KHÔNG dùng để chọn giữa các dự án loại trừ lẫn nhau có quy mô vốn khác nhau."
          }
        ]
      },
      {
        heading: "5.2 Ba Cạm bẫy Kinh điển của IRR & Tỷ suất Giao nhau",
        intuition:
          "IRR đo tốc độ sinh lời theo % chứ không đo số tiền giàu thêm tuyệt đối, và nó là nghiệm của một phương trình đa thức nên có thể đổi chiều hoặc sinh nhiều nghiệm.",
        bullets: [
          "**1. Dự án Đầu tư vs. Tài trợ (Lending vs. Borrowing)**: Nếu nhận tiền trước ($\\text{CF}_0 > 0$) và trả tiền sau ($\\text{CF}_1 < 0$), bạn đang **đi vay**. Chi phí vay càng thấp càng tốt, nên đảo ngược quy tắc: **chấp nhận khi $\\text{IRR} < r$**.",
          "**2. Đa nghiệm IRR (Multiple IRRs)**: Theo quy tắc dấu Descartes, khi dòng tiền đổi dấu nhiều hơn một lần (ví dụ $-, +, -$), phương trình có thể tồn tại nhiều nghiệm IRR dương. Hãy bỏ qua IRR và dùng **NPV**.",
          "**3. Dự án Loại trừ lẫn nhau (Mutually Exclusive) — Quy mô, Thời điểm & Tỷ suất giao nhau**:",
          "  • *Vấn đề Quy mô (Scale)*: IRR 50% trên 10 USD chỉ lời 5 USD, còn IRR 20% trên 1,000 USD lời tới 200 USD. **Luôn chọn dự án có NPV cao hơn.**",
          "  • *Vấn đề Thời điểm & Tỷ suất giao nhau (Crossover Rate)*: Vẽ đồ thị NPV theo $r$ (NPV Profile), dự án có dòng tiền lớn/muộn hơn có độ dốc âm gắt hơn. Dưới tỷ suất giao nhau, dự án NPV cao hơn lại có IRR thấp hơn; trên tỷ suất này, NPV và IRR đồng thuận."
        ],
        formulas: [
          {
            label: "Tỷ suất Giao nhau (Crossover Rate)",
            latex: String.raw`0 = \sum_{t=0}^T \frac{\text{CF}_{B,t} - \text{CF}_{A,t}}{(1 + r_{\text{crossover}})^t}`,
            note: "Chính là IRR của dòng tiền gia tăng (Incremental Cash Flow: Dự án B − Dự án A).",
            variables: [
              { symbol: String.raw`\text{CF}_{B,t} - \text{CF}_{A,t}`, meaning: "Dòng tiền chênh lệch tại kỳ t khi chọn dự án B thay vì dự án A" },
              { symbol: String.raw`r_{\text{crossover}}`, meaning: String.raw`Tỷ suất giao nhau — mức lãi suất chiết khấu mà tại đó $\text{NPV}_A = \text{NPV}_B$` }
            ],
            meaning:
              String.raw`Khi vẽ hai đường NPV Profile của dự án A và B trên cùng một đồ thị theo lãi suất $r$, điểm cắt nhau chính là nơi $\text{NPV}_B - \text{NPV}_A = 0$. Vì hàm NPV tuyến tính theo dòng tiền, $\text{NPV}_B - \text{NPV}_A$ chính là NPV của dự án gia tăng $(B - A)$, nên điểm cắt đó chính là IRR của dòng tiền chênh lệch.`,
            whenToUse:
              "Dùng khi bài thi cho 2 dự án loại trừ lẫn nhau A và B rồi hỏi tại mức chi phí vốn nào hai dự án ngang nhau, hoặc giải thích vì sao IRR và NPV cho xếp hạng trái ngược nhau."
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 5.1: Tính đủ 5 chỉ tiêu trên cùng một Dự án",
        prompt:
          "Dự án A chi 1,000 USD tại t = 0 và thu về 500 USD mỗi năm tại t = 1, 2, 3. Chi phí sử dụng vốn r = 10%.",
        steps: [
          String.raw`NPV: $\text{NPV}_A = -1,000 + \frac{500}{1.1} + \frac{500}{1.1^2} + \frac{500}{1.1^3} = -1,000 + 454.55 + 413.22 + 375.66 = 243.43\text{ USD} > 0 \implies$ Chấp nhận.`,
          String.raw`PI: $\text{PI}_A = \frac{1,243.43}{1,000} = 1.2434 > 1 \implies$ Chấp nhận.`,
          String.raw`Payback (PBP): $500 + 500 = 1,000$ sau đúng 2 năm $\implies \text{PBP} = 2.00\text{ năm}$.`,
          String.raw`Discounted Payback (DPBP): PV tích lũy sau năm 2 $= 454.55 + 413.22 = 867.77\text{ USD}$. Còn thiếu $= 132.23\text{ USD}$. PV năm 3 $= 375.66\text{ USD} \implies \text{DPBP} = 2 + \frac{132.23}{375.66} = 2.35\text{ năm}$.`,
          String.raw`IRR: Giải $-1,000 + 500\left[\frac{1 - (1+\text{IRR})^{-3}}{\text{IRR}}\right] = 0 \implies \text{IRR}_A = 23.38\% > 10\%$.`
        ],
        answer: "NPV = 243.43 USD; PI = 1.2434; PBP = 2.00 năm; DPBP = 2.35 năm; IRR = 23.38%."
      },
      {
        title: "Ví dụ 5.2: Xung đột Quy mô & Tỷ suất Giao nhau (Crossover Rate)",
        prompt:
          "Tại r = 10%, chọn một trong hai dự án loại trừ lẫn nhau: Dự án X có CF = [-100, 70, 70] và Dự án Y có CF = [-200, 130, 130].",
        steps: [
          String.raw`Dự án X: $\text{NPV}_X = -100 + \frac{70}{1.1} + \frac{70}{1.1^2} = 21.49\text{ USD}$; $\text{IRR}_X = 25.69\%$; $\text{PI}_X = 1.2149$.`,
          String.raw`Dự án Y: $\text{NPV}_Y = -200 + \frac{130}{1.1} + \frac{130}{1.1^2} = 25.62\text{ USD}$; $\text{IRR}_Y = 19.43\%$; $\text{PI}_Y = 1.1281$.`,
          String.raw`Tính Tỷ suất giao nhau (IRR của dòng tiền gia tăng $\text{CF}_Y - \text{CF}_X = [-100, +60, +60]$): giải $100 = 60\left[\frac{1 - (1+r^*)^{-2}}{r^*}\right] \implies r^* = 13.07\%$.`,
          String.raw`Quyết định tại $r = 10\% < 13.07\%$: Chọn **Dự án Y** vì có NPV cao hơn ($25.62 > 21.49\text{ USD}$), mặc dù X có IRR và PI cao hơn.`
        ],
        answer: "Crossover Rate = 13.07%; tại r = 10% chọn Dự án Y (NPV = 25.62 USD > 21.49 USD)."
      }
    ],
    examTraps: [
      "Bẫy IRR > 0: Nếu đề hỏi 'Dự án có IRR > 0 thì chắc chắn có NPV > 0 đúng hay sai?' — Đáp án là SAI! Với dự án đầu tư chuẩn, NPV > 0 chỉ khi IRR > r (chi phí vốn), không phải IRR > 0.",
      "Bẫy loại trừ lẫn nhau: Tuyệt đối KHÔNG xếp hạng các dự án loại trừ lẫn nhau theo IRR hay PI! Luôn chọn dự án có NPV cao nhất (hoặc kiểm tra dòng tiền gia tăng).",
      "Bẫy giới hạn vốn (Capital Rationing): Chỉ dùng PI để xếp hạng khi vốn bị giới hạn và các dự án độc lập / chia nhỏ được.",
      "Bẫy dự án đi vay: Khi CF0 > 0 và các dòng tiền sau < 0, phải đảo quy tắc thành chấp nhận khi IRR < r."
    ],
    keyFormulas: [
      {
        name: "Giá trị Hiện tại Thuần (NPV)",
        latex: String.raw`\text{NPV} = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+r)^t}`,
        tip: "Chấp nhận nếu NPV > 0; luôn đúng cho cả dự án độc lập lẫn loại trừ lẫn nhau."
      },
      {
        name: "Tỷ suất Sinh lợi Nội bộ (IRR)",
        latex: String.raw`0 = \text{CF}_0 + \sum_{t=1}^T \frac{\text{CF}_t}{(1+\text{IRR})^t}`,
        tip: "Cần so sánh IRR với chi phí vốn r (IRR > r cho dự án đầu tư chuẩn), KHÔNG so với 0."
      },
      {
        name: "Chỉ số Sinh lợi (PI)",
        latex: String.raw`\text{PI} = \frac{\text{PV}(\text{CF tương lai})}{I_0} = 1 + \frac{\text{NPV}}{I_0}`,
        tip: "Hữu ích nhất khi xếp hạng dự án độc lập dưới ràng buộc ngân sách."
      },
      {
        name: "Tỷ suất Giao nhau (Crossover Rate)",
        latex: String.raw`0 = \sum_{t=0}^T \frac{\text{CF}_{B,t} - \text{CF}_{A,t}}{(1 + r_{\text{crossover}})^t}`,
        tip: String.raw`Là IRR của dòng tiền gia tăng ($B - A$), nơi $\text{NPV}_A = \text{NPV}_B$.`
      }
    ]
  }
);
