window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [], examSets: [] };
window.TCDN_DATA.examSets = window.TCDN_DATA.examSets || [];

window.TCDN_DATA.examSets.push(
  {
    id: "ueh-bonus-6",
    title: "Đề Mở rộng 6 — Định giá Trái phiếu & Cổ phiếu",
    subtitle: "33 câu trắc nghiệm Định giá Trái phiếu, Cổ phiếu & Mô hình Gordon (Ngân hàng Mở rộng)",
    category: "bonus",
    badge: "Mở rộng",
    durationMinutes: 75,
    sourceNote: "Nguồn: Ngân hàng 240 câu TCDN (Phần Mở rộng — đã kiểm chứng & hiệu đính)",
    questions: [
      {
        id: "bonus6-q1",
        num: 1,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Một trái phiếu kỳ hạn 2 năm, mệnh giá 10 triệu đồng, trả lãi 0,6 triệu đồng định kỳ bán niên. Nếu YTM là như nhau đối với các trái phiếu và danh mục đầu tư được xem xét, thì trái phiếu này có thể được thay thế bằng một danh mục đầu tư bao gồm:",
        options: {
          A: "Hai trái phiếu chiết khấu kỳ hạn 2 năm, có mệnh giá 5 triệu đồng/trái phiếu",
          B: "Một trái phiếu chiết khấu kỳ hạn 2 năm, có mệnh giá 10 triệu đồng",
          C: "Một trái phiếu chiết khấu kỳ hạn 2 năm, có mệnh giá 10,6 triệu đồng và ba trái phiếu chiết khấu có mệnh giá 0,6 triệu đồng với thời gian đáo hạn lần lượt là 1/2, 1, và 1 1/2 năm",
          D: "Một trái phiếu chiết khấu kỳ hạn 1 năm, có mệnh giá 10,6 triệu đồng và bốn trái phiếu chiết khấu có mệnh giá 0,6 triệu đồng với thời gian đáo hạn lần lượt là 1/2, 1, 1 1/2 và 2 năm"
        },
        answer: "C",
        explanation: String.raw`Nguyên lý danh mục mô phỏng (replicating portfolio): hai tài sản có dòng tiền giống hệt nhau tại mọi thời điểm và chiết khấu cùng YTM sẽ có giá trị bằng nhau. Trái phiếu trả lãi 0,6 triệu đồng vào cuối các năm $0{,}5$; $1$; $1{,}5$ và $2$, cộng thêm mệnh giá $10$ triệu đồng ở năm $2$ (tổng dòng tiền năm $2$ là $10{,}6$ triệu đồng). Dòng tiền này khớp hoàn toàn với 3 trái phiếu không trả lãi (chiết khấu) mệnh giá $0{,}6$ triệu đáo hạn tại $0{,}5$, $1$, $1{,}5$ năm và 1 trái phiếu chiết khấu mệnh giá $10{,}6$ triệu đáo hạn tại năm $2$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q2",
        num: 2,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Nếu tất cả các yếu tố khác không đổi và tỷ lệ lợi nhuận giữ lại để tái đầu tư (plowback ratio) tăng thì giá trị nội tại $P_0$ của cổ phiếu phổ thông sẽ:",
        options: {
          A: "Tăng",
          B: "Giảm",
          C: "Không đổi",
          D: "Không thể xác định được nếu không có thêm thông tin"
        },
        answer: "D",
        explanation: String.raw`Theo mô hình tăng trưởng Gordon với tỷ lệ lợi nhuận giữ lại $b$: $P_0 = \frac{E_1(1-b)}{r - b \cdot \text{ROE}}$ và $g = b \cdot \text{ROE}$. Khi $b$ tăng, cổ tức hiện tại $D_1 = E_1(1-b)$ giảm nhưng tốc độ tăng trưởng $g$ tăng. Đạo hàm cho thấy $P_0$ chỉ tăng khi $\text{ROE} > r$ (dự án tái đầu tư có NPV dương), không đổi khi $\text{ROE} = r$, và giảm khi $\text{ROE} < r$. Do đề bài chưa cho biết tương quan giữa $\text{ROE}$ và tỷ suất sinh lời yêu cầu $r$ nên không thể kết luận tăng hay giảm.`,
        sourceCorrection: "Đáp án gốc PDF ghi A (Tăng), nhưng về mặt học thuật tài chính phải là D (Không thể xác định được nếu không có thêm thông tin về ROE so với r). Chỉ khi ROE > r thì tăng tỷ lệ giữ lại mới làm P0 tăng; nếu ROE = r thì P0 không đổi, còn ROE < r thì P0 giảm."
      },
      {
        id: "bonus6-q3",
        num: 3,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Một chứng khoán kỳ hạn 2 năm, lãi suất coupon 6,8%/năm, có mệnh giá 10 triệu đồng, tần suất trả lãi định kỳ bán niên. Chứng khoán được mua tại mức giá 9,5 triệu đồng trên thị trường vào ngày phát hành. Với thông tin trên, lãi suất thị trường đối với chứng khoán này:",
        options: {
          A: "Cao hơn 6,8%",
          B: "Bằng 6,8%",
          C: "Dưới 6,8%",
          D: "Không có đủ thông tin để kết luận"
        },
        answer: "A",
        explanation: String.raw`Trái phiếu được mua với giá $P = 9{,}5$ triệu đồng thấp hơn mệnh giá $M = 10$ triệu đồng (giao dịch chiết khấu — at discount). Do đó lợi suất đáo hạn thị trường (YTM) phải lớn hơn lãi suất coupon $6{,}8\%/\text{năm}$ (giải cụ thể ra $\text{YTM} \approx 9{,}61\%/\text{năm}$).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q4",
        num: 4,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Trái phiếu A: Trái phiếu chiết khấu có kỳ hạn 2 năm, trả 25 triệu đồng khi đáo hạn; Trái phiếu B: Trái phiếu chiết khấu có kỳ hạn 1 năm, trả 2,5 triệu đồng khi đáo hạn; Trái phiếu C: Trái phiếu kỳ hạn 2 năm, trả lãi định kỳ theo năm, lãi suất coupon 10%/năm, mệnh giá 25 triệu đồng. Giả sử kết hợp trái phiếu A và B để tạo thành một danh mục đầu tư AB, và lợi suất đáo hạn YTM (yield to maturity) là như nhau đối với cả ba trái phiếu. Điều nào sau đây là đúng?",
        options: {
          A: "Giá của AB > Giá của C",
          B: "Giá của AB = Giá của C",
          C: "Giá của AB < Giá của C",
          D: "Không thể so sánh được"
        },
        answer: "C",
        explanation: String.raw`Dòng tiền của trái phiếu C (coupon $10\% \times 25 = 2{,}5$ triệu đồng/năm): năm $1$ nhận $2{,}5$ triệu, năm $2$ nhận $25 + 2{,}5 = 27{,}5$ triệu. Trong khi đó, danh mục AB nhận $2{,}5$ triệu ở năm $1$ (từ B) và chỉ $25$ triệu ở năm $2$ (từ A). Vì dòng tiền năm $2$ của AB nhỏ hơn C ($25 < 27{,}5$) và chiết khấu cùng YTM nên $\text{Giá của AB} < \text{Giá của C}$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q5",
        num: 5,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Tỷ lệ sinh lời yêu cầu là 10%/năm; thì 1 trái phiếu công ty có mệnh giá 10 triệu đồng; kỳ hạn 3 năm, lãi suất 20%/năm trả lãi bán niên, có giá hợp lý là bao nhiêu?",
        options: {
          A: "71,5 triệu đồng",
          B: "13,64 triệu đồng",
          C: "12,54 triệu đồng",
          D: "10 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Trái phiếu trả lãi bán niên trong 3 năm nên có $n = 3 \times 2 = 6$ kỳ. Tiền lãi mỗi kỳ là $C = 10 \times \frac{20\%}{2} = 1$ triệu đồng. Theo quy ước lãi suất danh nghĩa (APR), lãi suất chiết khấu mỗi kỳ bán niên là $r = \frac{10\%}{2} = 5\%$. Giá hợp lý:
$$P_0 = 1 \times \frac{1 - (1{,}05)^{-6}}{0{,}05} + \frac{10}{(1{,}05)^6} = 5{,}0757 + 7{,}4622 = 12{,}5379 \approx 12{,}54\text{ triệu đồng}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q6",
        num: 6,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Trong điều kiện các yếu tố khác không đổi, một trái phiếu coupon sẽ tăng giá khi:",
        options: {
          A: "Lãi suất coupon tăng",
          B: "Lợi suất đáo hạn (YTM) tăng",
          C: "Thời gian đáo hạn tăng",
          D: "Tất cả các ý trên đều sai"
        },
        answer: "A",
        explanation: String.raw`Lãi suất coupon cao hơn làm dòng tiền lãi định kỳ $C$ lớn hơn, từ đó làm hiện giá (giá trái phiếu) tăng. Ngược lại, khi YTM tăng thì giá trái phiếu giảm; còn khi thời gian đáo hạn tăng, giá có thể tăng (trái phiếu premium) hoặc giảm (trái phiếu discount).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q7",
        num: 7,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Giá trên thị trường hiện tại của cổ phiếu công ty REC là 20.000 đồng. Cuối năm vừa qua, công ty chia cổ tức 3.000 đồng/CP. Nếu tốc độ tăng trưởng cổ tức của công ty ổn định ở mức 10%/năm thì chi phí sử dụng nguồn vốn cổ phần này là?",
        options: {
          A: "26,50%/năm",
          B: "16,50%/năm",
          C: "25,00%/năm",
          D: "23,50%/năm"
        },
        answer: "A",
        explanation: String.raw`Áp dụng mô hình Gordon với $D_0 = 3.000$ đồng, $g = 10\%$, $P_0 = 20.000$ đồng:
$$D_1 = D_0(1+g) = 3.000 \times 1{,}10 = 3.300\text{ đồng},$$
$$r_e = \frac{D_1}{P_0} + g = \frac{3.300}{20.000} + 10\% = 16{,}50\% + 10\% = 26{,}50\%/\text{năm}.$$
Bẫy C ($25\%$) quên nhân $(1+g)$ để tính $D_1$; bẫy B ($16{,}50\%$) quên cộng lại $g$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q8",
        num: 8,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Nội dung nào dưới đây là sai khi nói về cổ phiếu và trái phiếu:",
        options: {
          A: "Chứng khoán tiềm ẩn rủi ro vỡ nợ càng cao thì % sinh lợi yêu cầu càng cao",
          B: "Trái phiếu được bán với giá cao hơn mệnh giá của nó là trái phiếu có chất lượng rất cao",
          C: "Chứng khoán có tính thanh khoản thấp hơn thường có tỷ suất sinh lợi yêu cầu cao",
          D: "Tỷ lệ sinh lời cần thiết của cổ phiếu công ty thường cao hơn so với trái phiếu chính phủ"
        },
        answer: "B",
        explanation: String.raw`Trái phiếu bán cao hơn mệnh giá (at premium) chỉ đơn thuần phản ánh lãi suất coupon của nó cao hơn lợi suất đáo hạn yêu cầu của thị trường (YTM) tại thời điểm định giá, không đồng nghĩa chất lượng tín dụng rất cao. Các phát biểu A, C, D đều đúng về phần bù rủi ro vỡ nợ, phần bù thanh khoản và mức rủi ro tương đối giữa cổ phiếu với trái phiếu chính phủ.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q9",
        num: 9,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Nếu tỷ suất sinh lời yêu cầu của thị trường tăng, giá của một trái phiếu chiết khấu sẽ:",
        options: {
          A: "Tăng nhiều hơn tỷ lệ tăng của suất sinh lời yêu cầu của thị trường",
          B: "Tăng ít hơn tỷ lệ tăng của suất sinh lời yêu cầu của thị trường",
          C: "Vẫn giữ nguyên",
          D: "Giảm"
        },
        answer: "D",
        explanation: String.raw`Với trái phiếu chiết khấu (zero-coupon bond), $P_0 = \frac{M}{(1+r)^n}$. Giá trái phiếu và tỷ suất sinh lời yêu cầu $r$ luôn có quan hệ nghịch biến: khi $r$ tăng, mẫu số $(1+r)^n$ tăng nên giá trái phiếu giảm.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q10",
        num: 10,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Giá trái phiếu có xu hướng __________ trong đường cong lợi suất YTM.",
        options: {
          A: "Giảm và lồi",
          B: "Giảm và lõm",
          C: "Tăng và lồi",
          D: "Tăng và lõm"
        },
        answer: "A",
        explanation: String.raw`Đồ thị quan hệ giữa giá trái phiếu $P$ (trục tung) và lợi suất đáo hạn YTM (trục hoành) có độ dốc âm (khi YTM tăng thì $P$ giảm) và dạng cong lồi hướng về gốc tọa độ (tính lồi — convexity: khi YTM giảm thì giá tăng mạnh hơn mức giá giảm khi YTM tăng cùng một lượng).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q11",
        num: 11,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Năm vừa qua, công ty VNN chia cổ tức 8.000 đồng/CP. Tốc độ tăng trưởng cổ tức kỳ vọng 5%/năm. Cổ phiếu có giá hiện hành 84.000 đồng/CP. Nguồn tài trợ này có chi phí sử dụng vốn là:",
        options: {
          A: "15%/năm",
          B: "14,52%/năm",
          C: "10%/năm",
          D: "12%/năm"
        },
        answer: "A",
        explanation: String.raw`Áp dụng mô hình tăng trưởng cổ tức Gordon với $D_0 = 8.000$ đồng, $g = 5\%$, $P_0 = 84.000$ đồng:
$$D_1 = 8.000 \times 1{,}05 = 8.400\text{ đồng},$$
$$r_e = \frac{D_1}{P_0} + g = \frac{8.400}{84.000} + 5\% = 10\% + 5\% = 15\%/\text{năm}.$$
Bẫy B ($14{,}52\%$) quên nhân $(1+g)$ vào $D_0$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q12",
        num: 12,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Hai trái phiếu có cùng mệnh giá, cùng lãi suất coupon, và phương thức trả lãi; chỉ khác kỳ hạn. Nếu tỷ lệ sinh lời yêu cầu ở mức thấp hơn lãi suất coupon; thì giá của 2 trái phiếu này sẽ như thế nào với nhau?",
        options: {
          A: "Bằng nhau",
          B: "Trái phiếu có kỳ hạn dài hơn sẽ có giá cao hơn",
          C: "Trái phiếu có kỳ hạn ngắn hơn sẽ có giá cao hơn",
          D: "Không có cơ sở để so sánh"
        },
        answer: "B",
        explanation: String.raw`Khi tỷ lệ sinh lời yêu cầu $r$ nhỏ hơn lãi suất coupon $c$, cả hai trái phiếu đều giao dịch ở mức phụ trội ($P > M$). Ở mỗi năm tăng thêm của kỳ hạn, trái chủ nhận được dòng tiền coupon $c \cdot M$ cao hơn mức lãi thị trường $r \cdot M$, tạo ra phần hiện giá dương cộng thêm; do đó trái phiếu có kỳ hạn dài hơn sẽ có giá cao hơn.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q13",
        num: 13,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Khi trái phiếu đang giao dịch với giá bằng với mệnh giá (at par), nghĩa là:",
        options: {
          A: "Lãi suất coupon thấp hơn YTM",
          B: "Lãi suất coupon bằng với YTM",
          C: "Lãi suất coupon cao hơn YTM",
          D: "Tất cả các ý trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Theo nguyên lý định giá trái phiếu: giá bằng mệnh giá ($P = M$, at par) khi và chỉ khi lãi suất coupon bằng với lợi suất đáo hạn yêu cầu ($\text{Coupon rate} = \text{YTM}$). Khi $\text{YTM} > \text{Coupon}$ thì trái phiếu giao dịch chiết khấu ($P < M$); khi $\text{YTM} < \text{Coupon}$ thì giao dịch phụ trội ($P > M$).`,
        sourceCorrection: "Đáp án gốc PDF bị lỗi đánh máy ghi A (Lãi suất coupon thấp hơn YTM); thực tế phải là B (Lãi suất coupon bằng với YTM) khi giá trái phiếu bằng mệnh giá."
      },
      {
        id: "bonus6-q14",
        num: 14,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Giả sử cùng xem xét một trái phiếu kỳ hạn 10 năm và một trái phiếu vĩnh cửu có cùng khoản trả lãi 0,5 triệu đồng/năm với tỷ suất sinh lời yêu cầu là 8%/năm. Chứng khoán nào có giá cao hơn?",
        options: {
          A: "Trái phiếu kỳ hạn",
          B: "Trái phiếu vĩnh cửu",
          C: "Chúng có cùng giá",
          D: "Không đủ thông tin để kết luận"
        },
        answer: "D",
        explanation: String.raw`Giá trái phiếu vĩnh cửu là $P_{\infty} = \frac{0{,}5}{0{,}08} = 6{,}25$ triệu đồng. Với trái phiếu kỳ hạn 10 năm, giá bằng hiện giá 10 kỳ lãi cộng hiện giá mệnh giá $M$ hoàn trả ở năm 10:
$$P_{10} = 0{,}5 \times \frac{1 - (1{,}08)^{-10}}{0{,}08} + \frac{M}{(1{,}08)^{10}} = 3{,}355 + 0{,}4632\,M.$$
Nếu $M > 6{,}25$ triệu đồng (chẳng hạn $M = 10$ triệu đồng) thì $P_{10} = 7{,}99 > P_{\infty}$; nếu $M = 6{,}25$ triệu thì $P_{10} = P_{\infty}$; nếu $M < 6{,}25$ triệu thì $P_{10} < P_{\infty}$. Vì đề không cho biết mệnh giá $M$ của trái phiếu kỳ hạn 10 năm nên chưa đủ thông tin để kết luận.`,
        sourceCorrection: "Đáp án gốc PDF ghi B (Trái phiếu vĩnh cửu) do nhầm trái phiếu kỳ hạn 10 năm như chuỗi niên kim chỉ trả lãi 3,355 triệu đồng mà bỏ qua mệnh giá hoàn trái năm 10. Vì đề không nêu mệnh giá M của trái phiếu 10 năm nên đáp án chính xác về mặt toán tài chính là D (Không đủ thông tin để kết luận)."
      },
      {
        id: "bonus6-q15",
        num: 15,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Một cổ phiếu có giá hiện hành 159.000 đồng, tỷ lệ tăng trưởng cổ tức ổn định 6%/năm. Nếu tỷ lệ sinh lời yêu cầu 10%/năm, thì cổ tức chia năm vừa qua của cổ phiếu này là bao nhiêu?",
        options: {
          A: "24.000 đồng",
          B: "6.360 đồng",
          C: "6.000 đồng",
          D: "1.500 đồng"
        },
        answer: "C",
        explanation: String.raw`Từ công thức Gordon $P_0 = \frac{D_1}{r - g}$, ta suy ra cổ tức kỳ vọng năm tới:
$$D_1 = P_0 \times (r - g) = 159.000 \times (10\% - 6\%) = 6.360\text{ đồng}.$$
Đề hỏi cổ tức chia năm vừa qua ($D_0$), nên:
$$D_0 = \frac{D_1}{1 + g} = \frac{6.360}{1{,}06} = 6.000\text{ đồng}.$$
Bẫy B ($6.360$ đồng) là $D_1$, không phải $D_0$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q16",
        num: 16,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Hai trái phiếu có cùng mệnh giá, cùng kỳ hạn, cùng lãi suất coupon và tỷ lệ sinh lời yêu cầu; chỉ khác nhau về phương thức trả lãi: một TP trả lãi hàng năm; một TP trả lãi bán niên. Giá của 2 trái phiếu này sẽ như thế nào với nhau?",
        options: {
          A: "Trái phiếu trả lãi bán niên có giá thấp hơn",
          B: "Trái phiếu trả lãi hàng năm có giá thấp hơn",
          C: "Có giá bằng nhau vì chúng có cùng mệnh giá, cùng kỳ hạn và cùng lãi suất coupon.",
          D: "Tùy thuộc vào tỷ lệ sinh lời yêu cầu lớn hơn hay nhỏ hơn lãi suất coupon"
        },
        answer: "B",
        explanation: String.raw`Theo chuẩn mực lãi suất sinh lời hiệu dụng năm giống nhau ($r_{\text{eff}}$ bằng nhau, do đó lãi suất chiết khấu 6 tháng là $(1+r_{\text{eff}})^{1/2}-1$), việc nhận một nửa tiền lãi sớm hơn 6 tháng ở giữa mỗi năm làm tăng hiện giá dòng tiền. Do đó trái phiếu trả lãi bán niên có giá cao hơn, tức trái phiếu trả lãi hàng năm có giá thấp hơn (B). (Lưu ý học thuật: nếu đề hiểu tỷ lệ sinh lời yêu cầu là lãi suất danh nghĩa APR chia đôi mỗi kỳ thì kết quả mới phụ thuộc vào tương quan giữa APR và lãi suất coupon.)`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q17",
        num: 17,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Một cổ phiếu công ty có dòng cổ tức chia đều đặn hàng năm là 21.000 đồng. Nếu lãi suất thị trường là 14%/năm, thì giá cổ phiếu này là bao nhiêu?",
        options: {
          A: "49.000 đồng/CP",
          B: "150.000 đồng/CP",
          C: "24.000 đồng/CP",
          D: "171.000 đồng/CP"
        },
        answer: "B",
        explanation: String.raw`Cổ tức đều đặn vô hạn (tốc độ tăng trưởng $g = 0$) được định giá theo dòng tiền đều vĩnh cửu:
$$P_0 = \frac{D}{r} = \frac{21.000}{0{,}14} = 150.000\text{ đồng/CP}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q18",
        num: 18,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Khi các dự án đầu tư của công ty mang lại lợi nhuận cao hơn so với yêu cầu của thị trường, giá cổ phiếu của công ty sẽ ra sao khi tỷ lệ thu nhập giữ lại để tái đầu tư thay đổi?",
        options: {
          A: "Không bị ảnh hưởng",
          B: "Thay đổi",
          C: "Không thể xác định được",
          D: "Các câu trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Khi tỷ suất sinh lời dự án mới của công ty cao hơn tỷ suất sinh lời yêu cầu của thị trường ($\text{ROE} > r$), việc giữ lại lợi nhuận tái đầu tư tạo ra NPV dương (PVGO tăng). Vì vậy khi thay đổi tỷ lệ giữ lại lợi nhuận, giá trị cổ phiếu $P_0 = \frac{E_1(1-b)}{r - b \cdot \text{ROE}}$ sẽ thay đổi (cụ thể tăng theo tỷ lệ giữ lại $b$).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q19",
        num: 19,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Nếu trái phiếu có lãi suất coupon là 5%/năm, giá trái phiếu được giao dịch cao hơn mệnh giá (at premium) thì tỷ suất sinh lời hiện tại (current yield) sẽ:",
        options: {
          A: "Cao hơn 5%",
          B: "Thấp hơn 5%",
          C: "Bằng với 5%",
          D: "Không đủ thông tin để kết luận"
        },
        answer: "B",
        explanation: String.raw`Tỷ suất sinh lời hiện tại được định nghĩa là $\text{Current Yield} = \frac{C}{P_0}$, trong khi lãi suất coupon là $c = \frac{C}{M}$. Vì trái phiếu giao dịch cao hơn mệnh giá ($P_0 > M$) nên $\frac{C}{P_0} < \frac{C}{M} = 5\%$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q20",
        num: 20,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Cổ phiếu mệnh giá 10.000 đồng, được mua với giá 15.000 đồng. Tốc độ tăng trưởng cổ tức 10%/năm. Tỷ lệ sinh lời yêu cầu 12%. Cổ tức chia từng năm trên mỗi CP là:",
        options: {
          A: "1.000 đồng",
          B: "1.800 đồng",
          C: "1.200 đồng",
          D: "Các câu trên đều sai."
        },
        answer: "D",
        explanation: String.raw`Từ mô hình Gordon $P_0 = \frac{D_1}{r - g}$ với $P_0 = 15.000$ đồng, $r = 12\%$, $g = 10\%$, ta tính được cổ tức năm tới $D_1 = 15.000 \times (12\% - 10\%) = 300$ đồng/CP (và cổ tức năm vừa qua $D_0 = 300 / 1{,}10 = 272{,}73$ đồng/CP). Cả hai giá trị đều không trùng với A, B hay C nên chọn D.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q21",
        num: 21,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Công ty SCA chia cổ tức năm vừa qua 3.000 đồng/CP. Cổ tức tăng trưởng 5%/năm. Nếu công ty phát hành thêm cổ phần mới với giá 45.000 đồng/CP; thì chi phí sử dụng nguồn tài trợ này là?",
        options: {
          A: "13%",
          B: "11%",
          C: "12%",
          D: "11,67%"
        },
        answer: "C",
        explanation: String.raw`Áp dụng mô hình Gordon với $D_0 = 3.000$ đồng, $g = 5\%$, giá phát hành $P_0 = 45.000$ đồng (không nêu chi phí phát hành riêng):
$$D_1 = 3.000 \times 1{,}05 = 3.150\text{ đồng},$$
$$r_e = \frac{D_1}{P_0} + g = \frac{3.150}{45.000} + 5\% = 7\% + 5\% = 12\%.$$
Bẫy D ($11{,}67\%$) do lấy nhầm $D_0$ thay cho $D_1$.`,
        sourceCorrection: "Đề nguồn PDF chỉ có 3 phương án A–C; hệ thống đã bổ sung phương án nhiễu D (11,67%) để đủ 4 lựa chọn chuẩn A–D (đáp án đúng giữ nguyên là C)."
      },
      {
        id: "bonus6-q22",
        num: 22,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Công ty Mỹ Á bán xe trả góp trong 6 tháng kế tiếp, vào cuối mỗi tháng, số tiền góp 4 triệu đồng/lần. Kỳ trả đầu tiên là 1 tháng sau khi nhận xe. Tính lãi suất (tháng) của giao dịch trả góp này. Biết giá mua xe trả tiền ngay là 20 triệu đồng.",
        options: {
          A: "1,41 %/tháng",
          B: "5,47 %/tháng",
          C: "12,98 %/tháng",
          D: "3,33 %/tháng"
        },
        answer: "B",
        explanation: String.raw`Phương trình hiện giá chuỗi niên kim cuối kỳ 6 tháng với $\text{PV} = 20$ triệu đồng và $\text{PMT} = 4$ triệu đồng/tháng:
$$20 = 4 \times \frac{1 - (1 + r)^{-6}}{r} \iff \frac{1 - (1 + r)^{-6}}{r} = 5.$$
Thử hoặc giải nội suy/Newton cho kết quả $r \approx 5{,}4718\% \approx 5{,}47\%/\text{tháng}$ (kiểm chứng: $4 \times \frac{1 - 1{,}054718^{-6}}{0{,}054718} = 20{,}00$ triệu đồng).`,
        sourceCorrection: "Đề nguồn PDF chỉ có 3 phương án A–C; hệ thống đã bổ sung phương án nhiễu D (3,33 %/tháng, bẫy tính lãi đơn) để đủ 4 lựa chọn chuẩn A–D (đáp án đúng giữ nguyên là B)."
      },
      {
        id: "bonus6-q23",
        num: 23,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Chọn phát biểu đúng về mối quan hệ giữa mệnh giá trái phiếu (M), thị giá trái phiếu (P), lãi suất coupon (r) và lãi suất chiết khấu ($r_d$)?",
        options: {
          A: "$r_d > r \\Rightarrow P < M$",
          B: "$r_d > r \\Rightarrow P > M$",
          C: "$r_d > r \\Rightarrow P = M$",
          D: "$r_d < r \\Rightarrow P < M$"
        },
        answer: "A",
        explanation: String.raw`Khi lãi suất chiết khấu (YTM) $r_d$ lớn hơn lãi suất coupon $r$, trái phiếu trở nên kém hấp dẫn hơn so với mặt bằng lãi suất thị trường nên phải bán ở mức giá chiết khấu thấp hơn mệnh giá ($P < M$).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q24",
        num: 24,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Trái phiếu A: Trái phiếu chiết khấu có kỳ hạn 2 năm, trả 200 triệu đồng khi đáo hạn; Trái phiếu B: Trái phiếu chiết khấu có kỳ hạn 1 năm, trả 10 triệu đồng khi đáo hạn; Trái phiếu C: Trái phiếu chiết khấu có kỳ hạn 2 năm, trả 10 triệu đồng khi đáo hạn; Trái phiếu D: Trái phiếu kỳ hạn 2 năm, trả lãi định kỳ theo năm, lãi suất coupon 5%/năm, mệnh giá 200 triệu đồng. Nếu kết hợp 3 trái phiếu A, B, C để tạo thành một danh mục đầu tư ABC và lợi suất đáo hạn YTM (yield to maturity) là như nhau đối với cả bốn trái phiếu; thì điều nào sau đây là đúng.",
        options: {
          A: "Giá của ABC > Giá của D",
          B: "Giá của ABC = Giá của D",
          C: "Giá của ABC < Giá của D",
          D: "Không thể xác định được"
        },
        answer: "B",
        explanation: String.raw`Trái phiếu D trả lãi năm $1$ là $5\% \times 200 = 10$ triệu đồng, và năm $2$ là $200 + 10 = 210$ triệu đồng. Danh mục ABC nhận $10$ triệu ở năm $1$ (từ B) và $200 + 10 = 210$ triệu ở năm $2$ (từ A và C). Vì hai dòng tiền đồng nhất ở mọi thời điểm và chiết khấu cùng YTM nên $\text{Giá của ABC} = \text{Giá của D}$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q25",
        num: 25,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Một cổ phiếu ưu tiên mệnh giá 10.000 đồng. Được chia cổ tức 15%/năm. Nếu tỷ lệ sinh lời yêu cầu là 10%/năm, thì giá trị hợp lý của cổ phiếu này là:",
        options: {
          A: "15.000 đồng",
          B: "11.000 đồng",
          C: "10.000 đồng",
          D: "66.667 đồng"
        },
        answer: "A",
        explanation: String.raw`Cổ tức cổ phần ưu đãi mỗi năm: $D_p = 10.000 \times 15\% = 1.500$ đồng. Giá trị hợp lý của cổ phiếu ưu đãi:
$$P_0 = \frac{D_p}{r_p} = \frac{1.500}{0{,}10} = 15.000\text{ đồng}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q26",
        num: 26,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Khi trái phiếu đang giao dịch với giá cao hơn mệnh giá (at premium), nghĩa là:",
        options: {
          A: "Lãi suất coupon thấp hơn YTM",
          B: "Lãi suất coupon bằng với YTM",
          C: "Lãi suất coupon cao hơn YTM",
          D: "Tất cả các ý trên đều sai"
        },
        answer: "C",
        explanation: String.raw`Trái phiếu giao dịch cao hơn mệnh giá (at premium, $P > M$) khi lãi suất coupon trả cho trái chủ cao hơn mức lợi suất đáo hạn YTM mà thị trường yêu cầu ($\text{Coupon} > \text{YTM}$).`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q27",
        num: 27,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Tỷ suất sinh lợi yêu cầu của cổ đông thường cao hơn của trái chủ do:",
        options: {
          A: "Cổ phiếu thường được bán với giá thấp hơn trái phiếu",
          B: "Đầu tư vào cổ phiếu có rủi ro hơn đầu tư vào trái phiếu",
          C: "Do trái chủ không được tham gia đại hội đồng cổ đông hàng năm",
          D: "Do cổ đông là người am hiểu lĩnh vực đầu tư hơn trái chủ"
        },
        answer: "B",
        explanation: String.raw`Cổ đông thường là chủ sở hữu cuối cùng (residual claimant): cổ tức không cố định và chỉ được thanh toán sau khi doanh nghiệp đã trả đủ nợ gốc và lãi cho trái chủ. Rủi ro cao hơn đòi hỏi phần bù rủi ro cao hơn, do đó $r_E > r_D$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q28",
        num: 28,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Khi trái phiếu đang giao dịch với giá thấp hơn mệnh giá (at discount), nghĩa là:",
        options: {
          A: "Lãi suất coupon thấp hơn YTM",
          B: "Lãi suất coupon bằng với YTM",
          C: "Lãi suất coupon cao hơn YTM",
          D: "Tất cả các ý trên đều sai"
        },
        answer: "A",
        explanation: String.raw`Khi lãi suất coupon thấp hơn YTM yêu cầu của thị trường, nhà đầu tư chỉ chấp nhận mua trái phiếu với mức giá chiết khấu thấp hơn mệnh giá ($P < M$) để phần chênh lệch vốn khi đáo hạn bù đắp cho lãi coupon thấp.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q29",
        num: 29,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Trái phiếu công ty Hoàn Hảo có mệnh giá 20 triệu đồng; đáo hạn sau 3 năm, lãi suất coupon 10%/năm, trả lãi năm. Nếu tỷ lệ sinh lời cần thiết là 15%/năm, thì giá trị hợp lý của trái phiếu là:",
        options: {
          A: "17,717 triệu đồng",
          B: "22,487 triệu đồng",
          C: "20 triệu đồng",
          D: "18,374 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Tiền lãi coupon mỗi năm $C = 20 \times 10\% = 2$ triệu đồng, chiết khấu theo $r = 15\%/\text{năm}$ trong $n = 3$ năm:
$$P_0 = 2 \times \frac{1 - (1{,}15)^{-3}}{0{,}15} + \frac{20}{(1{,}15)^3} = 4{,}5665 + 13{,}1503 = 17{,}7168 \approx 17{,}717\text{ triệu đồng}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q30",
        num: 30,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Chọn mệnh đề đúng trong các mệnh đề sau đây:",
        options: {
          A: "Lãi suất coupon của trái phiếu sẽ cố định trong suốt kỳ hạn của trái phiếu",
          B: "Thu nhập từ trái phiếu của trái chủ luôn cố định, không bị thị trường tác động",
          C: "Lãi coupon của trái phiếu bằng với mệnh giá trái phiếu.",
          D: "Tất cả trái chủ đều được nhận lãi khi đến hạn."
        },
        answer: "A",
        explanation: String.raw`Đối với trái phiếu thông thường có lãi suất cố định, lãi suất coupon ghi trên trái phiếu được ấn định cố định ngay khi phát hành và không thay đổi suốt kỳ hạn (khác với lợi suất thị trường YTM biến động theo lãi suất thị trường). B sai vì tổng tỷ suất sinh lời thực tế chịu biến động giá thị trường; C sai vì tiền lãi là coupon $\times$ mệnh giá; D sai vì có trái phiếu trả lãi định kỳ và cũng có rủi ro vỡ nợ.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q31",
        num: 31,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Tính toán",
        question: "Nhà đầu tư mua 1.000 cổ phiếu với giá 33.920.000 đồng. Cuối năm vừa qua, cổ phiếu này được chia cổ tức 4.000 đồng/CP. Tốc độ tăng trưởng cổ tức dự kiến 6%/năm. Tỷ suất sinh lời của nhà đầu tư là bao nhiêu?",
        options: {
          A: "17,8%/năm",
          B: "18,50%/năm",
          C: "12,5%/năm",
          D: "5,5%/năm"
        },
        answer: "B",
        explanation: String.raw`Giá mua mỗi cổ phiếu là $P_0 = \frac{33.920.000}{1.000} = 33.920$ đồng. Cổ tức kỳ vọng năm tới $D_1 = D_0(1+g) = 4.000 \times 1{,}06 = 4.240$ đồng. Tỷ suất sinh lời kỳ vọng:
$$r = \frac{D_1}{P_0} + g = \frac{4.240}{33.920} + 6\% = 12{,}50\% + 6\% = 18{,}50\%/\text{năm}.$$
Bẫy A ($17{,}8\%$) quên nhân $(1+g)$ vào $D_0$.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q32",
        num: 32,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Một trái phiếu có mệnh giá 20 triệu đồng. Nếu YTM (Yield To Maturity) của trái phiếu cao hơn lãi suất coupon, chứng tỏ nhà đầu tư mua trái phiếu với giá:",
        options: {
          A: "Bằng lãi suất danh nghĩa",
          B: "Bằng 20 triệu đồng",
          C: "Thấp hơn 20 triệu đồng",
          D: "Cao hơn 20 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Khi $\text{YTM} > \text{Lãi suất coupon}$, trái phiếu giao dịch ở mức giá chiết khấu (at discount), nghĩa là giá mua phải thấp hơn mệnh giá 20 triệu đồng.`,
        sourceCorrection: null
      },
      {
        id: "bonus6-q33",
        num: 33,
        chapterId: "bonus-valuation",
        chapterLabel: "Mở rộng — Định giá TP/CP",
        type: "Lý thuyết",
        question: "Khi các dự án đầu tư của công ty mang lại tỷ suất lợi nhuận bằng với tỷ lệ vốn hóa thị trường, những thay đổi trong tỷ lệ thu nhập giữ lại để tái đầu tư sẽ tác động, làm giá cổ phiếu của công ty ……..",
        options: {
          A: "Không bị ảnh hưởng",
          B: "Tăng",
          C: "Giảm",
          D: "Không thể xác định được"
        },
        answer: "A",
        explanation: String.raw`Khi tỷ suất sinh lời tái đầu tư bằng tỷ lệ vốn hóa thị trường ($\text{ROE} = r$), mọi dự án giữ lại chỉ có $\text{NPV} = 0$:
$$P_0 = \frac{E_1(1-b)}{r - b \cdot r} = \frac{E_1(1-b)}{r(1-b)} = \frac{E_1}{r}.$$
Biến $b$ triệt tiêu hoàn toàn, nên thay đổi tỷ lệ lợi nhuận giữ lại không làm thay đổi giá cổ phiếu.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-bonus-7",
    title: "Đề Mở rộng 7 — Rủi ro, CAPM & WACC",
    subtitle: "49 câu trắc nghiệm Rủi ro – Lợi nhuận, Danh mục, CAPM & WACC (Ngân hàng Mở rộng)",
    category: "bonus",
    badge: "Mở rộng",
    durationMinutes: 75,
    sourceNote: "Nguồn: Ngân hàng 240 câu TCDN (Phần Mở rộng — đã kiểm chứng & hiệu đính)",
    questions: [
      {
        id: "bonus7-q1",
        num: 1,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây được xem là đúng:",
        options: {
          A: "Rủi ro của cổ phiếu càng cao thì tỷ lệ sinh lời đòi hỏi của cổ phiếu càng cao",
          B: "Rủi ro phi hệ thống của cổ phiếu càng cao thì tỷ lệ sinh lời đòi hỏi của cổ phiếu càng cao",
          C: "Rủi ro hệ thống của cổ phiếu càng cao thì tỷ lệ sinh lời đòi hỏi của cổ phiếu càng cao",
          D: "Rủi ro tài chính của cổ phiếu càng cao thì tỷ lệ sinh lời đòi hỏi của cổ phiếu càng cao"
        },
        answer: "C",
        explanation: String.raw`Theo mô hình CAPM, rủi ro phi hệ thống có thể bị triệt tiêu thông qua đa dạng hóa danh mục nên thị trường không trả phần bù cho rủi ro này. Chỉ có rủi ro hệ thống (đo bằng $\beta$) mới quyết định tỷ suất sinh lời đòi hỏi của cổ phiếu: $E(R_i) = R_f + \beta_i (E(R_m) - R_f)$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q2",
        num: 2,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Rủi ro được hiểu là:",
        options: {
          A: "Khả năng xuất hiện các sự kiện không mong đợi gây ra tổn hại hoặc tổn thương",
          B: "Khả năng tỷ suất sinh lời của khoản đầu tư bị âm hoặc thấp hơn kỳ vọng",
          C: "Là sự không chắc chắn của tỷ suất sinh lời kỳ vọng",
          D: "Tất cả đều đúng"
        },
        answer: "D",
        explanation: String.raw`Trong tài chính, rủi ro phản ánh sự bất định (biến thiên) của kết quả thực tế so với kỳ vọng, bao gồm khả năng phát sinh biến cố bất lợi hoặc tỷ suất sinh lời thấp hơn kỳ vọng/âm. Cả A, B, C đều diễn đạt các khía cạnh đúng của khái niệm rủi ro.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q3",
        num: 3,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Nếu kết hợp một danh mục đầu tư gồm 2 tài sản tài chính, lợi ích của việc đa dạng hóa sẽ đạt được khi:",
        options: {
          A: "Hệ số tương quan tỷ suất sinh lời giữa 2 tài sản tài chính này nhỏ hơn 1",
          B: "Hệ số tương quan tỷ suất sinh lời giữa 2 tài sản tài chính này bằng 1",
          C: "Hệ số tương quan tỷ suất sinh lời giữa 2 tài sản tài chính này lớn hơn 1",
          D: "Các nhận định trên đều sai"
        },
        answer: "A",
        explanation: String.raw`Phương sai danh mục 2 tài sản là $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1 w_2 \rho_{12}\sigma_1\sigma_2$. Khi $\rho_{12} = 1$, $\sigma_p = w_1\sigma_1 + w_2\sigma_2$ (không có lợi ích giảm rủi ro). Chỉ cần $\rho_{12} < 1$ (trong đoạn $[-1, 1)$), $\sigma_p < w_1\sigma_1 + w_2\sigma_2$ nên đạt được lợi ích đa dạng hóa.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q4",
        num: 4,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Giá trị công ty là 800 tỷ đồng; trong đó 65% là vốn chủ sở hữu, chi phí vốn 14%/năm. Nếu WACC = 12,32% thì chi phí nợ trước thuế là bao nhiêu. Biết thuế suất thuế TNDN 20%",
        options: {
          A: "8%/năm",
          B: "10%/năm",
          C: "11,5%/năm",
          D: "13,5%/năm"
        },
        answer: "C",
        explanation: String.raw`Tỷ trọng vốn chủ sở hữu $w_E = 65\%$, nên tỷ trọng nợ $w_D = 1 - 65\% = 35\%$. Áp dụng công thức $\text{WACC} = w_E R_E + w_D R_D (1 - T_C)$:
$$12{,}32\% = 0{,}65 \times 14\% + 0{,}35 \times R_D \times (1 - 0{,}20) = 9{,}10\% + 0{,}28\,R_D,$$
$$\Rightarrow R_D = \frac{12{,}32\% - 9{,}10\%}{0{,}28} = \frac{3{,}22\%}{0{,}28} = 11{,}50\%/\text{năm}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q5",
        num: 5,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Nếu đồng phương sai tỷ suất sinh lời của hai chứng khoán A và B, có giá trị âm; thì:",
        options: {
          A: "Tỷ suất sinh lời của A và B đều âm",
          B: "Tỷ suất sinh lời của A và B không có mối quan hệ với nhau",
          C: "Tỷ suất sinh lời của A và B có sự biến động cùng chiều.",
          D: "Tỷ suất sinh lời của A và B có sự biến động ngược chiều nhau."
        },
        answer: "D",
        explanation: String.raw`Khi $\text{Cov}(R_A, R_B) < 0$, tỷ suất sinh lời của A có xu hướng cao hơn kỳ vọng khi B thấp hơn kỳ vọng và ngược lại, tức hai chứng khoán biến động ngược chiều nhau.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q6",
        num: 6,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Một danh mục đầu tư gồm 2 tài sản A và B. Đồng phương sai tỷ suất lời của (A & B) là 0,8%. Hệ số tương quan tỷ suất sinh lời của (A&B) là 0,8. Nếu độ lệch chuẩn tỷ suất sinh lời của A là 20%, thì độ lệch chuẩn của B là bao nhiêu?",
        options: {
          A: "5%",
          B: "10%",
          C: "12,8%",
          D: "20%"
        },
        answer: "A",
        explanation: String.raw`Chú ý đơn vị đồng phương sai $0{,}8\% = 0{,}008$ (theo quy ước ký hiệu số thập phân ở các bài tập trắc nghiệm Việt Nam). Áp dụng công thức $\text{Cov}(R_A, R_B) = \rho_{AB}\,\sigma_A\,\sigma_B$:
$$\sigma_B = \frac{\text{Cov}(R_A, R_B)}{\rho_{AB}\,\sigma_A} = \frac{0{,}008}{0{,}8 \times 0{,}20} = \frac{0{,}008}{0{,}16} = 0{,}05 = 5\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q7",
        num: 7,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Theo CAPM, khi một tài sản có rủi ro hệ thống bằng rủi ro của danh mục thị trường thì tài sản đó có:",
        options: {
          A: "$\\beta = 0$",
          B: "$\\beta = 1$",
          C: "$\\beta > 1$",
          D: "$\\beta < 1$"
        },
        answer: "B",
        explanation: String.raw`Danh mục thị trường có hệ số $\beta_m = 1$ (làm chuẩn đo rủi ro hệ thống). Tài sản có mức rủi ro hệ thống ngang bằng danh mục thị trường sẽ có $\beta = 1$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q8",
        num: 8,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty A có chi phí sử dụng nợ trước thuế là 10%; chi phí vốn chủ sở hữu là 15%; chi phí sử dụng vốn bình quân là 13,25%. Tính tỷ trọng của vốn chủ sở hữu. Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "75%",
          B: "25%",
          C: "81%",
          D: "65%"
        },
        answer: "A",
        explanation: String.raw`Chi phí nợ sau thuế là $R_D(1 - T_C) = 10\% \times (1 - 0{,}20) = 8\%$. Gọi $w_E$ là tỷ trọng vốn chủ sở hữu ($w_D = 1 - w_E$):
$$13{,}25\% = w_E \times 15\% + (1 - w_E) \times 8\% = 8\% + 7\%\,w_E,$$
$$\Rightarrow w_E = \frac{13{,}25\% - 8\%}{7\%} = \frac{5{,}25\%}{7\%} = 75\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q9",
        num: 9,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty phát hành trái phiếu có mệnh giá 100 triệu đồng, kỳ hạn 2 năm, lãi suất 10%/năm, trả lãi trước; hoàn vốn khi đáo hạn. Tính chi phí sử dụng nợ sau thuế. Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "8%",
          B: "15,4%",
          C: "11,80%",
          D: "9,44%"
        },
        answer: "D",
        explanation: String.raw`Tiền lãi 2 năm trả trước ngay khi phát hành là $100 \times 10\% \times 2 = 20$ triệu đồng, nên số tiền ròng doanh nghiệp thực nhận ở $t=0$ là $100 - 20 = 80$ triệu đồng và phải trả $100$ triệu đồng ở $t=2$. Chi phí nợ trước thuế:
$$80(1 + R_D)^2 = 100 \Rightarrow R_D = \sqrt{\frac{100}{80}} - 1 = 11{,}8034\%/\text{năm}.$$
Chi phí sử dụng nợ sau thuế:
$$R_D(1 - T_C) = 11{,}8034\% \times (1 - 0{,}20) = 9{,}4427\% \approx 9{,}44\%.$$
Bẫy C ($11{,}80\%$) là chi phí nợ trước thuế.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q10",
        num: 10,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Tài sản A có hệ số $\\beta$ bằng 0,8 và tỷ suất sinh lời mong đợi 13%. Nếu lãi suất phi rủi ro là 5%; theo CAPM, điều nào sau đây đúng:",
        options: {
          A: "Mức bù rủi ro của tài sản A cao hơn mức bù rủi ro của danh mục thị trường",
          B: "Mức đền bù rủi ro của tài sản A là 13%",
          C: "Tỷ suất sinh lời của danh mục thị trường là 15%",
          D: "Tỷ suất sinh lời mong đợi của tài sản A chỉ bằng 80% tỷ suất sinh lời của danh mục thị trường"
        },
        answer: "C",
        explanation: String.raw`Áp dụng mô hình CAPM: $E(R_A) = R_f + \beta_A (E(R_m) - R_f)$:
$$13\% = 5\% + 0{,}8 \times (E(R_m) - 5\%) \Rightarrow E(R_m) - 5\% = \frac{8\%}{0{,}8} = 10\% \Rightarrow E(R_m) = 15\%.$$
Mức bù rủi ro của A là $13\% - 5\% = 8\%$, nhỏ hơn mức bù rủi ro thị trường ($10\%$), nên A, B và D đều sai.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q11",
        num: 11,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Khi doanh nghiệp thực hiện dự án có mức rủi ro bằng với rủi ro hoạt động hiện tại của doanh nghiệp; thì chi phí sử dụng vốn của dự án thường được xác định bằng chỉ tiêu nào?",
        options: {
          A: "WACC của doanh nghiệp",
          B: "Chi phí vốn chủ sở hữu",
          C: "Chi phí sử dụng nợ trước thuế",
          D: "Chi phí sử dụng nợ sau thuế"
        },
        answer: "A",
        explanation: String.raw`WACC của doanh nghiệp phản ánh mức rủi ro trung bình của tài sản và hoạt động hiện hữu. Chỉ khi dự án mới có mức rủi ro tương đương rủi ro hoạt động hiện tại (và giữ cơ cấu vốn mục tiêu), WACC mới là suất chiết khấu hợp lý của dự án.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q12",
        num: 12,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Những chỉ tiêu nào không phải là thước đo mức độ rủi ro của khoản đầu tư?",
        options: {
          A: "Phương sai tỷ suất sinh lời.",
          B: "Độ lệch chuẩn của tỷ suất sinh lời.",
          C: "Hệ số biến thiên của tỷ suất sinh lời",
          D: "Tỷ suất sinh lời trên doanh thu"
        },
        answer: "D",
        explanation: String.raw`Phương sai ($\sigma^2$), độ lệch chuẩn ($\sigma$) và hệ số biến thiên ($\text{CV} = \sigma / E(R)$) là các thước đo độ phân tán/rủi ro của tỷ suất sinh lời. Tỷ suất sinh lời trên doanh thu (ROS) là chỉ tiêu đo lường khả năng sinh lời, không phải thước đo rủi ro.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q13",
        num: 13,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty phát hành trái phiếu mệnh giá 20 triệu đồng, kỳ hạn 6 năm, lãi suất 10%/năm, trả lãi và vốn khi đáo hạn. Giá phát hành thuần 19,6 triệu đồng. Tính chi phí sử dụng nợ trước thuế. Biết thuế suất TNDN 20%.",
        options: {
          A: "9,06%",
          B: "10,06%",
          C: "8,51%",
          D: "6,81%"
        },
        answer: "C",
        explanation: String.raw`Theo quy ước trái phiếu trả gốc và lãi đơn một lần khi đáo hạn tại UEH, tổng số tiền doanh nghiệp trả ở cuối năm 6 là:
$$FV_6 = 20 \times (1 + 6 \times 10\%) = 32\text{ triệu đồng}.$$
Với giá phát hành thuần thu về ở $t=0$ là $19{,}6$ triệu đồng, chi phí sử dụng nợ trước thuế $R_D$ thỏa:
$$19{,}6(1 + R_D)^6 = 32 \Rightarrow R_D = \left(\frac{32}{19{,}6}\right)^{1/6} - 1 = 8{,}5105\% \approx 8{,}51\%.$$
Bẫy D ($6{,}81\%$) là chi phí nợ sau thuế ($8{,}51\% \times 0{,}8$).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q14",
        num: 14,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Bạn mua cổ phiếu FPT giá 22.000 đồng. Sau 1 năm được chia cổ tức 2.500 đồng và giá cổ phiếu lúc này là 24.000 đồng. Tỷ suất sinh lời của khoản đầu tư này sau 1 năm là?",
        options: {
          A: "9,09%",
          B: "20,45%",
          C: "22,5%",
          D: "11,36%"
        },
        answer: "B",
        explanation: String.raw`Tổng tỷ suất sinh lời gồm tỷ suất cổ tức và tỷ suất lãi vốn:
$$R = \frac{D_1 + (P_1 - P_0)}{P_0} = \frac{2.500 + (24.000 - 22.000)}{22.000} = \frac{4.500}{22.000} = 20{,}4545\% \approx 20{,}45\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q15",
        num: 15,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Doanh nghiệp phát hành trái phiếu có lãi suất coupon và kỳ hạn cụ thể. Nếu giá phát hành thuần thấp hơn mệnh giá, thì chi phí sử dụng nợ từ nguồn này sẽ như thế nào?",
        options: {
          A: "Cao hơn lãi suất coupon của trái phiếu",
          B: "Bằng với lãi suất coupon của trái phiếu",
          C: "Thấp hơn lãi suất coupon của trái phiếu",
          D: "Không có mối quan hệ giữa lãi suất coupon với chi phí sử dụng nợ."
        },
        answer: "A",
        explanation: String.raw`Khi giá phát hành thuần thấp hơn mệnh giá (do chiết khấu phát hành hoặc trừ chi phí phát hành), doanh nghiệp nhận được ít tiền hơn ở $t=0$ nhưng vẫn phải trả coupon theo mệnh giá và hoàn trả đủ mệnh giá khi đáo hạn, nên chi phí sử dụng nợ trước thuế $R_D$ cao hơn lãi suất coupon.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q16",
        num: 16,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Nội dung nào sau đây là phù hợp khi lãi suất phi rủi ro giảm do việc nới lỏng chính sách tiền tệ trong nền kinh tế",
        options: {
          A: "Tỷ suất sinh lời yêu cầu trung bình đối với cổ phiếu được nắm giữ sẽ giảm",
          B: "Rủi ro đối với cổ phiếu được nắm giữ sẽ giảm",
          C: "a và b đúng",
          D: "a và b sai"
        },
        answer: "A",
        explanation: String.raw`Theo mô hình CAPM $E(R_i) = R_f + \beta_i (E(R_m) - R_f)$, khi lãi suất phi rủi ro $R_f$ giảm (giữ nguyên phần bù rủi ro thị trường), tỷ suất sinh lời yêu cầu đối với cổ phiếu sẽ giảm theo (a đúng). Tuy nhiên, việc hạ $R_f$ không tự động làm giảm rủi ro kinh doanh hay hệ số $\beta$ của cổ phiếu đang nắm giữ (b sai).`,
        sourceCorrection: "Đáp án gốc PDF ghi C (a và b đúng), nhưng thực tế chỉ có A đúng: giảm lãi suất phi rủi ro làm giảm tỷ suất sinh lời yêu cầu theo CAPM, còn rủi ro (độ lệch chuẩn/beta) của cổ phiếu không tự động giảm."
      },
      {
        id: "bonus7-q17",
        num: 17,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Nếu hai khoản đầu tư A&B có hệ số tương quan tỷ suất sinh lời $\\rho(AB) = 0,6$; thì phát biểu nào sau đây đúng",
        options: {
          A: "Tỷ suất sinh lời của A và B biến động ngược chiều",
          B: "Có thể kết hợp A và B để giảm thiểu rủi ro của danh mục đầu tư",
          C: "A và B là chứng khoán của hai công ty kinh doanh sản phẩm có thể thay thế nhau",
          D: "Các phương án trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Vì hệ số tương quan $\rho(AB) = 0{,}6 < 1$ (chưa đạt tương quan đồng biến hoàn hảo $+1$), việc kết hợp A và B vào một danh mục giúp giảm độ lệch chuẩn danh mục xuống thấp hơn bình quân gia quyền độ lệch chuẩn của hai tài sản, tức đạt được lợi ích đa dạng hóa giảm rủi ro.`,
        sourceCorrection: "Đáp án gốc PDF ghi D (Các phương án trên đều sai), nhưng về mặt lý thuyết danh mục Markowitz, bất kỳ cặp tài sản nào có hệ số tương quan rho < 1 (ở đây rho = 0,6 < 1) đều có thể kết hợp để giảm thiểu rủi ro danh mục, nên đáp án đúng là B."
      },
      {
        id: "bonus7-q18",
        num: 18,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Khi doanh nghiệp huy động thêm vốn, từ một nguồn tài trợ nào đó có chi phí cao hơn chính nó trước đó, vượt qua điểm gì thì WACC của doanh nghiệp sẽ tăng lên.",
        options: {
          A: "Điểm hòa vốn",
          B: "Điểm bàng quan",
          C: "Điểm gãy",
          D: "Điểm cận biên"
        },
        answer: "C",
        explanation: String.raw`Điểm gãy (breakpoint) trong biểu đồ chi phí vốn biên (MCC) là tổng quy mô vốn mới mà tại đó chi phí của một nguồn tài trợ thành phần tăng lên (ví dụ hết lợi nhuận giữ lại phải phát hành cổ phiếu mới hoặc vay nợ bậc lãi suất cao hơn), khiến WACC nhảy bậc tăng lên.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q19",
        num: 19,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Xác suất xuất hiện tình huống tăng trưởng là 0,5, ổn định là 0,1 và suy thoái là 0,4. Tỷ suất sinh lợi lần lượt trong các tình huống trên là 30%, 20% và -15%. Tính độ lệch chuẩn của tỷ suất sinh lợi.",
        options: {
          A: "4,59%",
          B: "11,00%",
          C: "21,42%",
          D: "17,44%"
        },
        answer: "C",
        explanation: String.raw`Tỷ suất sinh lời kỳ vọng:
$$E(R) = 0{,}5(30\%) + 0{,}1(20\%) + 0{,}4(-15\%) = 15\% + 2\% - 6\% = 11{,}00\%.$$
Phương sai:
$$\sigma^2 = 0{,}5(0{,}30 - 0{,}11)^2 + 0{,}1(0{,}20 - 0{,}11)^2 + 0{,}4(-0{,}15 - 0{,}11)^2 = 0{,}01805 + 0{,}00081 + 0{,}02704 = 0{,}0459.$$
Độ lệch chuẩn: $\sigma = \sqrt{0{,}0459} = 21{,}424\% \approx 21{,}42\%$. (Bẫy A $4{,}59\%$ là phương sai $\sigma^2$; bẫy B $11{,}00\%$ là $E(R)$.)`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q20",
        num: 20,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Doanh nghiệp phát hành trái phiếu kỳ hạn 5 năm; giá phát hành bằng mệnh giá; lãi suất 12%/năm; vốn và lãi được trả 1 lần khi đáo hạn. Chi phí sử dụng nợ sau thuế từ nguồn tài trợ này là? Biết thuế suất thuế TNDN 20%",
        options: {
          A: "9,60%/năm",
          B: "15,55%/năm",
          C: "7,88%/năm",
          D: "12%/năm"
        },
        answer: "C",
        explanation: String.raw`Theo quy ước trái phiếu trả gốc và lãi đơn 1 lần khi đáo hạn (giả sử mệnh giá $1$ đơn vị), số tiền hoàn trả ở cuối năm 5 là $1 + 5 \times 12\% = 1{,}60$. Chi phí nợ trước thuế:
$$R_D = (1{,}60)^{1/5} - 1 = 9{,}8561\%/\text{năm}.$$
Chi phí sử dụng nợ sau thuế:
$$R_D(1 - T_C) = 9{,}8561\% \times (1 - 0{,}20) = 7{,}8848\% \approx 7{,}88\%/\text{năm}.$$
Bẫy A ($9{,}60\%$) nhân trực tiếp $12\% \times 0{,}8$ như trái phiếu trả lãi hàng năm.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q21",
        num: 21,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty AA có tổng vốn hoạt động là 200 tỷ đồng; trong đó vốn cổ phần phổ thông 110 tỷ, chi phí vốn 15%/năm. Vốn cổ phần ưu tiên 10 tỷ, chi phí vốn 12%/năm. Nợ vay 80 tỷ, chi phí nợ trước thuế 10%/năm. Biết thuế suất thuế TNDN 20%. Tính WACC của công ty.",
        options: {
          A: "12,05%/năm",
          B: "13,65%/năm",
          C: "12,47%/năm",
          D: "11,70%/năm"
        },
        answer: "A",
        explanation: String.raw`Tỷ trọng các nguồn vốn: $w_E = \frac{110}{200} = 55\%$, $w_P = \frac{10}{200} = 5\%$, $w_D = \frac{80}{200} = 40\%$.
$$\text{WACC} = (0{,}55 \times 15\%) + (0{,}05 \times 12\%) + [0{,}40 \times 10\% \times (1 - 0{,}20)] = 8{,}25\% + 0{,}60\% + 3{,}20\% = 12{,}05\%/\text{năm}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q22",
        num: 22,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Một dự án sắp thực hiện, được dự kiến có chi phí vốn của dự án cao hơn WACC của doanh nghiệp, chứng tỏ rủi ro của dự án đó như thế nào so với rủi ro sử dụng tài sản hiện hữu của doanh nghiệp?",
        options: {
          A: "Rủi ro của dự án cao hơn",
          B: "Rủi ro của dự án thấp hơn",
          C: "Rủi ro của dự án bằng với rủi ro hoạt động hiện tại của doanh nghiệp",
          D: "Không có cơ sở để đánh giá"
        },
        answer: "A",
        explanation: String.raw`Chi phí sử dụng vốn của một dự án phản ánh mức rủi ro của chính dự án đó. Dự án có chi phí vốn đòi hỏi cao hơn WACC hiện tại của công ty chứng tỏ rủi ro của dự án cao hơn mức rủi ro trung bình của danh mục tài sản hiện hữu.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q23",
        num: 23,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Hệ số $\\beta$ của công ty A là 1,5. Lãi suất phi rủi ro là 6%/năm, tỷ suất sinh lời của danh mục thị trường 15%/năm. Theo mô hình CAPM nếu công ty giữ lại lợi nhuận để tái đầu tư, thì chi phí của nguồn tài trợ này là bao nhiêu %/năm?",
        options: {
          A: "37,5%",
          B: "28,5%",
          C: "22,2%",
          D: "19,5%"
        },
        answer: "D",
        explanation: String.raw`Chi phí lợi nhuận giữ lại chính là tỷ suất sinh lời yêu cầu của cổ đông hiện hữu. Theo CAPM:
$$R_E = R_f + \beta(R_m - R_f) = 6\% + 1{,}5 \times (15\% - 6\%) = 6\% + 13{,}5\% = 19{,}5\%/\text{năm}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q24",
        num: 24,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Về đồng phương sai tỷ suất sinh lời của danh mục gồm 2 khoản đầu tư A và B; phát biểu nào sau đây sai?",
        options: {
          A: "$\\text{Cov}(R_A, R_B) > 0 \\Rightarrow$ TSSL của A và B biến động cùng chiều",
          B: "$\\text{Cov}(R_A, R_B) < 0 \\Rightarrow$ TSSL của A và B biến động ngược chiều",
          C: "$\\text{Cov}(R_A, R_B) = 0 \\Rightarrow$ TSSL của A và B biến động cùng chiều",
          D: "$\\text{Cov}(R_A, R_B) = 0 \\Rightarrow$ TSSL của A và B không có sự tương quan về chiều biến động"
        },
        answer: "C",
        explanation: String.raw`Khi $\text{Cov}(R_A, R_B) = 0$, hai biến không có tương quan tuyến tính (không có xu hướng biến động cùng chiều hay ngược chiều), nên phát biểu C nói chúng biến động cùng chiều là sai.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q25",
        num: 25,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Tỷ suất sinh lời của chứng khoán B tại các giá trị 20%, 25%, 10%, -20% có phân phối xác suất theo thứ tự trên, lần lượt là 0,2; 0,3; 0,1 và 0,4. Tính tỷ suất sinh lợi kỳ vọng của chứng khoán B.",
        options: {
          A: "7,5%",
          B: "4,5%",
          C: "14,5%",
          D: "6,75%"
        },
        answer: "B",
        explanation: String.raw`$$E(R_B) = 0{,}2(20\%) + 0{,}3(25\%) + 0{,}1(10\%) + 0{,}4(-20\%) = 4\% + 7{,}5\% + 1\% - 8\% = 4{,}5\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q26",
        num: 26,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty phát hành trái phiếu mệnh giá 10 triệu đồng, kỳ hạn 4 năm, lãi suất 10%/năm, trả lãi năm; giá phát hành bằng 90% mệnh giá. Tính chi phí trước thuế từ nguồn tài trợ này. Biết thuế suất thuế TNDN là 20%.",
        options: {
          A: "10%",
          B: "10,42%",
          C: "11,90%",
          D: "13,39%"
        },
        answer: "D",
        explanation: String.raw`Giá phát hành $P_0 = 90\% \times 10 = 9$ triệu đồng; tiền lãi hàng năm $C = 1$ triệu đồng trong 4 năm, năm 4 hoàn gốc $10$ triệu đồng. Giải phương trình YTM:
$$9 = \frac{1}{1+R_D} + \frac{1}{(1+R_D)^2} + \frac{1}{(1+R_D)^3} + \frac{11}{(1+R_D)^4}.$$
Thử tại $R_D = 13{,}39\%$: $\text{PV} = 0{,}8819 + 0{,}7778 + 0{,}6859 + 6{,}6545 = 9{,}000$ triệu đồng. Vậy chi phí nợ trước thuế là $13{,}39\%$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q27",
        num: 27,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây sai",
        options: {
          A: "Có thể giảm thiểu rủi ro hệ thống bằng cách đa dạng hóa danh mục đầu tư",
          B: "Kinh tế Việt Nam gặp khó khăn, xuất khẩu giảm, giá nhà đất đóng băng, tăng trưởng tín dụng thấp, do ảnh hưởng của suy thoái kinh tế toàn cầu là rủi ro hệ thống",
          C: "Giá xăng tăng làm ảnh hưởng đến lợi nhuận của công ty vận tải du lịch",
          D: "Rủi ro hệ thống làm giảm tỷ suất sinh lời kỳ vọng của tất cả các khoản đầu tư trên thị trường."
        },
        answer: "A",
        explanation: String.raw`Rủi ro hệ thống (rủi ro thị trường) xuất phát từ các yếu tố vĩ mô ảnh hưởng tới toàn thị trường nên không thể triệt tiêu hay giảm thiểu bằng cách đa dạng hóa danh mục. Chỉ có rủi ro phi hệ thống (đặc thù doanh nghiệp) mới đa dạng hóa được.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q28",
        num: 28,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Tỷ suất sinh lời của 2 chứng khoán có sự tương quan đồng biến tuyệt đối khi:",
        options: {
          A: "Hệ số tương quan tỷ suất sinh lời của 2 chứng khoán bằng 1",
          B: "Hệ số tương quan tỷ suất sinh lời của 2 chứng khoán lớn hơn 1",
          C: "Hệ số tương quan tỷ suất sinh lời của 2 chứng khoán là số âm",
          D: "Hệ số tương quan tỷ suất sinh lời của 2 chứng khoán bằng 0"
        },
        answer: "A",
        explanation: String.raw`Hệ số tương quan $\rho$ luôn nằm trong đoạn $[-1, 1]$. Giá trị $\rho = +1$ biểu thị sự tương quan đồng biến tuyệt đối (perfect positive correlation).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q29",
        num: 29,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty KĐ có 1.000 cổ phiếu ưu tiên, mệnh giá 10.000đ/CP. Giá phát hành bằng mệnh giá. Chi phí phát hành là 1.000 đồng/CP. Tỷ lệ trả cổ tức cho cổ phần ưu tiên 20%/năm. Chi phí sử dụng vốn từ nguồn tài trợ này là bao nhiêu %/năm?:",
        options: {
          A: "18,18%",
          B: "20,00%",
          C: "22,22%",
          D: "17,78%"
        },
        answer: "C",
        explanation: String.raw`Cổ tức ưu đãi mỗi cổ phần: $D_p = 10.000 \times 20\% = 2.000$ đồng. Giá phát hành thuần sau chi phí phát hành: $P_{\text{net}} = 10.000 - 1.000 = 9.000$ đồng. Chi phí vốn cổ phần ưu đãi:
$$r_p = \frac{D_p}{P_{\text{net}}} = \frac{2.000}{9.000} = 22{,}22\%/\text{năm}.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q30",
        num: 30,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Phần bù rủi ro của chứng khoán A gấp 1,4 lần phần bù rủi ro của danh mục thị trường. Với lãi suất phi rủi ro là 5%, tỷ suất sinh lời đòi hỏi của danh mục thị trường thấp hơn tỷ suất sinh lời đòi hỏi của chứng khoán A là 4%. Tỷ suất sinh lời đòi hỏi của danh mục thị trường là:",
        options: {
          A: "20%",
          B: "18%",
          C: "19%",
          D: "15%"
        },
        answer: "D",
        explanation: String.raw`Theo giả thiết, $\beta_A = 1{,}4$ nên theo CAPM:
$$E(R_A) - R_f = 1{,}4 \times (E(R_m) - R_f).$$
Mặt khác $E(R_A) - E(R_m) = 4\%$, suy ra:
$$0{,}4 \times (E(R_m) - R_f) = 4\% \Rightarrow E(R_m) - R_f = 10\%.$$
Với $R_f = 5\%$, ta được $E(R_m) = 5\% + 10\% = 15\%$ (và $E(R_A) = 19\%$).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q31",
        num: 31,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Nếu tài sản A có tỷ suất sinh lời 15%; tài sản B có tỷ suất sinh lời 22%; thì một danh mục đầu tư gồm 25% vốn cho A và 75% vốn cho B sẽ có tỷ suất sinh lời là:",
        options: {
          A: "16,75%",
          B: "20,25%",
          C: "22,05%",
          D: "18,50%"
        },
        answer: "B",
        explanation: String.raw`$$E(R_p) = w_A R_A + w_B R_B = 0{,}25 \times 15\% + 0{,}75 \times 22\% = 3{,}75\% + 16{,}50\% = 20{,}25\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q32",
        num: 32,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty phát hành 100 trái phiếu kỳ hạn 5 năm, mệnh giá 10 triệu đồng/TP, lãi suất 10%/năm, trả lãi năm. Giá phát hành 12 triệu đồng/TP. Chi phí phát hành tổng cộng 50 triệu đồng. Tính chi phí sử dụng nợ trước thuế của nguồn tài trợ này. Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "6,40%/năm",
          B: "8,5%/năm",
          C: "10%/năm",
          D: "7,95%/năm"
        },
        answer: "A",
        explanation: String.raw`Tổng mệnh giá $M = 100 \times 10 = 1.000$ triệu đồng; tiền lãi coupon mỗi năm $C = 10\% \times 1.000 = 100$ triệu đồng. Số tiền phát hành thuần thu về sau chi phí phát hành:
$$P_{\text{net}} = (100 \times 12) - 50 = 1.150\text{ triệu đồng}.$$
Giải phương trình hiện giá dòng tiền 5 năm:
$$1.150 = 100 \times \frac{1 - (1+R_D)^{-5}}{R_D} + \frac{1.000}{(1+R_D)^5}.$$
Thử tại $R_D = 6{,}40\%$: $\text{PV} = 416{,}82 + 733{,}27 \approx 1.150$ triệu đồng (chính xác $6{,}398\% \approx 6{,}40\%/\text{năm}$).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q33",
        num: 33,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Hệ số $\\beta$ của công ty A là 1,8, lãi suất phi rủi ro là 6%, tỷ suất sinh lời đòi hỏi của danh mục thị trường: 12%. Theo mô hình CAPM nếu công ty giữ lại lợi nhuận để tái đầu tư, thì chi phí của nguồn tài trợ này là:",
        options: {
          A: "27,6%",
          B: "16,4%",
          C: "16,1%",
          D: "16,8%"
        },
        answer: "D",
        explanation: String.raw`$$R_E = R_f + \beta(R_m - R_f) = 6\% + 1{,}8 \times (12\% - 6\%) = 6\% + 10{,}8\% = 16{,}8\%.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q34",
        num: 34,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Loại rủi ro nào có thể triệt tiêu được bằng giải pháp đa dạng hóa danh mục đầu tư?",
        options: {
          A: "Rủi ro phi hệ thống (unsystematic risk)",
          B: "Rủi ro hệ thống (systematic risk)",
          C: "Cả rủi ro hệ thống và phi hệ thống",
          D: "Không có loại nào"
        },
        answer: "A",
        explanation: String.raw`Rủi ro phi hệ thống (rủi ro riêng biệt của từng doanh nghiệp/ngành như đình công, hỏa hoạn, kiện tụng) có thể được loại bỏ khi đầu tư vào một danh mục đa dạng hóa tốt, trong khi rủi ro hệ thống vẫn tồn tại.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q35",
        num: 35,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Những chỉ tiêu nào được sử dụng để đo lường rủi ro của khoản đầu tư?",
        options: {
          A: "ROI và ROA và ROE",
          B: "Độ lệch chuẩn của tỷ suất sinh lời.",
          C: "ROS và NPV và EBIT",
          D: "NPV và IRR và MIRR"
        },
        answer: "B",
        explanation: String.raw`Độ lệch chuẩn của tỷ suất sinh lời ($\sigma$) là thước đo chuẩn cho mức độ biến động (rủi ro tổng thể) của một khoản đầu tư độc lập; các nhóm chỉ tiêu A, C, D đo lường hiệu quả sinh lời hoặc giá trị dự án.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q36",
        num: 36,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Một danh mục đầu tư gồm 2 tài sản A và B; Tỷ suất sinh lời của tài sản A và B lần lượt là 30% và 10%. Tỷ suất sinh lời của danh mục đầu tư là 17%. Tính tỷ trọng vốn đầu tư vào B.",
        options: {
          A: "17%",
          B: "25%",
          C: "35%",
          D: "65%"
        },
        answer: "D",
        explanation: String.raw`Gọi $w_B$ là tỷ trọng đầu tư vào B, khi đó $w_A = 1 - w_B$:
$$17\% = (1 - w_B)\times 30\% + w_B \times 10\% = 30\% - 20\%\,w_B,$$
$$\Rightarrow w_B = \frac{30\% - 17\%}{20\%} = \frac{13\%}{20\%} = 65\%.$$
Bẫy C ($35\%$) là tỷ trọng của A ($w_A$).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q37",
        num: 37,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Theo CAPM (mô hình định giá tài sản vốn) phần bù rủi ro thị trường được xác định bằng:",
        options: {
          A: "$(R_M + R_F)$",
          B: "$(R_M - R_F)$",
          C: "$(R_M - R_F) \\times \\beta_i$",
          D: "$\\beta_i$"
        },
        answer: "B",
        explanation: String.raw`Phần bù rủi ro thị trường (market risk premium) là phần chênh lệch giữa tỷ suất sinh lời kỳ vọng của danh mục thị trường và lãi suất phi rủi ro: $(R_M - R_F)$. Còn $(R_M - R_F) \times \beta_i$ là phần bù rủi ro riêng của tài sản $i$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q38",
        num: 38,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Ngân hàng ABC có tỷ suất sinh lời 4 năm vừa qua lần lượt là 12%; -10%; 20% và 16%. Tỷ suất sinh lời (năm) theo trung bình nhân là:",
        options: {
          A: "7%",
          B: "12%",
          C: "8,8%",
          D: "9,3%"
        },
        answer: "C",
        explanation: String.raw`Áp dụng công thức trung bình nhân (geometric average return):
$$R_G = \left[(1+0{,}12)(1-0{,}10)(1+0{,}20)(1+0{,}16)\right]^{1/4} - 1 = (1{,}403136)^{0{,}25} - 1 = 8{,}835\% \approx 8{,}8\%.$$
Bẫy D ($9{,}5\%$) gần với trung bình cộng $\frac{12-10+20+16}{4} = 9{,}5\%$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q39",
        num: 39,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Độ lệch chuẩn tỷ suất sinh lời của một danh mục gồm 2 khoản đầu tư, luôn luôn:",
        options: {
          A: "Thấp hơn độ lệch chuẩn tỷ suất sinh lời của trái phiếu kho bạc",
          B: "Cao hơn độ lệch chuẩn của từng khoản đầu tư thành phần",
          C: "Cao hơn bình quân gia quyền độ lệch chuẩn của 2 khoản đầu tư thành phần",
          D: "Thấp hơn hoặc bằng bình quân gia quyền độ lệch chuẩn của 2 khoản đầu tư thành phần"
        },
        answer: "D",
        explanation: String.raw`Vì $\rho_{12} \le 1$, độ lệch chuẩn danh mục thỏa bất đẳng thức:
$$\sigma_p = \sqrt{w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho_{12}\sigma_1\sigma_2} \le w_1\sigma_1 + w_2\sigma_2.$$
Dấu bằng chỉ xảy ra khi $\rho_{12} = 1$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q40",
        num: 40,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Tài sản A và B có tỷ suất sinh lời kỳ vọng lần lượt là 30% và 15%. Độ lệch chuẩn tỷ suất sinh lời của A và B lần lượt là 12% và 9%. Phát biểu nào sau đây là đúng?",
        options: {
          A: "A có hệ số biến thiên cao hơn B",
          B: "B có hệ số biến thiên cao hơn A",
          C: "A có tỷ suất sinh lời kỳ vọng thấp hơn B",
          D: "Không đủ cơ sở đưa ra nhận định"
        },
        answer: "B",
        explanation: String.raw`Hệ số biến thiên (Coefficient of Variation — rủi ro trên mỗi đơn vị sinh lời kỳ vọng):
$$\text{CV}_A = \frac{\sigma_A}{E(R_A)} = \frac{12\%}{30\%} = 0{,}40; \qquad \text{CV}_B = \frac{\sigma_B}{E(R_B)} = \frac{9\%}{15\%} = 0{,}60.$$
Vì $0{,}60 > 0{,}40$ nên B có hệ số biến thiên cao hơn A.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q41",
        num: 41,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Người bàng quan với rủi ro khi cho rằng:",
        options: {
          A: "100 triệu đồng không chắc chắn chỉ bằng 80 triệu đồng chắc chắn",
          B: "100 triệu đồng không chắc chắn cũng bằng 100 triệu đồng chắc chắn",
          C: "100 triệu đồng không chắc chắn bằng 105 triệu đồng chắc chắn",
          D: "Tất cả đều sai"
        },
        answer: "B",
        explanation: String.raw`Nhà đầu tư bàng quan với rủi ro (risk-neutral) chỉ đánh giá tài sản theo giá trị kỳ vọng mà không đòi hỏi phần bù rủi ro: giá trị tương đương chắc chắn (certainty equivalent) bằng đúng giá trị kỳ vọng ($100$ triệu đồng).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q42",
        num: 42,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Một tài sản hoạt động năm đầu bị lỗ 5%. Sau 2 năm, để tài sản này đạt tỷ suất sinh lời trung bình là 17,77%/năm, thì năm thứ nhì tài sản phải đạt tỷ suất sinh lợi bao nhiêu %?",
        options: {
          A: "40,54%",
          B: "11,39%",
          C: "46%",
          D: "31%"
        },
        answer: "C",
        explanation: String.raw`Sử dụng trung bình nhân cho 2 năm:
$$(1 - 0{,}05)(1 + r_2) = (1 + 0{,}1777)^2 = 1{,}386977,$$
$$\Rightarrow 1 + r_2 = \frac{1{,}386977}{0{,}95} = 1{,}45998 \Rightarrow r_2 = 46\%.$$
Bẫy A ($40{,}54\%$) là giải theo trung bình cộng $(-5\% + r_2)/2 = 17{,}77\%$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q43",
        num: 43,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Nếu A là khoản đầu tư phi rủi ro; thì độ lệch chuẩn tỷ suất sinh lời của A là ….(i)….. Và hệ số tương quan tỷ suất sinh lời của A với một tài sản có rủi ro sẽ là …(ii)…..",
        options: {
          A: "(i) = 0 và (ii) = 1",
          B: "(i) = 0 và (ii) = 0",
          C: "(i) = 1 và (ii) = 0",
          D: "(i) = 1 và (ii) = 1"
        },
        answer: "B",
        explanation: String.raw`Tài sản phi rủi ro có tỷ suất sinh lời là hằng số không biến động, nên phương sai và độ lệch chuẩn $\sigma_A = 0$, kéo theo $\text{Cov}(R_A, R_i) = 0$ và hệ số tương quan với bất kỳ tài sản nào bằng $0$.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q44",
        num: 44,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây là đúng về đồng phương sai (Cov):",
        options: {
          A: "Cov thuộc $[-1; 1]$",
          B: "Có thể tính Cov tỷ suất sinh lời của 2 chứng khoán bất kỳ, dù không biết độ lệch chuẩn và phương sai của chúng",
          C: "Có thể tính Cov từ hệ số tương quan tỷ suất sinh lời của 2 chứng khoán và độ lệch chuẩn của chúng",
          D: "Tất cả đều sai"
        },
        answer: "C",
        explanation: String.raw`Theo định nghĩa, $\text{Cov}(R_A, R_B) = \rho_{AB} \cdot \sigma_A \cdot \sigma_B$. Do đó hoàn toàn tính được đồng phương sai nếu biết hệ số tương quan $\rho_{AB}$ và hai độ lệch chuẩn $\sigma_A, \sigma_B$. (Phương án A nhầm giữa Cov và hệ số tương quan $\rho \in [-1, 1]$.)`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q45",
        num: 45,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây về lợi nhuận giữ lại là đúng?",
        options: {
          A: "Chi phí của lợi nhuận giữ lại thường cao hơn chi phí của cổ phần mới phát hành",
          B: "Mọi cổ đông đều thích doanh nghiệp giữ lại lợi nhuận để tái đầu tư.",
          C: "Chi phí của lợi nhuận giữ lại là chi phí cơ hội, bởi cổ đông không được chia cổ tức để đầu tư vào tài sản khác sinh lời khác.",
          D: "Lợi nhuận giữ lại là nguồn vốn miễn phí, bởi doanh nghiệp thực sự không phải chi trả khoản tiền nào để sử dụng nguồn vốn này."
        },
        answer: "C",
        explanation: String.raw`Lợi nhuận giữ lại không phải nguồn vốn miễn phí: chi phí của nó chính là chi phí cơ hội mà cổ đông hy sinh khi không nhận cổ tức để tự đầu tư vào tài sản có cùng mức rủi ro. Chi phí lợi nhuận giữ lại luôn thấp hơn chi phí phát hành cổ phần mới vì không tốn chi phí phát hành (flotation cost).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q46",
        num: 46,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: "Một danh mục gồm 2 dự án đầu tư A và B. Biết Phương sai tỷ suất sinh lời của A và B lần lượt là 5,66% và 0,856%; và đồng phương sai tỷ suất sinh lời của (A&B) là 1,58%; Tính hệ số tương quan $\\rho$ của tỷ suất sinh lời giữa A và B.",
        options: {
          A: "0,718",
          B: "0,515",
          C: "0,081",
          D: "0,010"
        },
        answer: "A",
        explanation: String.raw`Với quy ước đơn vị đồng nhất ($\%^2$ viết tắt là $\%$ trong đề bài), áp dụng $\rho_{AB} = \frac{\text{Cov}(R_A, R_B)}{\sqrt{\sigma_A^2 \cdot \sigma_B^2}}$:
$$\rho_{AB} = \frac{1{,}58}{\sqrt{5{,}66 \times 0{,}856}} = \frac{1{,}58}{\sqrt{4{,}84496}} = \frac{1{,}58}{2{,}2011} = 0{,}7178 \approx 0{,}718.$$`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q47",
        num: 47,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Tính toán",
        question: "Công ty vay vốn ngân hàng, lãi suất vay 15%/năm, trả lãi tháng. Chi phí sử dụng nợ sau thuế từ nguồn tài trợ này là? Biết thuế suất thuế TNDN là 20%.",
        options: {
          A: "12%/năm",
          B: "14,29%/năm",
          C: "16,08%/năm",
          D: "12,86%/năm"
        },
        answer: "D",
        explanation: String.raw`Vì vay trả lãi hàng tháng (12 kỳ/năm), lãi suất hiệu dụng năm (chi phí nợ trước thuế thực tế) là:
$$\text{EAR} = \left(1 + \frac{15\%}{12}\right)^{12} - 1 = (1{,}0125)^{12} - 1 = 16{,}0755\%.$$
Chi phí sử dụng nợ sau thuế:
$$R_D(1 - T_C) = 16{,}0755\% \times (1 - 0{,}20) = 12{,}8604\% \approx 12{,}86\%/\text{năm}.$$
Bẫy A ($12\%$) quên quy đổi về lãi suất hiệu dụng năm; bẫy C ($16{,}08\%$) là chi phí nợ trước thuế.`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q48",
        num: 48,
        chapterId: "bonus-wacc",
        chapterLabel: "Mở rộng — WACC & Chi phí vốn",
        type: "Lý thuyết",
        question: "Các nguồn tài trợ dài hạn của doanh nghiệp được sắp xếp theo thứ tự tăng dần về chi phí sử dụng vốn như sau:",
        options: {
          A: "Nợ; lợi nhuận giữ lại; cổ phần ưu tiên; cổ phần phổ thông phát hành mới",
          B: "Nợ; cổ phần ưu tiên; lợi nhuận giữ lại; cổ phần phổ thông phát hành mới",
          C: "Lợi nhuận giữ lại; nợ; cổ phần ưu tiên; cổ phần phổ thông phát hành mới",
          D: "Cổ phần ưu tiên; lợi nhuận giữ lại; cổ phần phổ thông phát hành mới, nợ."
        },
        answer: "B",
        explanation: String.raw`Theo thứ tự rủi ro tăng dần đối với nhà đầu tư và tác động của lá chắn thuế lãi vay cùng chi phí phát hành: Nợ vay (được ưu tiên thanh toán trước và có lá chắn thuế) có chi phí thấp nhất; tiếp theo là Cổ phần ưu tiên (rủi ro thấp hơn cổ phần thường do được ưu tiên chia cổ tức); tiếp theo là Lợi nhuận giữ lại; và đắt nhất là Cổ phần phổ thông phát hành mới (chịu rủi ro cao nhất cộng thêm chi phí phát hành).`,
        sourceCorrection: null
      },
      {
        id: "bonus7-q49",
        num: 49,
        chapterId: "bonus-capm",
        chapterLabel: "Mở rộng — Rủi ro & CAPM",
        type: "Tính toán",
        question: String.raw`Công ty A giữ lại lợi nhuận trong tình hình: lãi suất trái phiếu kho bạc $R_{RF} = 10\%/\text{năm}$; tỷ suất sinh lợi đòi hỏi của danh mục thị trường $R_M = 14\%/\text{năm}$, hệ số $\beta$ của cổ phần hiện hữu $= 1,5$. Theo CAPM, chi phí sử dụng vốn từ nguồn tài trợ này là:`,
        options: {
          A: "13%/năm",
          B: "14%/năm",
          C: "16%/năm",
          D: "25%/năm"
        },
        answer: "C",
        explanation: String.raw`$$R_E = R_{RF} + \beta(R_M - R_{RF}) = 10\% + 1{,}5 \times (14\% - 10\%) = 10\% + 6\% = 16\%/\text{năm}.$$`,
        sourceCorrection: null
      }
    ]
  }
);
