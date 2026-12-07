window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [], examSets: [] };
window.TCDN_DATA.examSets = window.TCDN_DATA.examSets || [];

window.TCDN_DATA.examSets.push(
  {
    id: "ueh-bank-3",
    title: "Đề Luyện KTHP số 3 — Nền tảng, TVM & Dự án",
    subtitle: "54 câu trắc nghiệm chuẩn 12 chương (Nền tảng, BCTC, Tỷ số, TVM & Thẩm định dự án)",
    category: "core",
    badge: "12 Chương",
    durationMinutes: 75,
    sourceNote: "Nguồn: Ngân hàng 240 câu TCDN UEH (đã kiểm chứng toán học)",
    questions: [
      {
        id: "bank3-q1",
        num: 1,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Trên bảng cân đối kế toán ngày 31/12/ năm 2017 của công ty A có lợi nhuận giữ lại đầu năm 50 tỷ đồng, cuối năm 60 tỷ đồng. Lợi nhuận sau thuế cả năm 2017 là 22 tỷ đồng. Lợi nhuận dùng để chia cổ tức cho cổ đông là:",
        options: {
          A: "12 tỷ đồng",
          B: "10 tỷ đồng",
          C: "22 tỷ đồng",
          D: "8 tỷ đồng"
        },
        answer: "A",
        explanation: String.raw`Áp dụng phương trình cân bằng lợi nhuận giữ lại: $\text{RE}_{\text{cuối kỳ}} = \text{RE}_{\text{đầu kỳ}} + \text{EAT} - \text{Cổ tức}$. Suy ra $\text{Cổ tức} = 50 + 22 - 60 = 12\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q2",
        num: 2,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Tài sản cố định của doanh nghiệp có nguyên giá 10 tỷ đồng, khấu hao trong 4 năm, lần lượt theo tỷ lệ 20%, 30%, 40% và 10%. Nếu thuế suất thuế TNDN là 20%, thì lá chắn thuế từ khấu hao xác định được ở năm thứ ba là:",
        options: {
          A: "800 triệu đồng",
          B: "200 triệu đồng",
          C: "60 triệu đồng",
          D: "40 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Khấu hao năm thứ 3 là $10.000 \times 40\% = 4.000\text{ triệu đồng}$. Lá chắn thuế từ khấu hao năm thứ 3 bằng $\text{Khấu hao}_3 \times T = 4.000 \times 20\% = 800\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q3",
        num: 3,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Một công ty cổ phần có số lượng cổ phần phát hành 6 triệu CP; mệnh giá mỗi CP 10.000 đồng; giá phát hành 15.000 đồng/CP. Lợi nhuận tích lũy: 2 tỷ đồng. Giá trị vốn chủ sở hữu của công ty là?",
        options: {
          A: "62 tỷ đồng",
          B: "82 tỷ đồng",
          C: "92 tỷ đồng",
          D: "142 tỷ đồng"
        },
        answer: "C",
        explanation: String.raw`Tổng vốn cổ phần thực góp (gồm mệnh giá và thặng dư vốn) là $6\text{ triệu CP} \times 15.000\text{ đồng/CP} = 90\text{ tỷ đồng}$. Cộng thêm lợi nhuận tích lũy $2\text{ tỷ đồng}$, giá trị vốn chủ sở hữu là $90 + 2 = 92\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q4",
        num: 4,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Trong năm, doanh nghiệp có tổng biến phí, khấu hao, nợ vay, tiền lãi phải trả, doanh thu thuần lần lượt là 500 triệu đồng, 180 triệu đồng, 100 triệu đồng, 15 triệu đồng và 900 triệu đồng. Biết thuế suất thuế TNDN 20%. Giá trị lá chắn thuế từ khấu hao là:",
        options: {
          A: "36 triệu đồng",
          B: "100 triệu đồng",
          C: "30 triệu đồng",
          D: "180 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Lá chắn thuế từ khấu hao chỉ phụ thuộc vào chi phí khấu hao và thuế suất thuế TNDN: $\text{DTS} = \text{Khấu hao} \times T = 180 \times 20\% = 36\text{ triệu đồng}$. (Lãi vay $15\text{ triệu đồng}$ tạo ra lá chắn thuế từ lãi vay là $3\text{ triệu đồng}$, không phải từ khấu hao).`,
        sourceCorrection: null
      },
      {
        id: "bank3-q5",
        num: 5,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Yếu tố nào sau đây không phải là tài sản của công ty?",
        options: {
          A: "Nhà xưởng",
          B: "Các khoản phải trả người bán",
          C: "Nguyên vật liệu",
          D: "Các khoản phải thu khách hàng."
        },
        answer: "B",
        explanation: String.raw`Các khoản phải trả người bán (Accounts Payable) là nghĩa vụ nợ ngắn hạn thuộc nguồn vốn (nợ phải trả), không phải tài sản. Nhà xưởng, nguyên vật liệu và phải thu khách hàng đều là tài sản của doanh nghiệp.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q6",
        num: 6,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Cùng một giá trị TSCĐ sử dụng trong kỳ. Số tiền khấu hao trong kỳ, nếu khấu hao bằng phương pháp A là 120 triệu đồng; phương pháp B là 150 triệu đồng. Với tác động của lá chắn thuế từ khấu hao; nếu thực hiện khấu hao phương pháp B, số tiền thuế TNDN phải nộp sẽ như thế nào so với khấu hao bằng phương pháp A. Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "Thuế TNDN phải nộp nhiều hơn 30 triệu đồng",
          B: "Thuế TNDN phải nộp nhiều hơn 6 triệu đồng",
          C: "Thuế TNDN phải nộp ít hơn 6 triệu đồng",
          D: "Thuế TNDN phải nộp ít hơn 30 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Phương pháp B có chi phí khấu hao cao hơn phương pháp A là $150 - 120 = 30\text{ triệu đồng}$. Nhờ lá chắn thuế khấu hao, số thuế TNDN phải nộp sẽ giảm đi (ít hơn) một khoản bằng $30 \times 20\% = 6\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q7",
        num: 7,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Một công ty cổ phần có số lượng cổ phần phát hành 7 triệu CP; mệnh giá mỗi CP 10.000 đồng; giá phát hành 13.000 đồng/CP. Lợi nhuận giữ lại tích lũy: 1 tỷ đồng; Tổng cộng tài sản có: 100 tỷ đồng. Tổng nợ phải trả của công ty là?",
        options: {
          A: "29 tỷ đồng",
          B: "10 tỷ đồng",
          C: "8 tỷ đồng",
          D: "62 tỷ đồng"
        },
        answer: "C",
        explanation: String.raw`Giá trị vốn chủ sở hữu là $E = (7\text{ triệu CP} \times 13.000\text{ đồng}) + 1\text{ tỷ đồng} = 91 + 1 = 92\text{ tỷ đồng}$. Theo phương trình kế toán $\text{Tổng Tài sản} = \text{Nợ phải trả} + \text{VCSH}$, tổng nợ phải trả là $100 - 92 = 8\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q8",
        num: 8,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Phát biểu nào dưới đây là sai:",
        options: {
          A: "Cổ tức được chia cho cổ đông, trái tức được trả cho trái chủ",
          B: "Đối với công ty cổ phần, cổ đông là chủ vốn, trái chủ là chủ nợ.",
          C: "Thu nhập thực tế của cổ đông và trái chủ đều chịu ảnh hưởng bởi thị trường",
          D: "Quyền lợi của cổ đông và trái chủ đều như nhau."
        },
        answer: "D",
        explanation: String.raw`Phát biểu sai là D. Trái chủ là chủ nợ, được hưởng lãi cố định và ưu tiên thanh toán trước khi doanh nghiệp chia lợi nhuận hoặc giải thể; cổ đông là chủ sở hữu, có quyền biểu quyết và nhận thu nhập còn lại (cổ tức), chịu rủi ro cao hơn nên quyền lợi hai bên không giống nhau.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q9",
        num: 9,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Thị trường tài chính là nơi các doanh nghiệp:",
        options: {
          A: "Tìm nhà cung cấp các yếu tố sản xuất ở đầu vào và thị trường tiêu thụ sản phẩm dịch vụ ở đầu ra",
          B: "Tuyển chọn các chuyên viên tài chính giỏi",
          C: "Tìm nguồn tài trợ và cơ hội đầu tư",
          D: "Tất cả đều đúng"
        },
        answer: "C",
        explanation: String.raw`Thị trường tài chính (bao gồm thị trường tiền tệ và thị trường vốn) là nơi doanh nghiệp huy động các nguồn tài trợ ngắn hạn, dài hạn và tìm kiếm cơ hội đầu tư tài sản tài chính.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q10",
        num: 10,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Điều gì sau đây được xem là lợi thế của doanh nghiệp tư nhân:",
        options: {
          A: "Khả năng cạnh tranh mạnh về vốn",
          B: "Chỉ chịu trách nhiệm hữu hạn về nghĩa vụ nợ của doanh nghiệp",
          C: "Có điều kiện nâng cao trình độ hiện đại hóa, chuyên môn hóa",
          D: "Lợi nhuận chỉ bị đánh thuế 1 lần"
        },
        answer: "D",
        explanation: String.raw`Ưu điểm nổi bật của doanh nghiệp tư nhân (Sole Proprietorship) là thu nhập kinh doanh chỉ bị đánh thuế thu nhập một lần ở cấp độ chủ sở hữu (không bị đánh thuế hai lần như công ty cổ phần). Tuy nhiên, chủ doanh nghiệp phải chịu trách nhiệm vô hạn và khó huy động vốn lớn.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q11",
        num: 11,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Khi phát hành cổ phiếu, công ty phát hành có thể nhận được thặng dư vốn cổ phần trong giao dịch trên thị trường nào?",
        options: {
          A: "Thị trường sơ cấp",
          B: "Thị trường thứ cấp",
          C: "Thị trường sơ cấp hoặc thứ cấp",
          D: "Thị trường sơ cấp và thứ cấp"
        },
        answer: "A",
        explanation: String.raw`Doanh nghiệp chỉ trực tiếp nhận tiền (bao gồm mệnh giá và thặng dư vốn cổ phần) khi phát hành cổ phiếu lần đầu hoặc phát hành thêm trên thị trường sơ cấp. Giao dịch trên thị trường thứ cấp chỉ diễn ra giữa các nhà đầu tư với nhau.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q12",
        num: 12,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Quyết định nào dưới đây không thuộc loại quyết định đầu tư của doanh nghiệp?",
        options: {
          A: "Giữ lại 100 tỷ đồng để tăng vốn chủ sở hữu",
          B: "Chi 100 tỷ đồng xây thêm nhà máy",
          C: "Chi 100 tỷ đồng mua cổ phần của một công ty khác",
          D: "Đưa một số công nhân chủ chốt đi đào tạo để chuẩn bị vận hành nhà máy có công nghệ mới"
        },
        answer: "A",
        explanation: String.raw`Giữ lại 100 tỷ đồng lợi nhuận để tăng vốn chủ sở hữu thuộc quyết định tài trợ và chính sách cổ tức (cấu trúc nguồn vốn), không phải quyết định đầu tư tài sản thực hay tài sản tài chính.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q13",
        num: 13,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Nguồn tài trợ vốn kinh doanh của doanh nghiệp được hình thành từ:",
        options: {
          A: "Vốn chủ sở hữu và vốn vay ngắn hạn.",
          B: "Vốn vay dài hạn và vay ngắn hạn.",
          C: "Vốn chủ sở hữu và nợ phải trả",
          D: "Vốn chủ sở hữu và lợi nhuận giữ lại."
        },
        answer: "C",
        explanation: String.raw`Trên Bảng cân đối kế toán, toàn bộ nguồn tài trợ cho tài sản/vốn kinh doanh của doanh nghiệp bao gồm hai bộ phận cấu thành đầy đủ là Nợ phải trả (ngắn hạn và dài hạn) và Vốn chủ sở hữu.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q14",
        num: 14,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Trong các quyết định sau đây, nội dung nào thuộc vấn đề cơ bản của tài chính doanh nghiệp ?",
        options: {
          A: "Quyết định tuyển dụng lao động loại gì, trình độ nhân sự, số lượng bao nhiêu người",
          B: "Quyết định cơ cấu và tỷ trọng các nguồn tài trợ cho doanh nghiệp",
          C: "Quyết định xây dựng và lựa chọn thương hiệu cho doanh nghiệp.",
          D: "Cả 3 nội dung trên"
        },
        answer: "B",
        explanation: String.raw`Ba quyết định cốt lõi của tài chính doanh nghiệp gồm quyết định đầu tư dài hạn, quyết định tài trợ (cơ cấu và tỷ trọng các nguồn vốn) và quyết định quản trị vốn luân chuyển. Tuyển dụng nhân sự hay xây dựng thương hiệu thuộc quản trị nhân sự và marketing.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q15",
        num: 15,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Chủ sở hữu vốn ở các công ty cổ phần là",
        options: {
          A: "Chủ tịch Hội đồng Quản trị của công ty",
          B: "Ban Giám đốc công ty",
          C: "Các cổ đông",
          D: "Các chủ nợ của công ty"
        },
        answer: "C",
        explanation: String.raw`Trong công ty cổ phần, các cổ đông (shareholders) là chủ sở hữu vốn góp thực sự; Chủ tịch HĐQT và Ban Giám đốc là người đại diện/quản trị điều hành, còn trái chủ/ngân hàng là chủ nợ.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q16",
        num: 16,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Cách phân chia nguồn tài trợ cho doanh nghiệp thành nguồn vốn tạm thời và nguồn vốn thường xuyên là phân loại dựa trên tiêu chí gì?",
        options: {
          A: "Thời hạn sử dụng",
          B: "Phương thức tài trợ",
          C: "Quyền sở hữu vốn",
          D: "Phương pháp định giá tài sản"
        },
        answer: "A",
        explanation: String.raw`Phân loại nguồn tài trợ thành nguồn vốn tạm thời (ngắn hạn dưới 1 năm) và nguồn vốn thường xuyên (dài hạn và phần ngắn hạn ổn định) dựa trên tiêu chí thời hạn sử dụng vốn.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q17",
        num: 17,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án đầu tư bất kỳ sẽ có cơ hội được chọn khi NPV của nó như thế nào?",
        options: {
          A: "NPV > 0",
          B: "NPV < 0",
          C: "NPV > chi phí vốn của dự án",
          D: "NPV = chi phí vốn của dự án"
        },
        answer: "A",
        explanation: String.raw`Theo quy tắc giá trị hiện tại ròng, một dự án độc lập tạo thêm giá trị ròng cho cổ đông và có cơ hội được chấp nhận khi $\text{NPV} > 0$ (tức hiện giá dòng thu lớn hơn hiện giá chi phí đầu tư).`,
        sourceCorrection: null
      },
      {
        id: "bank3-q18",
        num: 18,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án thực hiện trong 5 năm, vốn đầu tư 76,78 triệu đồng. Ngân lưu ròng năm đầu tiên 20 triệu đồng; sau đó mỗi năm tăng gấp rưỡi năm liền kề trước đó. Nếu chi phí sử dụng vốn là 10%/năm thì thời gian hoàn vốn có chiết khấu là bao lâu?",
        options: {
          A: "5 năm",
          B: "4 năm",
          C: "3 năm",
          D: "2 năm"
        },
        answer: "C",
        explanation: String.raw`Ngân lưu các năm: $CF_1 = 20$, $CF_2 = 30$, $CF_3 = 45\text{ triệu đồng}$. Chiết khấu về hiện tại với $r = 10\%$: $PV_1 = \frac{20}{1,1} = 18,18$; $PV_2 = \frac{30}{1,1^2} = 24,79$; $PV_3 = \frac{45}{1,1^3} = 33,81\text{ triệu đồng}$. Hiện giá lũy kế đến cuối năm 3 đạt $18,18 + 24,79 + 33,81 = 76,78\text{ triệu đồng}$, vừa đủ thu hồi vốn đầu tư $76,78\text{ triệu đồng}$, nên thời gian hoàn vốn có chiết khấu là $3\text{ năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q19",
        num: 19,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án có đời sống 25 năm; vốn đầu tư 1.656 triệu đồng; ngân lưu ròng hàng năm 500 triệu đồng. Chi phí sử dụng vốn 8%/năm. Tính thời gian hoàn vốn có chiết khấu của dự án.",
        options: {
          A: "3 năm",
          B: "4 năm",
          C: "5 năm",
          D: "9 năm"
        },
        answer: "B",
        explanation: String.raw`Vì dòng tiền đều $500\text{ triệu đồng/năm}$ và chi phí vốn $8\%/\text{năm}$, hiện giá lũy kế sau 4 năm là $500 \times \frac{1 - (1,08)^{-4}}{0,08} = 500 \times 3,312127 \approx 1.656,06\text{ triệu đồng}$, vượt vốn đầu tư $1.656\text{ triệu đồng}$ đúng tại năm thứ 4.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q20",
        num: 20,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Chỉ tiêu Net Present Value (NPV) của dự án thực hiện trong n kỳ, được tính bằng:",
        options: {
          A: "Chênh lệch giữa giá trị của dòng thu sau n kỳ, với vốn đầu tư",
          B: "Chênh lệch giữa giá trị của vốn đầu tư sau n kỳ, với dòng thu của dự án",
          C: "Chênh lệch giữa hiện giá của dòng thu với hiện giá của dòng chi, sau n kỳ.",
          D: "Chênh lệch giữa hiện giá của vốn đầu tư ngay, với vốn đầu tư sau n kỳ."
        },
        answer: "C",
        explanation: String.raw`Theo định nghĩa chuẩn của $\text{NPV}$, giá trị hiện tại ròng của dự án trong $n$ kỳ là chênh lệch giữa tổng hiện giá của dòng thu và tổng hiện giá của dòng chi (bao gồm vốn đầu tư ban đầu) quy về hiện tại.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q21",
        num: 21,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án có IRR > 0 thì NPV của dự án đó như thế nào?",
        options: {
          A: "NPV > 0",
          B: "NPV = 0",
          C: "NPV < 0",
          D: "Không đủ cơ sở để nhận định"
        },
        answer: "D",
        explanation: String.raw`Biết $\text{IRR} > 0$ chưa đủ để kết luận dấu của $\text{NPV}$, vì phải so sánh $\text{IRR}$ với chi phí sử dụng vốn $r$ của dự án: nếu $\text{IRR} > r$ thì $\text{NPV} > 0$, nhưng nếu $0 < \text{IRR} < r$ thì $\text{NPV} < 0$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q22",
        num: 22,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án thực hiện trong 5 năm, ngân lưu ròng hàng năm 2 tỷ đồng/năm. Biết chi phí vốn của dự án là 10%/năm, lãi suất tái đầu tư dòng thu nhập 14%/năm. Nếu MIRR bằng 24% thì vốn đầu tư vào dự án này là bao nhiêu?",
        options: {
          A: "8 tỷ đồng",
          B: "12 tỷ đồng",
          C: "4,51 tỷ đồng",
          D: "6,58 tỷ đồng"
        },
        answer: "C",
        explanation: String.raw`Giá trị tương lai của dòng thu nhập tái đầu tư ở mức $14\%/\text{năm}$ tại năm thứ 5 là $TV = 2 \times \frac{(1,14)^5 - 1}{0,14} \approx 2 \times 6,610104 = 13,2202\text{ tỷ đồng}$. Từ công thức $(1 + \text{MIRR})^5 = \frac{TV}{I_0}$, vốn đầu tư ban đầu là $I_0 = \frac{13,2202}{(1,24)^5} = \frac{13,2202}{2,931625} \approx 4,51\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q23",
        num: 23,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án có IRR = 20%. Nếu suất thu lợi trung bình trên thị trường hiện hành là 14%, thì đây là dự án:",
        options: {
          A: "Hấp dẫn",
          B: "Không hấp dẫn",
          C: "Bị loại ngay",
          D: "Cần xem xét lại"
        },
        answer: "A",
        explanation: String.raw`Vì suất sinh lời nội tại của dự án ($\text{IRR} = 20\%$) cao hơn suất sinh lời yêu cầu/chi phí vốn trên thị trường ($14\%$), dự án có $\text{NPV} > 0$ nên đây là dự án hấp dẫn đáng đầu tư.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q24",
        num: 24,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án đầu tư bất kỳ sẽ bị loại khi có IRR như thế nào?",
        options: {
          A: "IRR > chi phí vốn của dự án",
          B: "IRR < chi phí vốn của dự án",
          C: "IRR = chi phí vốn của dự án",
          D: "IRR < 0"
        },
        answer: "B",
        explanation: String.raw`Với dự án có dòng tiền thông thường, khi $\text{IRR} < r$ (chi phí vốn của dự án) thì $\text{NPV} < 0$, dự án làm giảm giá trị doanh nghiệp nên bị loại.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q25",
        num: 25,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Dự án A có vốn đầu tư 400 triệu đồng, thực hiện trong 3 năm; ngân lưu ròng mỗi năm lần lượt là 200 triệuđ; 300 triệuđ và 90 triệuđ. Biết chi phí vốn của dự án là 11%/năm, lãi suất tái đầu tư dòng thu nhập 14%/năm. Tính MIRR của dự án.",
        options: {
          A: "20%",
          B: "28%",
          C: "26,7%",
          D: "17,9%"
        },
        answer: "A",
        explanation: String.raw`Giá trị tương lai của dòng ngân lưu tái đầu tư ở mức $14\%/\text{năm}$ tại năm 3 là $TV = 200(1,14)^2 + 300(1,14) + 90 = 259,92 + 342,00 + 90 = 691,92\text{ triệu đồng}$. Suy ra $\text{MIRR} = \left(\frac{691,92}{400}\right)^{1/3} - 1 = (1,7298)^{1/3} - 1 \approx 20,04\% \approx 20\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q26",
        num: 26,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án có vốn đầu tư 462.630.000 đồng, ngân lưu ròng từ năm nhất đến năm thứ ba, lần lượt là: 100trđ, 200trđ, 400trđ. Biết lãi suất chiết khấu dòng tiền 15%/năm. Dự án có IRR là:",
        options: {
          A: "32%/ năm",
          B: "19%/ năm",
          C: "29%/ năm",
          D: "15%/ năm"
        },
        answer: "B",
        explanation: String.raw`Tìm $r$ sao cho $\text{NPV}(r) = -462,63 + \frac{100}{1+r} + \frac{200}{(1+r)^2} + \frac{400}{(1+r)^3} = 0$. Thử $r = 19\%$: $\frac{100}{1,19} + \frac{200}{1,19^2} + \frac{400}{1,19^3} = 84,03 + 141,23 + 237,37 = 462,63\text{ triệu đồng} \Rightarrow \text{NPV} = 0$. Vậy $\text{IRR} = 19\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q27",
        num: 27,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Trong 4 năm học đại học, vào mỗi cuối tháng bạn đều gửi vào ngân hàng 1 triệu đồng với lãi suất 2%/tháng ghép lãi tháng. Sau 1 tháng, tính từ ngày kết thúc 4 năm học, số dư của khoản tiền gửi này là (lấy tròn số)?",
        options: {
          A: "79,4 triệu đồng",
          B: "86,3 triệu đồng",
          C: "85,7 triệu đồng",
          D: "80,9 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Trong 4 năm học ($n = 48$ tháng), cuối mỗi tháng gửi $1\text{ triệu đồng}$ với lãi suất $r = 2\%/\text{tháng}$. Giá trị tích lũy ngay cuối tháng thứ 48 là $FV_{48} = 1 \times \frac{(1,02)^{48} - 1}{0,02} \approx 79,3535\text{ triệu đồng}$. Sau thêm 1 tháng nữa (tháng 49), số dư tiếp tục sinh lãi 1 tháng: $FV_{49} = 79,3535 \times 1,02 \approx 80,94\text{ triệu đồng} \approx 80,9\text{ triệu đồng}$. Bẫy phổ biến: chọn 79,4 triệu đồng do quên tính thêm 1 tháng lãi cuối.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q28",
        num: 28,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu lãi suất năm nay là 10% và năm tới là 15%; theo phương pháp lãi đơn, muốn nhận được 100 triệu đồng trong 2 năm tới thì bạn cần đầu tư ngay bao nhiêu?",
        options: {
          A: "80,00 triệu đồng",
          B: "79,051 triệu đồng",
          C: "125,00 triệu đồng",
          D: "86,957 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Theo phương pháp lãi đơn với lãi suất thay đổi theo năm: $FV = PV \times (1 + r_1 + r_2) = PV \times (1 + 0,10 + 0,15) = 1,25 \times PV$. Do đó vốn cần đầu tư ngay là $PV = \frac{100}{1,25} = 80,00\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q29",
        num: 29,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Gửi tiền ngân hàng lãi suất 8%/năm. Nếu nền kinh tế có tỷ lệ lạm phát 12%/năm thì lãi suất thực của khoản tiền gửi này là?",
        options: {
          A: "dương 21,74%/năm",
          B: "âm 4,35%/năm",
          C: "âm 3,57%/năm",
          D: "dương 3,70%/năm"
        },
        answer: "C",
        explanation: String.raw`Áp dụng phương trình Fisher chính xác $(1 + R) = (1 + r)(1 + h)$: $r = \frac{1 + 0,08}{1 + 0,12} - 1 = \frac{1,08}{1,12} - 1 \approx -3,57\%/\text{năm}$ (âm 3,57%/năm).`,
        sourceCorrection: null
      },
      {
        id: "bank3-q30",
        num: 30,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Doanh nghiệp Bến Thành vay 50 triệu đồng, lãi suất 13%/năm, ghép lãi bán niên, trong kỳ hạn 2,5 năm. Khi đáo hạn, số tiền lãi công ty phải trả cho chủ nợ là?",
        options: {
          A: "68,5 triệu đồng",
          B: "14,3 triệu đồng",
          C: "18,5 triệu đồng",
          D: "42,1 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Kỳ hạn 2,5 năm ghép lãi bán niên gồm $m \times t = 2 \times 2,5 = 5$ kỳ, lãi suất mỗi kỳ $6\text{ tháng}$ là $\frac{13\%}{2} = 6,5\%$. Tổng số tiền trả khi đáo hạn là $FV = 50 \times (1,065)^5 \approx 68,504\text{ triệu đồng}$, nên tiền lãi phải trả là $68,504 - 50 \approx 18,5\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q31",
        num: 31,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Các công thức tính thời giá tiền tệ thường được ứng dụng trong:",
        options: {
          A: "Lập lịch thu nợ, lịch trả nợ",
          B: "Đánh giá hiệu quả đầu tư",
          C: "Định giá chứng khoán",
          D: "Tất cả"
        },
        answer: "D",
        explanation: String.raw`Các công thức thời giá tiền tệ (PV, FV, niên kim) là nền tảng cho mọi bài toán tài chính: lập lịch trả nợ góp, thẩm định hiệu quả dự án đầu tư (NPV/IRR) và định giá trái phiếu/cổ phiếu.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q32",
        num: 32,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một căn hộ nhỏ với 2 phòng ngủ có giá hiện tại là 1 tỷ đồng, và giá nhà tăng 4%/năm. Bạn dự tính sẽ tậu 1 căn như vậy sau 10 năm nữa. Ngay bây giờ bạn gởi vào ngân hàng 100 triệu đồng và sau đó cuối mỗi tháng sẽ gởi tiếp một số tiền trong suốt 10 năm. Vậy hàng tháng số tiền phải gửi là bao nhiêu biết lãi suất tiền gửi là 1%/tháng (nhập lãi tháng).",
        options: {
          A: "90 triệu đồng",
          B: "5 triệu đồng",
          C: "5,955 triệu đồng",
          D: "6,747 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Giá căn hộ sau 10 năm: $FV_{\text{nhà}} = 1.000 \times (1,04)^{10} \approx 1.480,244\text{ triệu đồng}$. Khoản gửi ban đầu 100 triệu đồng sau 120 tháng (1%/tháng) đạt $FV_{100} = 100 \times (1,01)^{120} \approx 330,039\text{ triệu đồng}$. Phần còn thiếu cần tích lũy bằng tiền gửi cuối mỗi tháng là $1.480,244 - 330,039 = 1.150,205\text{ triệu đồng}$. Suy ra $PMT = \frac{1.150,205 \times 0,01}{(1,01)^{120} - 1} = \frac{11,50205}{2,300387} \approx 5,00\text{ triệu đồng/tháng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q33",
        num: 33,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một trái phiếu kho bạc kỳ hạn 5 năm, lãi suất 9%/năm, tính lãi đơn, giá phát hành bằng mệnh giá. Khi đáo hạn, trái chủ sẽ nhận được 50 triệu đồng (gồm trái tức và mệnh giá được hoàn trái). Hỏi mệnh giá trái phiếu là bao nhiêu?",
        options: {
          A: "32,50 triệu đồng",
          B: "45,87 triệu đồng",
          C: "34,48 triệu đồng",
          D: "50 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Áp dụng công thức lãi đơn cho 5 năm với lãi suất $9\%/\text{năm}$: $FV = M \times (1 + 5 \times 0,09) = 1,45 M = 50\text{ triệu đồng}$. Suy ra mệnh giá trái phiếu là $M = \frac{50}{1,45} \approx 34,48\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q34",
        num: 34,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một người 55 tuổi, thực hiện trích từ thu nhập số tiền 24 triệu đồng/năm để đầu tư. Việc này được thực hiện đều đặn hàng cuối năm, với lãi suất 10%/năm ghép lãi năm; kỳ trích đầu tiên là 1 năm sau thời điểm hiện tại; thì ngày về hưu (sau 5 năm nữa) người này có được bao nhiêu tiền tích lũy?",
        options: {
          A: "111,5 triệu đồng",
          B: "146,5 triệu đồng",
          C: "120 triệu đồng",
          D: "386,5 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Đây là dòng tiền đều cuối kỳ với $PMT = 24\text{ triệu đồng}$, $r = 10\%/\text{năm}$, $n = 5$ năm: $FV = 24 \times \frac{(1,10)^5 - 1}{0,10} = 24 \times 6,1051 \approx 146,52\text{ triệu đồng} \approx 146,5\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q35",
        num: 35,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Với cùng một số tiền ban đầu và một lãi suất tích lũy. Nếu kỳ hạn khác nhau thì giá trị tương lai tính được sẽ như thế nào?",
        options: {
          A: "Kỳ hạn càng dài, giá trị tương lai càng nhỏ.",
          B: "Kỳ hạn càng ngắn, giá trị tương lai càng lớn",
          C: "Kỳ hạn càng dài, giá trị tương lai càng lớn",
          D: "Không chịu ảnh hưởng của kỳ hạn"
        },
        answer: "C",
        explanation: String.raw`Với $PV > 0$ và lãi suất $r > 0$, công thức $FV = PV(1 + r)^n$ (hoặc $PV(1 + nr)$) là hàm đồng biến theo số kỳ hạn $n$: kỳ hạn càng dài thì giá trị tương lai càng lớn.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q36",
        num: 36,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn mua tín phiếu kho bạc kỳ hạn một năm, mệnh giá 30 triệu đồng. Hỏi bạn có thể mua tín phiếu này giá tối đa là bao nhiêu để có được tỷ suất sinh lợi 20%/năm?",
        options: {
          A: "15 triệu đồng",
          B: "25 triệu đồng",
          C: "23 triệu đồng",
          D: "24 trđ"
        },
        answer: "B",
        explanation: String.raw`Giá mua tối đa chính là hiện giá của mệnh giá 30 triệu đồng chiết khấu 1 năm ở mức sinh lời yêu cầu 20%/năm: $P_{\max} = \frac{30}{1 + 0,20} = 25\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q37",
        num: 37,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một căn nhà có giá thị trường hiện hành 4,157 tỷ đồng. Nếu người mua trả ngay 40%, còn lại trả góp trong 12 năm vào cuối mỗi năm, số tiền 500 triệu đồng/lần. Lãi suất của khoản mua nhà trả góp này là:",
        options: {
          A: "6 %/năm",
          B: "29 %/năm",
          C: "10 %/năm",
          D: "17 %/năm"
        },
        answer: "D",
        explanation: String.raw`Số tiền vay trả góp là $PV = 4.157 \times (1 - 40\%) = 2.494,2\text{ triệu đồng}$. Trả cuối mỗi năm $PMT = 500\text{ triệu đồng}$ trong $n = 12\text{ năm}$ cho $\text{PVIFA}(r, 12) = \frac{2.494,2}{500} = 4,9884$. Thử với $r = 17\%/\text{năm}$: $\frac{1 - (1,17)^{-12}}{0,17} = 4,9884$, khớp chính xác $17\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q38",
        num: 38,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Với 500 triệu đồng vốn đầu tư, tỷ suất sinh lời trên vốn của thương vụ đầu tiên là 10%, thương vụ thứ 2 là 8%. Cho biết tỷ suất sinh lời trên vốn của cả hai thương vụ là bao nhiêu? Biết toàn bộ thu nhập của thương vụ đầu tiên được đầu tư hết vào thương vụ thứ 2.",
        options: {
          A: "18 %",
          B: "18,8%",
          C: "18,2%",
          D: "18,5 %"
        },
        answer: "B",
        explanation: String.raw`Khi toàn bộ gốc và lãi thương vụ 1 được tái đầu tư vào thương vụ 2 (lãi kép qua 2 kỳ): tổng tỷ suất sinh lời tích lũy là $(1 + 0,10)(1 + 0,08) - 1 = 1,188 - 1 = 18,8\%$ (số tiền thu về $500 \times 1,188 = 594\text{ triệu đồng}$).`,
        sourceCorrection: null
      },
      {
        id: "bank3-q39",
        num: 39,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một khoản vay 100 triệu đồng kỳ hạn 18 tháng. Khi đáo hạn, người vay phải trả 155,970 triệu đồng vốn và lãi. Vậy lãi suất tiền vay là bao nhiêu %/tháng?",
        options: {
          A: "2,82%",
          B: "1,47%",
          C: "2,5%",
          D: "5,6%"
        },
        answer: "C",
        explanation: String.raw`Từ $FV = PV(1 + r)^{18}$, ta có $(1 + r)^{18} = \frac{155,970}{100} = 1,55970 \Rightarrow r = (1,55970)^{1/18} - 1 \approx 0,025 = 2,5\%/\text{tháng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q40",
        num: 40,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một nhà đầu tư thu được 1 tỷ đồng sau 2 năm. Biết suất sinh lời hàng tháng của người này là 2%/tháng trong năm đầu, và 3%/tháng trong năm thứ hai. Lãi nhập vốn tiếp tục kinh doanh. Tính số vốn đầu tư của người này 2 năm trước?",
        options: {
          A: "553 triệu đồng",
          B: "593 triệu đồng",
          C: "952 triệu đồng",
          D: "626 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Giá trị tương lai sau 24 tháng gồm 12 tháng đầu lãi suất $2\%/\text{tháng}$ và 12 tháng sau lãi suất $3\%/\text{tháng}$: $PV = \frac{1.000}{(1,02)^{12} \times (1,03)^{12}} = \frac{1.000}{1,26824 \times 1,42576} \approx \frac{1.000}{1,80821} \approx 553,03\text{ triệu đồng} \approx 553\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q41",
        num: 41,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Khoản tiền gửi có kỳ hạn một năm, lãi suất công bố 15%/năm, ngân hàng ghép lãi hàng tháng, phát biểu nào sau đây là đúng:",
        options: {
          A: "Lãi suất 15%/năm là lãi suất hiệu dụng",
          B: "Lãi suất người gửi tiền được nhận là 15%/năm",
          C: "Lãi suất người gửi tiền được nhận là 16,08%/năm",
          D: "Lãi suất người gửi tiền được nhận là 3,75%/quý"
        },
        answer: "C",
        explanation: String.raw`Lãi suất $15\%/\text{năm}$ ghép lãi hàng tháng là lãi suất danh nghĩa công bố (APR). Lãi suất hiệu dụng năm (EAR) người gửi thực nhận là $\left(1 + \frac{0,15}{12}\right)^{12} - 1 \approx 16,08\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q42",
        num: 42,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Lãi suất hiệu dụng năm (365 ngày) của chứng khoán ngắn hạn là 7%. Lãi suất hiệu dụng ngày của chứng khoán là:",
        options: {
          A: "0,01854 %",
          B: "0,01918 %",
          C: "0,01880 %",
          D: "0,01764 %"
        },
        answer: "A",
        explanation: String.raw`Quy đổi lãi suất hiệu dụng năm (365 ngày) sang lãi suất hiệu dụng ngày: $r_{\text{ngày}} = (1 + 0,07)^{1/365} - 1 \approx 0,00018538 = 0,01854\%$. Bẫy: lấy $7\% / 365 = 0,01918\%$ (phương án B) chỉ là lãi suất danh nghĩa ngày, không phải lãi suất hiệu dụng.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q43",
        num: 43,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu bạn đầu tư 100 triệu đồng với suất sinh lợi 8%/năm (lãi nhập vốn hàng năm); thì sau bao nhiêu năm vốn của bạn trở thành gấp đôi số ban đầu?",
        options: {
          A: "8 năm",
          B: "9 năm",
          C: "12 năm",
          D: "13 năm"
        },
        answer: "B",
        explanation: String.raw`Giải phương trình $(1,08)^n = 2 \Rightarrow n = \frac{\ln 2}{\ln 1,08} \approx 9,006\text{ năm} \approx 9\text{ năm}$ (khớp quy tắc 72: $\frac{72}{8} = 9\text{ năm}$).`,
        sourceCorrection: null
      },
      {
        id: "bank3-q44",
        num: 44,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn trúng một giải thưởng và được quyền chọn 1 trong 4 hình thức nhận giải sau đây. Để có lợi nhất về mặt thời giá tiền tệ, bạn sẽ chọn hình thức nhận giải nào; nếu lãi suất chiết khấu dòng tiền là 20%/năm.",
        options: {
          A: "Nhận ngay 25 triệu đồng",
          B: "Cuối năm nay nhận 10trđ và cuối năm sau nhận 22 trđ",
          C: "Nhận ngay 8 trđ, cuối năm sau nhận 9 trđ và cuối năm tiếp theo nhận 17 triệu",
          D: "Nhận ngay 15 trđ và cuối năm sau nhận 16 trđ"
        },
        answer: "D",
        explanation: String.raw`Quy các phương án về hiện giá (triệu đồng) với $r = 20\%/\text{năm}$: (A) $PV = 25,00$; (B) $PV = \frac{10}{1,2} + \frac{22}{1,2^2} = 8,33 + 15,28 = 23,61$; (C) $PV = 8 + \frac{9}{1,2} + \frac{17}{1,2^2} = 8 + 7,50 + 11,81 = 27,31$; (D) $PV = 15 + \frac{16}{1,2} = 15 + 13,33 = 28,33$. Phương án D có hiện giá cao nhất.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q45",
        num: 45,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một lãi suất năm, tính lãi bán niên sẽ được công bố là bao nhiêu; để có lãi suất hiệu dụng là 8%/năm.",
        options: {
          A: "7,85%/năm",
          B: "5,91%/năm",
          C: "23,54%/năm",
          D: "11,77%/năm"
        },
        answer: "A",
        explanation: String.raw`Từ $\text{EAR} = \left(1 + \frac{\text{APR}}{2}\right)^2 - 1 = 8\%$, suy ra $\text{APR} = 2 \times \left[(1,08)^{1/2} - 1\right] \approx 2 \times 0,03923 = 7,846\% \approx 7,85\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q46",
        num: 46,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu bạn mua kỳ phiếu ngân hàng tại ngày phát hành, mệnh giá 10 triệu đồng; kỳ hạn 3 năm; lãi suất các năm lần lượt là 8%; 10% và 12%/năm (lãi đơn), khi đáo hạn bạn nhận được bao nhiêu tiền?",
        options: {
          A: "13,31 triệu đồng",
          B: "14,00 triệu đồng",
          C: "15,00 triệu đồng",
          D: "13,00 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Theo quy tắc lãi đơn qua 3 năm với lãi suất $8\%, 10\%, 12\%$: tổng tiền nhận được khi đáo hạn là $FV = 10 \times (1 + 0,08 + 0,10 + 0,12) = 10 \times 1,30 = 13,00\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q47",
        num: 47,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Hôm nay, bạn mở hai sổ tiền gửi; một sổ kỳ hạn 5 năm và sổ kia kỳ hạn 8 năm. Lãi suất và phương thức tính lãi đối với hai sổ là như nhau. Tại thời điểm đáo hạn của mỗi sổ, bạn nhận được số tiền như nhau. Điều này chứng tỏ:",
        options: {
          A: "Hai sổ trên có số tiền gửi bằng nhau",
          B: "Sổ kỳ hạn ngắn có số tiền gửi nhiều hơn",
          C: "Sổ kỳ hạn dài có số tiền gửi nhiều hơn",
          D: "Tình huống nói trên không bao giờ xảy ra"
        },
        answer: "B",
        explanation: String.raw`Với cùng một giá trị tương lai $FV$ và cùng lãi suất $r > 0$, theo công thức $PV = \frac{FV}{(1 + r)^n}$, kỳ hạn $n$ càng ngắn thì hệ số chiết khấu $(1 + r)^n$ càng nhỏ nên số tiền gửi ban đầu $PV$ phải lớn hơn.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q48",
        num: 48,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Doanh nghiệp thực hiện chương trình khuyến mãi bán hàng giảm giá, nhưng vẫn tăng doanh thu khi:",
        options: {
          A: "% giảm của sản lượng tiêu thụ cao hơn % giảm của giá bán",
          B: "% tăng của sản lượng tiêu thụ bằng với % giảm của giá bán",
          C: "% tăng của sản lượng tiêu thụ cao hơn % giảm của giá bán",
          D: "% tăng của sản lượng tiêu thụ thấp hơn % giảm của giá bán"
        },
        answer: "C",
        explanation: String.raw`Doanh thu $S = P \times Q$. Khi giảm giá bán theo tỷ lệ $d$, sản lượng phải tăng theo tỷ lệ $g$ sao cho $(1 - d)(1 + g) > 1 \Leftrightarrow g > \frac{d}{1 - d} > d$. Như vậy điều kiện cần là % tăng của sản lượng tiêu thụ phải cao hơn % giảm của giá bán.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q49",
        num: 49,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Công ty A có EBIT hàng năm 10 tỷ đồng với ROI = 20%. Nếu chỉ sử dụng vốn chủ sở hữu, với giá hiện tại mỗi cổ phần là 10.000 đồng, thì EPS của công ty là bao nhiêu? Biết thuế suất thuế TNDN 20%",
        options: {
          A: "1.600 đồng",
          B: "1.500 đồng",
          C: "1.875 đồng",
          D: "1.250 đồng"
        },
        answer: "A",
        explanation: String.raw`Từ $\text{ROI} = \frac{\text{EBIT}}{\text{Tổng vốn}} = 20\%$, suy ra tổng vốn (100% vốn chủ sở hữu) là $E = \frac{10}{0,20} = 50\text{ tỷ đồng}$. Với giá $10.000\text{ đồng/CP}$, số cổ phần là $\frac{50\text{ tỷ}}{10.000} = 5\text{ triệu CP}$. Lợi nhuận sau thuế $\text{EAT} = 10 \times (1 - 0,20) = 8\text{ tỷ đồng}$, nên $\text{EPS} = \frac{8\text{ tỷ}}{5\text{ triệu}} = 1.600\text{ đồng/CP}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q50",
        num: 50,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Hệ số bảo đảm nợ cho biết: có bao nhiêu đồng vốn chủ sở hữu bảo đảm cho một đồng nợ vay. Công thức tính của nó là:",
        options: {
          A: "Vốn chủ sở hữu/nợ phải trả",
          B: "Nợ phải trả / vốn chủ sở hữu",
          C: "Các khoản phải trả/vốn chủ sở hữu",
          D: "Vay dài hạn/vốn chủ sở hữu"
        },
        answer: "A",
        explanation: String.raw`Hệ số bảo đảm nợ (Equity-to-Debt ratio) phản ánh cứ 1 đồng nợ phải trả được bảo đảm bởi bao nhiêu đồng vốn chủ sở hữu, tính bằng công thức $\frac{\text{Vốn chủ sở hữu}}{\text{Nợ phải trả}}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q51",
        num: 51,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Trong kỳ, doanh nghiệp có lợi nhuận ròng 176 triệu đồng; lãi tiền vay phải trả 30 triệu; thuế suất thuế TNDN 20%. Lợi nhuận trước lãi và thuế (EBIT) là bao nhiêu?",
        options: {
          A: "170,8 triệu đồng",
          B: "250 triệu đồng",
          C: "110,8 triệu đồng",
          D: "190 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Từ $\text{EAT} = \text{EBT}(1 - T) = 176\text{ triệu đồng}$, ta tính được $\text{EBT} = \frac{176}{1 - 0,20} = 220\text{ triệu đồng}$. Cộng lại chi phí lãi vay $I = 30\text{ triệu đồng}$, ta có $\text{EBIT} = 220 + 30 = 250\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q52",
        num: 52,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Công ty có tổng vốn kinh doanh 4.000 triệu đồng; vốn chủ sở hữu 1.200 triệu đồng. Hệ số nợ trên tổng vốn là:",
        options: {
          A: "0,2",
          B: "0,7",
          C: "0,5",
          D: "0,3"
        },
        answer: "B",
        explanation: String.raw`Tổng nợ phải trả là $D = V - E = 4.000 - 1.200 = 2.800\text{ triệu đồng}$. Hệ số nợ trên tổng vốn là $\frac{D}{V} = \frac{2.800}{4.000} = 0,7$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q53",
        num: 53,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Năm 2014, EPS của công ty là 4.000 đồng/CP, đã tăng lên thành 9.000 đồng/CP vào năm 2018. Tỷ lệ trả cổ tức là 30% và không đổi qua các năm. Tốc độ tăng trưởng cổ tức bình quân của công ty trong thời gian vừa qua là:",
        options: {
          A: "12,5%/năm",
          B: "15,8%/năm",
          C: "22,5%/năm",
          D: "25%/năm"
        },
        answer: "C",
        explanation: String.raw`Vì tỷ lệ trả cổ tức không đổi ở mức 30%, tốc độ tăng trưởng cổ tức bình quân $g$ đúng bằng tốc độ tăng trưởng kép hàng năm của EPS từ 2014 đến 2018 ($n = 4$ năm): $g = \left(\frac{9.000}{4.000}\right)^{1/4} - 1 = (2,25)^{0,25} - 1 \approx 22,47\% \approx 22,5\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank3-q54",
        num: 54,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Khi lợi tức đầu tư từ vốn chủ (ROE) và tỷ lệ cổ tức so với thu nhập (DPS/EPS) không thay đổi; thì tăng trưởng lợi nhuận dành cho cổ đông thường (g) sẽ:",
        options: {
          A: "Tăng trưởng theo thời gian",
          B: "Giữ nguyên",
          C: "Giảm theo thời gian",
          D: "Lớn hơn ROE"
        },
        answer: "B",
        explanation: String.raw`Tốc độ tăng trưởng bền vững của lợi nhuận/cổ tức là $g = \text{ROE} \times b = \text{ROE} \times \left(1 - \frac{\text{DPS}}{\text{EPS}}\right)$. Khi cả $\text{ROE}$ và tỷ lệ chi trả cổ tức $\frac{\text{DPS}}{\text{EPS}}$ không đổi thì $g$ giữ nguyên.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-bank-4",
    title: "Đề Luyện KTHP số 4 — Đòn bẩy, Hòa vốn & Cấu trúc vốn",
    subtitle: "49 câu trắc nghiệm chuyên sâu Đòn bẩy, Điểm hòa vốn, EBIT–EPS, M&M & Nguồn vốn",
    category: "core",
    badge: "12 Chương",
    durationMinutes: 75,
    sourceNote: "Nguồn: Ngân hàng 240 câu TCDN UEH (đã kiểm chứng toán học)",
    questions: [
      {
        id: "bank4-q1",
        num: 1,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Một dự án có định phí 500 triệu đồng; giá bán và biến phí đơn vị lần lượt là 1,5 triệu đồng và 1 triệu đồng. Muốn dự án đạt mức EBIT = 1 tỷ đồng, thì phải sản xuất và tiêu thụ được bao nhiêu sản phẩm?",
        options: {
          A: "1.000 SP",
          B: "3.000 SP",
          C: "600 SP",
          D: "750 SP"
        },
        answer: "B",
        explanation: String.raw`Từ công thức $\text{EBIT} = Q(P - VC) - FC$, sản lượng cần tiêu thụ để đạt $\text{EBIT} = 1.000\text{ triệu đồng}$ là: $Q = \frac{FC + \text{EBIT}}{P - VC} = \frac{500 + 1.000}{1,5 - 1} = 3.000\text{ sản phẩm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q2",
        num: 2,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Sự thay đổi cơ cấu vốn của doanh nghiệp sẽ ảnh hưởng đến chỉ tiêu nào sau đây",
        options: {
          A: "ROI",
          B: "ROE",
          C: "EBITDA",
          D: "Tất cả các chỉ tiêu trên"
        },
        answer: "B",
        explanation: String.raw`Thay đổi cơ cấu vốn (tỷ trọng nợ và vốn chủ sở hữu) làm thay đổi chi phí lãi vay và quy mô vốn chủ sở hữu $E$, do đó tác động trực tiếp đến $\text{ROE} = \frac{\text{EAT}}{E}$. Các chỉ tiêu $\text{EBITDA}$ và $\text{ROI} = \frac{\text{EBIT}}{\text{Tổng vốn}}$ phản ánh hiệu quả hoạt động trước tài trợ nên không đổi.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q3",
        num: 3,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Một dự án, dự kiến có doanh thu thuần 14 tỷ đồng; Tổng chi phí phát sinh gồm vật tư 2,5 tỷ đồng; tiền lương trực tiếp 1,5 tỷ đồng; chi phí quản lý chung 1 tỷ đồng. Doanh thu hòa vốn (Sbe) của dự án là?",
        options: {
          A: "5 tỷ đồng",
          B: "3 tỷ đồng",
          C: "2,5 tỷ đồng",
          D: "1,4 tỷ đồng"
        },
        answer: "D",
        explanation: String.raw`Tổng biến phí $VC = 2,5 + 1,5 = 4\text{ tỷ đồng}$, tỷ lệ biến phí trên doanh thu là $\frac{VC}{S} = \frac{4}{14} = \frac{2}{7}$, định phí $FC = 1\text{ tỷ đồng}$. Doanh thu hòa vốn: $S_{BE} = \frac{FC}{1 - VC/S} = \frac{1}{1 - 4/14} = \frac{14}{10} = 1,4\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q4",
        num: 4,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Khi so sánh giữa hai phương án nguồn tài trợ; để phát huy được lợi ích của đòn bẩy tài chính, EBIT hoạt động của doanh nghiệp phải như thế nào so với EBIT bàng quan của 2 cơ cấu vốn đó.",
        options: {
          A: "Bằng EBIT bàng quan của 2 phương án so sánh.",
          B: "Lớn hơn EBIT bàng quan của 2 phương án so sánh.",
          C: "Nhỏ hơn EBIT bàng quan của 2 phương án so sánh.",
          D: "Tất cả các câu trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Tại điểm bàng quan $\text{EBIT}^*$, hai phương án tài trợ cho cùng một mức $\text{EPS}$. Khi $\text{EBIT} > \text{EBIT}^*$, phương án có đòn bẩy tài chính cao hơn (sử dụng nhiều nợ hơn) sẽ tạo ra $\text{EPS}$ cao hơn nhờ đòn bẩy dương.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q5",
        num: 5,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Phát biểu nào dưới đây là sai:",
        options: {
          A: "Tỷ số nợ trên tổng vốn tăng không tác động tới EBITDA",
          B: "Tỷ số nợ trên tổng vốn tăng không tác động tới EBIT",
          C: "Tỷ số nợ trên tổng vốn tăng không tác động tới ROE",
          D: "Tỷ số nợ trên tổng vốn tăng không tác động tới ROI"
        },
        answer: "C",
        explanation: String.raw`Phát biểu C sai vì khi tỷ số nợ trên tổng vốn tăng, chi phí lãi vay thay đổi và vốn chủ sở hữu $E$ giảm tương ứng, làm thay đổi $\text{ROE} = \frac{(\text{EBIT} - I)(1 - T)}{E}$. Các chỉ tiêu $\text{EBITDA}$, $\text{EBIT}$ và $\text{ROI} = \frac{\text{EBIT}}{\text{Tổng vốn}}$ đều nằm trước phần tài trợ nên không bị ảnh hưởng.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q6",
        num: 6,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Tỷ suất sinh lời nào không chịu sự tác động của đòn bẩy tài chính (FL)?",
        options: {
          A: "ROE (Return on Equity)",
          B: "ROI (Return on Investment)",
          C: "ROS (Return on Sales)",
          D: "Tất cả các chỉ tiêu trên"
        },
        answer: "B",
        explanation: String.raw`$\text{ROI} = \frac{\text{EBIT}}{\text{Tổng vốn đầu tư}}$ đo lường hiệu quả sinh lời của tài sản trước khi trừ lãi vay, nên không chịu tác động của đòn bẩy tài chính (FL). Ngược lại, $\text{ROE}$ và $\text{ROS} = \frac{\text{EAT}}{\text{Doanh thu}}$ đều dùng $\text{EAT}$ sau lãi vay nên chịu ảnh hưởng của FL.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q7",
        num: 7,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Ý nghĩa nào đúng khi nói đến DFL của doanh nghiệp?",
        options: {
          A: "Mức phóng đại % thay đổi của EBIT so với % thay đổi của doanh thu",
          B: "Mức phóng đại % thay đổi của EPS so với % thay đổi của doanh thu.",
          C: "Mức phóng đại % thay đổi của EPS so với % thay đổi của EBIT",
          D: "Hệ số nợ trên tổng vốn kinh doanh của doanh nghiệp."
        },
        answer: "C",
        explanation: String.raw`Độ bẩy tài chính $\text{DFL} = \frac{\%\Delta\text{EPS}}{\%\Delta\text{EBIT}}$ đo lường mức độ phóng đại phần trăm thay đổi của $\text{EPS}$ khi $\text{EBIT}$ thay đổi 1%.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q8",
        num: 8,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty A chuyên sản xuất một loại sản phẩm, giá bán đơn vị: 20.000 đồng, biến phí đơn vị: 15.000 đồng. Sản lượng hòa vốn của công ty là: 160.000 SP. Định phí hoạt động cả năm của công ty là:",
        options: {
          A: "700 triệu đồng",
          B: "800 triệu đồng",
          C: "900 triệu đồng",
          D: "950 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Từ công thức sản lượng hòa vốn $Q_{BE} = \frac{FC}{P - VC}$, định phí hoạt động cả năm là $FC = Q_{BE} \times (P - VC) = 160.000 \times (20.000 - 15.000) = 800.000.000\text{ đồng} = 800\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q9",
        num: 9,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Hai phương án có sản lượng hòa vốn bằng nhau là hai phương án:",
        options: {
          A: "Có điểm hòa vốn cùng nằm trên một đường thẳng vuông góc với trục chi phí",
          B: "Có điểm hòa vốn cùng nằm trên một đường thẳng vuông góc với trục sản lượng",
          C: "Luôn có điểm hòa vốn khác nhau",
          D: "Luôn có điểm hòa vốn trùng nhau"
        },
        answer: "B",
        explanation: String.raw`Trên đồ thị hòa vốn kinh điển (trục hoành là sản lượng $Q$, trục tung là doanh thu/chi phí), hai phương án có cùng sản lượng hòa vốn $Q_{BE}$ sẽ có hai điểm hòa vốn cùng nằm trên đường thẳng đứng $Q = Q_{BE}$, tức vuông góc với trục sản lượng.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q10",
        num: 10,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Tại mức sản lượng 12.000 sản phẩm, công ty hòa vốn. Vậy tại mức sản lượng 60.000 SP thì DOL bằng bao nhiêu?",
        options: {
          A: "1,5",
          B: "1,25",
          C: "2,25",
          D: "2,5"
        },
        answer: "B",
        explanation: String.raw`Áp dụng công thức rút gọn của đòn bẩy hoạt động theo sản lượng hòa vốn: $\text{DOL} = \frac{Q}{Q - Q_{BE}} = \frac{60.000}{60.000 - 12.000} = \frac{60.000}{48.000} = 1,25$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q11",
        num: 11,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Giải pháp nào dưới đây không phải là giải pháp để giảm rủi ro kinh doanh:",
        options: {
          A: "Đa dạng mặt hàng",
          B: "Đa dạng thị trường tiêu thụ",
          C: "Giảm tỷ số nợ trên tổng vốn",
          D: "Đa dạng khách hàng"
        },
        answer: "C",
        explanation: String.raw`Đa dạng hóa mặt hàng, thị trường và khách hàng giúp ổn định doanh thu và EBIT, qua đó giảm rủi ro kinh doanh. Trong khi đó, giảm tỷ số nợ trên tổng vốn là giải pháp giảm rủi ro tài chính, không phải rủi ro kinh doanh.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q12",
        num: 12,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Chỉ tiêu nào là thước đo sự tác động của định phí đến kết quả hoạt động kinh doanh của doanh nghiệp?",
        options: {
          A: "D/E",
          B: "DFL",
          C: "DOL",
          D: "Tất cả đều sai"
        },
        answer: "C",
        explanation: String.raw`Độ bẩy hoạt động ($\text{DOL}$) đo lường mức độ nhạy cảm của $\text{EBIT}$ trước sự thay đổi của doanh thu/sản lượng, phản ánh trực tiếp tác động của định phí hoạt động ($FC$) lên kết quả kinh doanh.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q13",
        num: 13,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Dự án sản xuất và tiêu thụ 3.000 SP, giá bán thuần 200.000 đồng/SP. Chi phí phát sinh tổng cộng gồm: vật tư 360 triệu đồng; tiền lương trực tiếp 60 triệu đồng; chi phí quản lý chung 120 triệu đồng. Tính sản lượng hòa vốn (Qbe).",
        options: {
          A: "1.500 SP",
          B: "2.000 SP",
          C: "1.200 SP",
          D: "3.000 SP"
        },
        answer: "B",
        explanation: String.raw`Tổng biến phí là $360 + 60 = 420\text{ triệu đồng}$ cho $3.000\text{ SP}$, suy ra biến phí đơn vị là $VC = \frac{420\text{ triệu}}{3.000} = 140.000\text{ đồng/SP}$. Định phí $FC = 120\text{ triệu đồng}$. Sản lượng hòa vốn: $Q_{BE} = \frac{120.000.000}{200.000 - 140.000} = 2.000\text{ SP}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q14",
        num: 14,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty A có EBIT = 10 tỷ đồng/năm và ROI = 20%. Hiện công ty chỉ sử dụng vốn chủ sở hữu; có 5.000.000 CP thường lưu hành, giá 10.000 đồng/CP. Nếu công ty phát hành 30 tỷ trái phiếu, lãi suất coupon 10%/năm để mua lại một số cổ phần (giá 10.000 đồng/CP); thì EPS sau đó của công ty là bao nhiêu? Biết thuế suất thuế TNDN 20%",
        options: {
          A: "5.600 đồng",
          B: "1.867 đồng",
          C: "2.800 đồng",
          D: "3.500 đồng"
        },
        answer: "C",
        explanation: String.raw`Với $\text{EBIT} = 10\text{ tỷ}$, khi phát hành $30\text{ tỷ}$ trái phiếu lãi suất $10\%/\text{năm}$ để mua lại $\frac{30\text{ tỷ}}{10.000\text{ đồng/CP}} = 3\text{ triệu CP}$, số cổ phần còn lại là $5 - 3 = 2\text{ triệu CP}$ và lãi vay là $I = 3\text{ tỷ đồng}$. Khi đó $\text{EAT} = (10 - 3)(1 - 0,20) = 5,6\text{ tỷ đồng}$, suy ra $\text{EPS} = \frac{5,6\text{ tỷ}}{2\text{ triệu CP}} = 2.800\text{ đồng/CP}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q15",
        num: 15,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Yếu tố nào dưới đây không phải là yếu tố tác động tới rủi ro kinh doanh của doanh nghiệp:",
        options: {
          A: "Mức biến động của cầu",
          B: "Mức biến động của giá bán sản phẩm",
          C: "Đòn bẩy hoạt động",
          D: "Đòn bẩy tài chính."
        },
        answer: "D",
        explanation: String.raw`Rủi ro kinh doanh (business risk) bắt nguồn từ biến động cầu thị trường, biến động giá bán, biến động chi phí đầu vào và đòn bẩy hoạt động. Đòn bẩy tài chính tạo ra rủi ro tài chính (financial risk), không phải rủi ro kinh doanh.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q16",
        num: 16,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Trường hợp nào phương án phát hành cổ phiếu ưu tiên sẽ cho EPS lớn hơn phương án phát hành cổ phiếu phổ thường?",
        options: {
          A: "Khi EBIT của dự án hoạt động lớn hơn EBIT bàng quan giữa hai phương án đó",
          B: "Khi EBIT của dự án hoạt động nhỏ hơn EBIT bàng quan giữa hai phương án đó",
          C: "Khi EBIT của dự án hoạt động lớn hơn giá trị vốn cổ phần ưu đãi",
          D: "Khi EBIT của dự án hoạt động nhỏ hơn giá trị vốn cổ phần ưu đãi"
        },
        answer: "A",
        explanation: String.raw`Phát hành cổ phiếu ưu tiên tạo ra chi phí tài chính cố định (cổ tức ưu đãi $PD$) tương tự đòn bẩy tài chính nhưng không pha loãng số lượng cổ phần phổ thông. Do đó khi $\text{EBIT} > \text{EBIT}^*$, phương án cổ phiếu ưu tiên cho $\text{EPS}$ cao hơn phát hành cổ phiếu thường.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q17",
        num: 17,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Nếu doanh nghiệp có nhu cầu huy động thêm vốn trong điều kiện EBIT hoạt động của doanh nghiệp cao hơn EBIT bàng quan giữa hai nguồn tài trợ là phát hành trái phiếu và phát hành cổ phiếu phổ thông; thì doanh nghiệp nên huy động vốn từ nguồn nào?",
        options: {
          A: "Phát hành trái phiếu",
          B: "Phát hành cổ phiếu",
          C: "Phát hành trái phiếu hay cổ phiếu đều như nhau",
          D: "Chiếm dụng các khoản phải trả đối tác"
        },
        answer: "A",
        explanation: String.raw`Khi $\text{EBIT}$ thực tế cao hơn điểm bàng quan $\text{EBIT}^*$ giữa phát hành trái phiếu và phát hành cổ phiếu phổ thông, đòn bẩy tài chính phát huy tác dụng khuếch đại $\text{EPS}$ dương nên doanh nghiệp nên chọn phát hành trái phiếu.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q18",
        num: 18,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Tại mức doanh thu S, doanh nghiệp có DOL = 2, DFL = 2,5 và EBIT = 500 triệu đồng. Nếu sản lượng sản xuất và tiêu thụ gấp ba lần hiện tại với giá bán không đổi, doanh nghiệp sẽ có:",
        options: {
          A: "EBIT = 1.750 triệu đồng",
          B: "EBIT = 2.000 triệu đồng",
          C: "EBIT = 3.000 triệu đồng",
          D: "EBIT = 2.500 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Sản lượng tăng gấp 3 lần với giá bán không đổi tương ứng mức tăng sản lượng $\%\Delta Q = \frac{3Q - Q}{Q} = +200\%$. Với $\text{DOL} = 2$, phần trăm thay đổi của $\text{EBIT}$ là $\%\Delta\text{EBIT} = \text{DOL} \times \%\Delta Q = 2 \times 200\% = +400\%$. Suy ra $\text{EBIT}_{\text{mới}} = 500 \times (1 + 400\%) = 2.500\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q19",
        num: 19,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Nếu ở mức sản lượng 30.000 SP và 40.000 SP; dự án có EBIT lần lượt là 100 triệu đồng và 160 triệu đồng; thì chi phí hoạt động cố định (FC) của dự án là bao nhiêu?",
        options: {
          A: "100 triệu đồng",
          B: "80 triệu đồng",
          C: "40 triệu đồng",
          D: "160 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Số dư đảm phí đơn vị bằng $\frac{\Delta\text{EBIT}}{\Delta Q} = \frac{160 - 100}{40.000 - 30.000} = 6.000\text{ đồng/SP}$. Thay vào mức $Q = 30.000\text{ SP}$: $FC = Q(P - VC) - \text{EBIT} = 30.000 \times 6.000 - 100\text{ triệu} = 180 - 100 = 80\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q20",
        num: 20,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Trong trường hợp nào doanh nghiệp có DFL = 1",
        options: {
          A: "Không phát hành thêm cổ phiếu mới",
          B: "Cổ tức trả cho cổ phần ưu tiên bằng chi phí trả lãi tiền vay",
          C: "Giá bán bằng biến phí đơn vị",
          D: "Không sử dụng nguồn tài trợ có chi phí tài chính cố định"
        },
        answer: "D",
        explanation: String.raw`Theo công thức $\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - I - \frac{PD}{1 - T}}$, doanh nghiệp có $\text{DFL} = 1$ khi và chỉ khi $I = 0$ và $PD = 0$, tức không sử dụng các nguồn tài trợ có chi phí tài chính cố định (nợ vay, cổ phần ưu đãi).`,
        sourceCorrection: null
      },
      {
        id: "bank4-q21",
        num: 21,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Nếu công ty hoạt động bằng 100% vốn cổ phần thường, thì:",
        options: {
          A: "EBIT tăng bao nhiêu %, EPS sẽ giảm bấy nhiêu %.",
          B: "EBIT tăng bao nhiêu %, EPS sẽ tăng bấy nhiêu %.",
          C: "EBIT giảm bao nhiêu %, EPS sẽ tăng bấy nhiêu %.",
          D: "EBIT và EPS không có mối quan hệ về tốc độ tăng hay giảm"
        },
        answer: "B",
        explanation: String.raw`Khi công ty hoạt động bằng 100% vốn cổ phần thường ($I = 0, PD = 0$), ta có $\text{DFL} = 1$, nghĩa là $\%\Delta\text{EPS} = 1 \times \%\Delta\text{EBIT}$ ($\text{EBIT}$ tăng bao nhiêu % thì $\text{EPS}$ tăng đúng bấy nhiêu %).`,
        sourceCorrection: null
      },
      {
        id: "bank4-q22",
        num: 22,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Tại điểm hòa vốn của một dự án; ta luôn luôn có:",
        options: {
          A: "Lợi nhuận hoạt động bằng tổng chi phí hoạt động của doanh nghiệp",
          B: "Lợi nhuận hoạt động bằng 0",
          C: "Chi phí cố định bằng 0",
          D: "Độ bẩy hoạt động bằng 1"
        },
        answer: "B",
        explanation: String.raw`Điểm hòa vốn hoạt động (operating breakeven point) là mức sản lượng/doanh thu mà tại đó tổng doanh thu vừa đủ bù đắp tổng chi phí hoạt động ($S = VC + FC$), tức lợi nhuận hoạt động $\text{EBIT} = 0$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q23",
        num: 23,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Tại mức EBIT = 100 triệu đồng; doanh nghiệp có DFL = 3; DOL = 1,5 và EPS = 3.000 đồng/CP. Vậy ở mức EBIT gấp đôi với giá bán không đổi. Doanh nghiệp sẽ có:",
        options: {
          A: "EPS = 12.000 đồng",
          B: "EPS = 7.500 đồng",
          C: "EPS = 9.000 đồng",
          D: "EPS = 6.000 đồng"
        },
        answer: "A",
        explanation: String.raw`Khi $\text{EBIT}$ tăng gấp đôi (từ $100$ lên $200\text{ triệu đồng}$), mức tăng tương đối là $\%\Delta\text{EBIT} = +100\%$. Với $\text{DFL} = 3$, ta có $\%\Delta\text{EPS} = \text{DFL} \times \%\Delta\text{EBIT} = 3 \times 100\% = +300\%$. Do đó $\text{EPS}_{\text{mới}} = 3.000 \times (1 + 300\%) = 12.000\text{ đồng/CP}$. Bẫy: nhân $3.000 \times 3 = 9.000$ do nhầm phần tăng thêm với mức EPS mới.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q24",
        num: 24,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty A chuyên sản xuất một loại sản phẩm, giá bán đơn vị là 30.000 đồng, biến phí đơn vị 25.000 đồng, định phí hoạt động cả năm 600 triệu đồng. Doanh thu hòa vốn của công ty là:",
        options: {
          A: "3.000 triệu đồng",
          B: "4.500 triệu đồng",
          C: "3.600 triệu đồng",
          D: "5.400 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Tỷ lệ số dư đảm phí là $\frac{P - VC}{P} = \frac{30.000 - 25.000}{30.000} = \frac{1}{6}$. Doanh thu hòa vốn: $S_{BE} = \frac{FC}{(P - VC)/P} = \frac{600}{1/6} = 3.600\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q25",
        num: 25,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Trường hợp nào sau đây, phương án sử dụng nguồn tài trợ từ cổ phần ưu tiên sẽ có độ bẩy tài chính thấp hơn độ bẩy tài chính của phương án vay nợ.",
        options: {
          A: "Số tiền chi cổ tức cho cổ đông ưu tiên lớn hơn chi phí trả lãi đã trừ thuế TNDN",
          B: "Số tiền chi cổ tức cho cổ đông ưu tiên nhỏ hơn chi phí trả lãi đã trừ thuế TNDN",
          C: "Số tiền chi cổ tức cho cổ đông ưu tiên lớn hơn chi phí trả lãi chưa trừ thuế TNDN",
          D: "Số tiền chi cổ tức cho cổ đông ưu tiên nhỏ hơn chi phí trả lãi chưa trừ thuế TNDN"
        },
        answer: "B",
        explanation: String.raw`Ta có $\text{DFL}_{\text{nợ}} = \frac{\text{EBIT}}{\text{EBIT} - I}$ và $\text{DFL}_{\text{ưu đãi}} = \frac{\text{EBIT}}{\text{EBIT} - \frac{PD}{1 - T}}$. Để $\text{DFL}_{\text{ưu đãi}} < \text{DFL}_{\text{nợ}}$, cần $\frac{PD}{1 - T} < I \Leftrightarrow PD < I(1 - T)$, tức cổ tức ưu tiên phải nhỏ hơn chi phí trả lãi đã trừ thuế TNDN.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q26",
        num: 26,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Tại mức doanh thu 10 tỷ đồng, DOL = 2,5. Điều này cho biết câu nào sau đây đúng:",
        options: {
          A: "Khi doanh thu đạt 11 tỷ đồng, EBIT sẽ là 2,5 tỷ đồng.",
          B: "Khi doanh thu đạt 11 tỷ đồng, EBIT sẽ tăng 25%",
          C: "Khi doanh thu đạt 11 tỷ đồng, EBIT sẽ là 7,5 tỷ đồng",
          D: "Khi doanh thu đạt 20 tỷ đồng, EBIT sẽ tăng 25%"
        },
        answer: "B",
        explanation: String.raw`Khi doanh thu tăng từ $10\text{ tỷ}$ lên $11\text{ tỷ đồng}$, mức tăng doanh thu là $\%\Delta S = +10\%$. Với $\text{DOL} = 2,5$, phần trăm thay đổi của $\text{EBIT}$ là $\%\Delta\text{EBIT} = \text{DOL} \times \%\Delta S = 2,5 \times 10\% = +25\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q27",
        num: 27,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây đúng:",
        options: {
          A: "Quyết định đầu tư và quyết định tài trợ cùng tác động tới rủi ro kinh doanh",
          B: "Quyết định đầu tư và quyết định tài trợ cùng tác động tới rủi ro tài chính",
          C: "Quyết định đầu tư tác động tới rủi ro kinh doanh còn quyết định tài trợ tác động tới rủi ro tài chính",
          D: "Quyết định đầu tư tác động tới rủi ro tài chính và quyết định tài trợ tác động tới rủi ro kinh doanh"
        },
        answer: "C",
        explanation: String.raw`Quyết định đầu tư (lựa chọn ngành nghề, tài sản và cơ cấu định phí – biến phí) tác động tới rủi ro kinh doanh; quyết định tài trợ (tỷ lệ nợ vay) tác động tới rủi ro tài chính.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q28",
        num: 28,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Điểm hòa vốn của 1 phương án kinh doanh là điểm:",
        options: {
          A: "Cắt nhau của đường định phí (FC) và đường doanh thu (S)",
          B: "Cắt nhau của đường biến phí (VC) và đường doanh thu (S)",
          C: "Cắt nhau của đường tổng chi phí (TC) và đường doanh thu (S)",
          D: "Cắt nhau của đường biến phí (VC) và đường định phí (FC)"
        },
        answer: "C",
        explanation: String.raw`Điểm hòa vốn là giao điểm giữa đường tổng doanh thu ($S$) và đường tổng chi phí ($TC = FC + VC$), tại đó $S = TC$ và $\text{EBIT} = 0$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q29",
        num: 29,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Hiện tại công ty A có DOL = 3; DFL = 2,5; EPS = 5.000 đồng/CP. Nếu sản lượng tiêu thụ tăng 10%, thì EPS là:",
        options: {
          A: "5.250 đồng",
          B: "6.510 đồng",
          C: "8.750 đồng",
          D: "7.350 đồng"
        },
        answer: "C",
        explanation: String.raw`Độ bẩy tổng hợp $\text{DTL} = \text{DOL} \times \text{DFL} = 3 \times 2,5 = 7,5$. Khi sản lượng tiêu thụ tăng $10\%$, $\text{EPS}$ tăng $\%\Delta\text{EPS} = 7,5 \times 10\% = +75\%$, nên $\text{EPS}_{\text{mới}} = 5.000 \times (1 + 0,75) = 8.750\text{ đồng/CP}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q30",
        num: 30,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Số liệu trong kỳ của doanh nghiệp: doanh thu thuần: 4 tỷ đồng. Vốn kinh doanh 2,5 tỷ đồng, trong đó vốn vay 1 tỷ đồng, chi phí nợ trước thuế 10%/năm. Định phí 2 tỷ đồng. Biến phí bằng 30% doanh thu thuần. Tính độ bẩy hoạt động ở mức doanh thu hiện tại.",
        options: {
          A: "2,25",
          B: "1",
          C: "3,5",
          D: "6,5"
        },
        answer: "C",
        explanation: String.raw`Biến phí $VC = 30\% \times 4 = 1,2\text{ tỷ đồng}$, suy ra số dư đảm phí $S - VC = 4 - 1,2 = 2,8\text{ tỷ đồng}$. Với định phí $FC = 2\text{ tỷ đồng}$, ta có $\text{EBIT} = 2,8 - 2 = 0,8\text{ tỷ đồng}$. Độ bẩy hoạt động là $\text{DOL} = \frac{S - VC}{\text{EBIT}} = \frac{2,8}{0,8} = 3,5$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q31",
        num: 31,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Doanh nghiệp C có D/E bằng 25%. Nếu giá trị doanh nghiệp là 5.000 tỷ đồng; thì giá trị của vốn chủ sở hữu là?",
        options: {
          A: "4.000 tỷ đồng",
          B: "2.400 tỷ đồng",
          C: "3.750 tỷ đồng",
          D: "1.250 tỷ đồng"
        },
        answer: "A",
        explanation: String.raw`Từ $\frac{D}{E} = 25\% = 0,25 \Rightarrow D = 0,25 E$. Vì giá trị doanh nghiệp $V = D + E = 1,25 E = 5.000\text{ tỷ đồng}$, suy ra giá trị vốn chủ sở hữu $E = \frac{5.000}{1,25} = 4.000\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q32",
        num: 32,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Doanh nghiệp có EBIT = 200 triệu đồng/năm; Nợ = 100 triệu đồng. Chi phí nợ trước thuế 13,75%/năm. Chi phí vốn chủ sở hữu khi chưa sử dụng nợ 16%/năm. Theo lý thuyết M&M, hãy xác định giá thị trường của vốn chủ sở hữu (E). Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "920 triệu đồng",
          B: "1.253 triệu đồng",
          C: "1.520 triệu đồng",
          D: "967 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Theo M&M có thuế, giá trị doanh nghiệp không vay nợ là $V_U = \frac{\text{EBIT}(1 - T)}{R_0} = \frac{200 \times (1 - 0,20)}{0,16} = 1.000\text{ triệu đồng}$. Giá trị doanh nghiệp có vay nợ là $V_L = V_U + T_C \times D = 1.000 + 0,20 \times 100 = 1.020\text{ triệu đồng}$. Suy ra giá trị thị trường vốn chủ sở hữu $E = V_L - D = 1.020 - 100 = 920\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q33",
        num: 33,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Doanh nghiệp có giá thị trường 4 tỷ đồng; trong đó Nợ (D): 1 tỷ. Chi phí nợ trước thuế 10%/năm. Chi phí vốn chủ sở hữu khi chưa sử dụng nợ 13,75%/năm. Theo lý thuyết M&M, chi phí vốn chủ sở hữu hiện là bao nhiêu? Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "16%/năm",
          B: "15,2%/năm",
          C: "14,75%/năm",
          D: "12,53%/năm"
        },
        answer: "C",
        explanation: String.raw`Với $V_L = 4\text{ tỷ}$ và $D = 1\text{ tỷ}$, ta có $E = 3\text{ tỷ}$ và $\frac{D}{E} = \frac{1}{3}$. Theo M&M Định đề II có thuế: $R_E = R_0 + (R_0 - R_D)(1 - T_C)\frac{D}{E} = 13,75\% + (13,75\% - 10\%)(1 - 0,20)\times\frac{1}{3} = 13,75\% + 1,00\% = 14,75\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q34",
        num: 34,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Doanh nghiệp hiện tại sử dụng 10 tỷ đồng vốn, trong đó 50% vốn chủ sở hữu, còn lại là nợ vay, chi phí sử dụng nợ sau thuế 11%/năm. So với cơ cấu 100% vốn chủ sở hữu; khoản tiết kiệm thuế từ lãi vay ở cơ cấu vốn hiện tại là như thế nào và bao nhiêu? Biết thuế suất thuế TNDN là 20%.",
        options: {
          A: "Phải nộp thuế nhiều hơn 1,1 tỷ đồng",
          B: "Tiết kiệm được 137,5 triệu đồng",
          C: "Phải nộp thuế nhiều hơn 110 triệu đồng",
          D: "Tiết kiệm được 275 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Nợ vay $D = 10 \times 50\% = 5\text{ tỷ đồng}$. Chi phí nợ sau thuế $R_D(1 - T) = 11\% \Rightarrow R_D = \frac{11\%}{1 - 0,20} = 13,75\%/\text{năm}$. Tiền lãi vay hàng năm là $I = 5.000 \times 13,75\% = 687,5\text{ triệu đồng}$, nên doanh nghiệp tiết kiệm được khoản thuế (lá chắn thuế lãi vay) là $I \times T = 687,5 \times 20\% = 137,5\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q35",
        num: 35,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Trong năm, doanh nghiệp có định phí (chưa kể khấu hao) 300 triệu đồng; tổng biến phí 1 tỷ đồng; khấu hao TSCĐ 500 triệu đồng; nợ vay 400 triệu đồng, chi phí nợ trước thuế 10%/năm. Vốn chủ sở hữu 1 tỷ đồng, doanh thu thuần 8 tỷ đồng. Biết thuế suất thuế TNDN 20%. Giá trị lá chắn thuế từ lãi tiền vay là:",
        options: {
          A: "40 triệu đồng",
          B: "8 triệu đồng",
          C: "80 triệu đồng",
          D: "6 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Chi phí lãi vay trong năm là $I = 400 \times 10\% = 40\text{ triệu đồng}$. Giá trị lá chắn thuế từ lãi vay bằng $I \times T = 40 \times 20\% = 8\text{ triệu đồng}$. (Thông tin về định phí, biến phí, khấu hao, doanh thu và vốn chủ không dùng trong công thức này).`,
        sourceCorrection: null
      },
      {
        id: "bank4-q36",
        num: 36,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Doanh nghiệp có chi phí vốn chủ sở hữu khi chưa vay nợ, là 15%/năm. Theo lý thuyết M&M trong điều kiện không thuế , khi (D/E) = 150% thì chi phí vốn chủ sở hữu là bao nhiêu. Biết chi phí sử dụng nợ là 10%/năm.",
        options: {
          A: "22,5%",
          B: "30%",
          C: "37,5%",
          D: "Không đủ căn cứ để tính"
        },
        answer: "A",
        explanation: String.raw`Theo M&M Định đề II trong môi trường không thuế: $R_E = R_0 + (R_0 - R_D)\frac{D}{E} = 15\% + (15\% - 10\%) \times 1,5 = 15\% + 7,5\% = 22,5\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q37",
        num: 37,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Công ty có EBIT là 1 tỷ đồng/năm. Giá thị trường các khoản nợ 2 tỷ đồng, chi phí nợ trước thuế là 12,5%/năm. WACC 16%/năm. Theo lý thuyết M&M, hãy xác định tỷ số nợ trên vốn chủ sở hữu của công ty (D/E). Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "1/3",
          B: "2/3",
          C: "2/5",
          D: "1/2"
        },
        answer: "B",
        explanation: String.raw`Theo mô hình M&M có thuế với dòng tiền vĩnh cửu, tổng giá trị doanh nghiệp có vay nợ thỏa mãn $\text{WACC} = \frac{\text{EBIT}(1 - T)}{V_L} \Rightarrow V_L = \frac{1 \times (1 - 0,20)}{0,16} = 5\text{ tỷ đồng}$. Với $D = 2\text{ tỷ đồng}$, ta có $E = V_L - D = 3\text{ tỷ đồng}$, nên $\frac{D}{E} = \frac{2}{3}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q38",
        num: 38,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Theo quan điểm truyền thống về cơ cấu vốn; câu nào sau đây sai?",
        options: {
          A: "Nguồn tài trợ từ nợ luôn rẻ hơn vốn chủ sở hữu",
          B: "Chủ sở hữu công ty luôn chịu rủi ro nhiều hơn chủ nợ",
          C: "Sử dụng nợ sẽ giảm được chi phí sử dụng vốn của doanh nghiệp nhờ lá chắn thuế",
          D: "Doanh nghiệp sử dụng 100% vốn cổ phần sẽ có kết quả kinh doanh tốt hơn so với doanh nghiệp có sử dụng nợ."
        },
        answer: "D",
        explanation: String.raw`Phát biểu D sai. Theo quan điểm truyền thống về cơ cấu vốn, việc sử dụng nợ hợp lý giúp tận dụng lá chắn thuế từ lãi vay để giảm WACC và tăng giá trị doanh nghiệp (cũng như tăng ROE khi ROI lớn hơn chi phí nợ), nên doanh nghiệp dùng 100% vốn cổ phần không mặc nhiên có kết quả tốt hơn.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q39",
        num: 39,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Lựa chọn cơ cấu vốn để tối thiểu hóa WACC, thuộc vấn đề cơ bản nào của tài chính doanh nghiệp?",
        options: {
          A: "Quyết định đầu tư",
          B: "Quyết định tài trợ",
          C: "Cả hai câu trên đều đúng",
          D: "Cả hai câu trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Việc lựa chọn tỷ trọng giữa nợ vay và vốn chủ sở hữu (cơ cấu vốn) nhằm tối thiểu hóa $\text{WACC}$ và tối đa hóa giá trị doanh nghiệp thuộc nhóm quyết định tài trợ.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q40",
        num: 40,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Nếu doanh nghiệp có tỷ số nợ trên vốn chủ sở hữu (D/E) là 1/3, thì tỷ số nợ (D/V) là:",
        options: {
          A: "3/4",
          B: "1/3",
          C: "1/4",
          D: "2/3"
        },
        answer: "C",
        explanation: String.raw`Áp dụng công thức chuyển đổi $\frac{D}{V} = \frac{D/E}{1 + D/E} = \frac{1/3}{1 + 1/3} = \frac{1/3}{4/3} = \frac{1}{4}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q41",
        num: 41,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Theo Lý thuyết M&M; Khi doanh nghiệp sử dụng nợ; chi phí vốn chủ sở hữu (re) sẽ như thế nào so với khi chưa vay nợ?",
        options: {
          A: "Tăng lên do rủi ro tăng",
          B: "Giảm xuống do rủi ro giảm",
          C: "Vẫn như trước đó",
          D: "Tiến về zero"
        },
        answer: "A",
        explanation: String.raw`Theo M&M Định đề II, khi doanh nghiệp sử dụng nợ vay, rủi ro tài chính đối với cổ đông tăng lên nên tỷ suất sinh lời đòi hỏi trên vốn chủ sở hữu ($R_E$) tăng tỷ lệ thuận theo hệ số nợ $D/E$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q42",
        num: 42,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Công ty có EBIT là 3 tỷ đồng/năm. Giá thị trường các khoản nợ là 5 tỷ đồng, chi phí sử dụng nợ trước thuế 10%/năm. WACC là 12%/năm. Theo lý thuyết M&M, hãy xác định giá thị trường của vốn chủ sở hữu (E). Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "17 tỷ đồng",
          B: "12 tỷ đồng",
          C: "20 tỷ đồng",
          D: "15 tỷ đồng"
        },
        answer: "D",
        explanation: String.raw`Theo mô hình M&M có thuế với dòng tiền vĩnh cửu, giá trị thị trường của doanh nghiệp có vay nợ là $V_L = \frac{\text{EBIT}(1 - T)}{\text{WACC}} = \frac{3 \times (1 - 0,20)}{0,12} = 20\text{ tỷ đồng}$. Với $D = 5\text{ tỷ đồng}$, giá trị thị trường vốn chủ sở hữu là $E = V_L - D = 20 - 5 = 15\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q43",
        num: 43,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Trong môi trường có thuế; nội dung nào sau đây đúng với lý thuyết M&M?",
        options: {
          A: "Giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp khi chưa vay nợ",
          B: "Giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp khi chưa vay nợ cộng giá trị vốn vay",
          C: "Giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp khi chưa vay nợ cộng tiền lãi phải trả",
          D: "Giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp khi chưa vay nợ cộng hiện giá lá chắn thuế từ lãi vay."
        },
        answer: "D",
        explanation: String.raw`Theo Định đề I của M&M trong môi trường có thuế TNDN: $V_L = V_U + T_C \times D$, nghĩa là giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp không vay nợ cộng hiện giá lá chắn thuế từ lãi vay.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q44",
        num: 44,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Giả định dòng tiền vĩnh cửu. Doanh nghiệp có EBIT = 800 triệu đồng/năm. Chi phí vốn khi chưa sử dụng nợ là 15%/năm; Nợ = 200 triệu đồng, lãi suất vay 10%/năm. Trong môi trường không thuế, theo M&M, WACC của doanh nghiệp là:",
        options: {
          A: "15%",
          B: "14%",
          C: "8%",
          D: "14,5%"
        },
        answer: "A",
        explanation: String.raw`Theo M&M Định đề I trong môi trường không thuế, cơ cấu vốn không làm thay đổi giá trị doanh nghiệp lẫn chi phí sử dụng vốn bình quân, nên $\text{WACC} = R_0 = 15\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q45",
        num: 45,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Công ty có EBIT hàng năm là 3 tỷ đồng. Giá thị trường các khoản nợ 3 tỷ đồng, chi phí nợ trước thuế 10%/năm. WACC là 12%/năm. Theo lý thuyết M&M, hãy xác định tỷ số nợ trên tổng giá trị thị trường của công ty (D/V). Biết thuế suất thuế TNDN 20%",
        options: {
          A: "15%",
          B: "10%",
          C: "25%",
          D: "40%"
        },
        answer: "A",
        explanation: String.raw`Theo M&M có thuế với dòng tiền vĩnh cửu, giá trị doanh nghiệp là $V_L = \frac{\text{EBIT}(1 - T)}{\text{WACC}} = \frac{3 \times (1 - 0,20)}{0,12} = 20\text{ tỷ đồng}$. Do đó tỷ số nợ trên tổng giá trị thị trường là $\frac{D}{V} = \frac{3}{20} = 15\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q46",
        num: 46,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Với giả định dòng tiền vĩnh cửu. Doanh nghiệp có EBIT 630 triệu đồng/năm; Nợ = 1 tỷ, chi phí sử dụng nợ 11%/năm. Chi phí vốn chủ sở hữu khi chưa sử dụng nợ: 14%/năm. Theo lý thuyết M&M trong môi trường không thuế, giá trị doanh nghiệp là bao nhiêu?",
        options: {
          A: "3.600 triệu đồng",
          B: "5.727 triệu đồng",
          C: "3.000 triệu đồng",
          D: "4.500 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Theo M&M Định đề I trong môi trường không thuế, giá trị doanh nghiệp có vay nợ bằng giá trị doanh nghiệp không vay nợ: $V_L = V_U = \frac{\text{EBIT}}{R_0} = \frac{630}{0,14} = 4.500\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q47",
        num: 47,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "Đặc điểm nào sau đây, là đúng với doanh nghiệp áp dụng chiến lược tài trợ thận trọng?",
        options: {
          A: "Chi phí vốn cao",
          B: "Sẵn sàng đối mặt với rủi ro",
          C: "Dễ mất khả năng thanh toán",
          D: "Tài sản thế chấp ít"
        },
        answer: "A",
        explanation: String.raw`Chiến lược tài trợ thận trọng (bảo thủ) sử dụng chủ yếu nguồn vốn dài hạn (chi phí cao hơn vốn ngắn hạn) để tài trợ cho tài sản cố định và phần lớn tài sản ngắn hạn, nên có chi phí vốn cao nhưng rủi ro thanh khoản thấp.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q48",
        num: 48,
        chapterId: "ross-ch15",
        chapterLabel: "Ross — Chương 15",
        type: "Lý thuyết",
        question: "Trong những phát biểu sau đây, phát biểu nào là không chính xác:",
        options: {
          A: "Lãi trái phiếu được trả trước cổ tức của cổ đông",
          B: "Cổ đông ưu tiên được nhận cổ tức trước cổ đông phổ thông",
          C: "Cổ tức và trái tức được lấy từ lợi nhuận sau thuế",
          D: "Mua trái phiếu hay mua cổ phiếu đều có rủi ro"
        },
        answer: "C",
        explanation: String.raw`Phát biểu C sai vì trái tức (lãi vay trái phiếu) là chi phí tài chính được chi trả trước khi tính thuế TNDN (nằm trong phần chi phí lãi vay trước EBT), chỉ có cổ tức mới được chia từ lợi nhuận sau thuế.`,
        sourceCorrection: null
      },
      {
        id: "bank4-q49",
        num: 49,
        chapterId: "ross-ch19",
        chapterLabel: "Ross — Chương 19",
        type: "Lý thuyết",
        question: "Mức cổ tức trả cho cổ đông phổ thông được căn cứ trên:",
        options: {
          A: "Mệnh giá của cổ phiếu và lãi suất coupon",
          B: "Kết quả kinh doanh và chính sách cổ tức của công ty",
          C: "Mức lãi trả cho các trái phiếu cùng kỳ",
          D: "Giá trị thị trường của cổ phiếu"
        },
        answer: "B",
        explanation: String.raw`Khác với lãi trái phiếu cố định theo hợp đồng, mức cổ tức trả cho cổ đông phổ thông không cố định mà phụ thuộc vào kết quả kinh doanh (lợi nhuận sau thuế) và chính sách phân phối cổ tức của công ty.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-bank-5",
    title: "Đề Luyện KTHP số 5 — Tổng hợp 12 Chương",
    subtitle: "50 câu trắc nghiệm tổng hợp toàn diện 12 chương TCDN UEH",
    category: "core",
    badge: "12 Chương",
    durationMinutes: 65,
    sourceNote: "Nguồn: Ngân hàng 240 câu TCDN UEH (đã kiểm chứng toán học)",
    questions: [
      {
        id: "bank5-q1",
        num: 1,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Trong điều kiện những yếu tố khác không thay đổi, việc lựa chọn phương pháp khấu hao TSCĐ khác nhau, không làm ảnh hưởng đến chỉ tiêu nào sau đây:",
        options: {
          A: "Lợi nhuận trước lãi và thuế",
          B: "Lợi nhuận sau lãi và thuế",
          C: "Số thuế thu nhập doanh nghiệp phải nộp",
          D: "Các câu trả lời trên đều sai"
        },
        answer: "D",
        explanation: String.raw`Việc thay đổi phương pháp khấu hao làm thay đổi chi phí khấu hao trong kỳ, từ đó ảnh hưởng trực tiếp đến $\text{EBIT}$, $\text{EBT}$, thuế TNDN phải nộp và lợi nhuận sau thuế ($\text{EAT}$). Vì cả A, B, C đều bị ảnh hưởng nên đáp án đúng là D.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q2",
        num: 2,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Theo bảng tổng kết tài sản của công ty năm N, mục lợi nhuận giữ lại đầu năm là 20 tỷ đồng, cuối năm là 25 tỷ đồng. Lợi nhuận sau thuế 45 tỷ đồng. Tính lợi nhuận năm N dùng trả cổ tức cho cổ đông.",
        options: {
          A: "20 tỷ đồng",
          B: "45 tỷ đồng",
          C: "40 tỷ đồng",
          D: "25 tỷ đồng"
        },
        answer: "C",
        explanation: String.raw`Từ đẳng thức $\text{RE}_{\text{cuối}} = \text{RE}_{\text{đầu}} + \text{EAT} - \text{Cổ tức}$, lợi nhuận dùng chi trả cổ tức là $20 + 45 - 25 = 40\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q3",
        num: 3,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Trong trường hợp những yếu tố khác không thay đổi, việc lựa chọn phương pháp khấu hao khác nhau, không làm ảnh hưởng đến chỉ tiêu nào sau đây:",
        options: {
          A: "Lợi nhuận trước lãi và thuế (EBIT)",
          B: "Tiền lãi phải trả do sử dụng nợ vay (I)",
          C: "Lợi nhuận trước thuế (EBT)",
          D: "Lợi nhuận ròng (EAT)"
        },
        answer: "B",
        explanation: String.raw`Chi phí khấu hao ảnh hưởng trực tiếp đến $\text{EBIT}$, $\text{EBT}$ và lợi nhuận ròng $\text{EAT}$, nhưng không làm thay đổi nghĩa vụ tiền lãi vay ($I$) phải trả cho chủ nợ theo hợp đồng tín dụng.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q4",
        num: 4,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Giá trị nguồn vốn chủ sở hữu ở một công ty cổ phần có thể tính theo công thức nào dưới đây?",
        options: {
          A: "Vốn cổ phần + lợi nhuận giữ lại - thặng dư vốn",
          B: "Vốn cổ phần theo mệnh giá + lợi nhuận giữ lại + thặng dư vốn",
          C: "Vốn cổ phần - lợi nhuận giữ lại - thặng dư vốn",
          D: "Vốn cổ phần - lợi nhuận giữ lại + thặng dư vốn."
        },
        answer: "B",
        explanation: String.raw`Trên Bảng cân đối kế toán của công ty cổ phần, Vốn chủ sở hữu gồm ba thành phần cơ bản: Vốn cổ phần theo mệnh giá + Thặng dư vốn cổ phần + Lợi nhuận giữ lại tích lũy.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q5",
        num: 5,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Năm N, công ty có lợi nhuận trước thuế (EBT) 2 tỷ đồng. EPS = 10.000 đồng/CP. DPS = 3.000 đồng/CP. Giả sử không có cổ tức ưu tiên. Lợi nhuận giữ lại năm N là bao nhiêu? Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "600 triệu đồng",
          B: "1.400 triệu đồng",
          C: "1.120 triệu đồng",
          D: "720 triệu đồng"
        },
        answer: "C",
        explanation: String.raw`Lợi nhuận sau thuế là $\text{EAT} = 2.000 \times (1 - 0,20) = 1.600\text{ triệu đồng}$. Tỷ lệ chi trả cổ tức là $\frac{\text{DPS}}{\text{EPS}} = \frac{3.000}{10.000} = 30\%$, nên tỷ lệ giữ lại là $70\%$. Vậy lợi nhuận giữ lại năm N bằng $1.600 \times 70\% = 1.120\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q6",
        num: 6,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Lợi nhuận sau thuế của doanh nghiệp được giữ lại, thuộc nguồn tài trợ nào của doanh nghiệp?",
        options: {
          A: "Nợ phải trả",
          B: "Nguồn vốn chủ sở hữu",
          C: "Nguồn phải trả nhưng chưa trả",
          D: "Tất cả các câu trên đều đúng"
        },
        answer: "B",
        explanation: String.raw`Lợi nhuận sau thuế giữ lại để tái đầu tư thuộc quyền sở hữu của cổ đông, là nguồn vốn nội sinh nằm trong phần Vốn chủ sở hữu trên Bảng cân đối kế toán.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q7",
        num: 7,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Đối với công ty cổ phần, tối đa hóa giá trị doanh nghiệp là:",
        options: {
          A: "Tối đa hóa thu nhập của cổ đông và chủ nợ thông qua tối đa hóa EBIT",
          B: "Tối đa hóa giá trị tài sản của những người quản lý công ty",
          C: "Tối đa hóa giá trị tài sản của cổ đông",
          D: "Tất cả các câu trên đều đúng"
        },
        answer: "C",
        explanation: String.raw`Theo chuẩn tài chính doanh nghiệp hiện đại (Ross), mục tiêu tối thượng của công ty cổ phần là tối đa hóa giá trị tài sản của cổ đông (tức tối đa hóa giá trị thị trường của mỗi cổ phần đang lưu hành).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q8",
        num: 8,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Quyết định nào dưới đây thuộc quyết định tài trợ:",
        options: {
          A: "Mở rộng quy mô hoạt động",
          B: "Phát triển sản phẩm mới",
          C: "Sử dụng tín dụng thương mại thay vì vay nợ ngắn hạn",
          D: "Chi tiền trả lãi trái phiếu"
        },
        answer: "C",
        explanation: String.raw`Việc lựa chọn sử dụng tín dụng thương mại (mua chịu nhà cung cấp) thay cho vay nợ ngân hàng ngắn hạn là quyết định lựa chọn nguồn vốn tài trợ. Mở rộng quy mô hay phát triển sản phẩm mới là quyết định đầu tư.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q9",
        num: 9,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Cổ phiếu công ty đã phát hành; sau đó có thể tiếp tục được mua bán giữa các nhà đầu tư trên thị trường nào?",
        options: {
          A: "Thị trường tiền tệ",
          B: "Thị trường sức lao động",
          C: "Thị trường sơ cấp",
          D: "Thị trường thứ cấp"
        },
        answer: "D",
        explanation: String.raw`Sau khi phát hành lần đầu trên thị trường sơ cấp, cổ phiếu được nhà đầu tư mua đi bán lại tự do trên thị trường thứ cấp (sàn giao dịch chứng khoán, OTC).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q10",
        num: 10,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Khi công ty cổ phần giải thể; chủ thể nào được ưu tiên thanh toán:",
        options: {
          A: "Cổ đông sáng lập và cổ đông ưu tiên",
          B: "Cổ đông thường",
          C: "Các chủ nợ",
          D: "Công ty giải thể nên chủ thể nào cũng như nhau"
        },
        answer: "C",
        explanation: String.raw`Theo thứ tự ưu tiên thanh lý tài sản khi giải thể/phá sản, các chủ nợ (người cho vay, trái chủ) luôn được ưu tiên thanh toán trước cổ đông ưu tiên và cổ đông phổ thông.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q11",
        num: 11,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Loại hình doanh nghiệp nào sau đây, không có cơ cấu vốn?",
        options: {
          A: "Doanh nghiệp quốc doanh",
          B: "Công ty Cổ phần",
          C: "Doanh nghiệp tư nhân",
          D: "Tất cả đều sai"
        },
        answer: "D",
        explanation: String.raw`Mọi loại hình doanh nghiệp (doanh nghiệp nhà nước, công ty cổ phần hay doanh nghiệp tư nhân) đều huy động nguồn vốn dưới dạng vốn chủ sở hữu và/hoặc nợ vay, nên đều có cơ cấu vốn riêng.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q12",
        num: 12,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Nội dung nào sau đây thuộc quyết định đầu tư:",
        options: {
          A: "Phát hành trái phiếu có bảo đảm",
          B: "Mua một dây chuyền công nghệ mới",
          C: "Phát hành cổ phiếu lần đầu",
          D: "Mua lại cổ phần của cổ đông ưu tiên"
        },
        answer: "B",
        explanation: String.raw`Mua một dây chuyền công nghệ mới là quyết định chi vốn mua tài sản dài hạn phục vụ sản xuất kinh doanh (quyết định đầu tư). Phát hành trái phiếu, cổ phiếu hay mua lại cổ phần đều là quyết định tài trợ.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q13",
        num: 13,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty A hiện có độ bẩy hoạt động (DOL) bằng 2,5. Điều gì sẽ xảy ra đối với lợi nhuận của công ty, nếu doanh thu bán hàng của công ty giảm 20%?",
        options: {
          A: "EBIT giảm 20%",
          B: "EBIT giảm 50%",
          C: "EBIT tăng 50%",
          D: "EAT tăng 50%"
        },
        answer: "B",
        explanation: String.raw`Từ định nghĩa $\text{DOL} = \frac{\%\Delta\text{EBIT}}{\%\Delta S} = 2,5$, khi doanh thu giảm $20\%$ ($\Delta S = -20\%$) thì $\text{EBIT}$ thay đổi $\%\Delta\text{EBIT} = 2,5 \times (-20\%) = -50\%$, tức $\text{EBIT}$ giảm $50\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q14",
        num: 14,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Doanh thu hòa vốn là giá trị mà tại đó:",
        options: {
          A: "Doanh nghiệp đạt mức doanh thu theo kế hoạch đặt ra",
          B: "Đồ thị của dự án có phần lời và phần lỗ tương đương nhau",
          C: "Lợi nhuận khác 0",
          D: "Tổng doanh thu vừa đủ trang trải hết chi phí hoạt động"
        },
        answer: "D",
        explanation: String.raw`Doanh thu hòa vốn ($S_{BE}$) là mức doanh thu mà tại đó tổng doanh thu vừa đủ trang trải toàn bộ chi phí hoạt động (gồm biến phí và định phí hoạt động), tức $\text{EBIT} = 0$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q15",
        num: 15,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Doanh nghiệp A đang kinh doanh bằng nguồn vốn 30 tỷ đồng từ cổ phần thường, mệnh giá 10.000 đồng/CP. Dự kiến huy động thêm 10 tỷ đồng theo 1 trong 2 phương án sau: a) Phát hành cổ phiếu ưu tiên, chi phí vốn 12%/năm. b) Phát hành cổ phiếu thường, giá phát hành bằng mệnh giá. Tìm EBIT bàng quan của 2 phương án này. Biết thuế suất thuế TNDN 20%",
        options: {
          A: "3 tỷ đồng",
          B: "4 tỷ đồng",
          C: "4,5 tỷ đồng",
          D: "6 tỷ đồng"
        },
        answer: "D",
        explanation: String.raw`Số cổ phần hiện tại: $\frac{30\text{ tỷ}}{10.000} = 3\text{ triệu CP}$. Phương án (a) phát hành $10\text{ tỷ}$ cổ phiếu ưu tiên cổ tức $12\%$ tạo $PD = 1,2\text{ tỷ/năm}$, giữ nguyên $3\text{ triệu CP}$; phương án (b) phát hành thêm $1\text{ triệu CP}$ thường nâng tổng lên $4\text{ triệu CP}$. Giải phương trình bàng quan $\frac{\text{EBIT}(1 - 0,20) - 1,2}{3} = \frac{\text{EBIT}(1 - 0,20)}{4} \Rightarrow 0,8\text{EBIT} = 4,8 \Rightarrow \text{EBIT}^* = 6\text{ tỷ đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q16",
        num: 16,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty B chỉ sản xuất một loại sản phẩm. Ở mức sản lượng 20.000, EBIT của công ty là 4.000 triệu đồng; Ở mức sản lượng: 22.000, EBIT là 6.000 triệu đồng. DOL tại mức sản lượng 20.000 SP là:",
        options: {
          A: "1,25",
          B: "2,5",
          C: "3",
          D: "5"
        },
        answer: "D",
        explanation: String.raw`Tại $Q_1 = 20.000$ có $\text{EBIT}_1 = 4.000$; khi tăng sản lượng lên $Q_2 = 22.000$ ($\%\Delta Q = +10\%$) thì $\text{EBIT}_2 = 6.000$ ($\%\Delta\text{EBIT} = \frac{6.000 - 4.000}{4.000} = +50\%$). Do đó $\text{DOL}_{20.000} = \frac{\%\Delta\text{EBIT}}{\%\Delta Q} = \frac{50\%}{10\%} = 5$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q17",
        num: 17,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "IRR của dự án đầu tư là:",
        options: {
          A: "Lãi suất chiết khấu để NPV của dự án bằng 0",
          B: "Tỷ suất sinh lời trên vốn của dự án với giả định dòng thu nhập của dự án được tái đầu tư với tỷ suất sinh lời bằng IRR",
          C: "Tỷ suất sinh lời trên vốn của dự án với giả định dòng thu nhập của dự án được tái đầu tư với tỷ suất sinh lời bằng chi phí của vốn",
          D: "a và b đúng"
        },
        answer: "D",
        explanation: String.raw`Tỷ suất sinh lời nội tại ($\text{IRR}$) là lãi suất chiết khấu làm $\text{NPV} = 0$, và về mặt toán học ngầm giả định các dòng tiền trung gian được tái đầu tư đúng bằng mức $\text{IRR}$ (ngược với $\text{MIRR}$ tái đầu tư theo chi phí vốn hoặc lãi suất tái đầu tư xác định).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q18",
        num: 18,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án có số vốn đầu tư 800 triệu đồng, NPV của dự án là 1.000 triệu đồng; thì hiện giá dòng thu nhập của dự án là:",
        options: {
          A: "Âm 200 triệu đồng",
          B: "Dương 1.200 triệu đồng",
          C: "Dương 200 triệu đồng",
          D: "Dương 1.800 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Từ định nghĩa $\text{NPV} = PV(\text{dòng thu}) - I_0$, ta suy ra hiện giá dòng thu nhập là $PV(\text{dòng thu}) = \text{NPV} + I_0 = 1.000 + 800 = 1.800\text{ triệu đồng}$ (dương 1.800 triệu đồng).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q19",
        num: 19,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án có IRR = 15%/năm, nếu chi phí sử dụng vốn của dự án là 10%/năm thì:",
        options: {
          A: "NPV = 0",
          B: "NPV < 0",
          C: "NPV > 0",
          D: "Chưa đủ cơ sở để nhận định về NPV"
        },
        answer: "C",
        explanation: String.raw`Với dự án có dòng tiền thông thường (đổi dấu một lần từ âm sang dương), khi $\text{IRR} = 15\% > r = 10\%$ thì $\text{NPV}$ chắc chắn dương ($\text{NPV} > 0$).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q20",
        num: 20,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án có vốn đầu tư 214 triệu đồng, ngân lưu ròng hàng năm, từ năm nhất đến năm thứ ba: 100 triệu đ/năm. Biết chi phí vốn 12%/năm. Tính IRR của dự án",
        options: {
          A: "12%",
          B: "19%",
          C: "22%",
          D: "26%"
        },
        answer: "B",
        explanation: String.raw`Tìm $r$ sao cho $100 \times \frac{1 - (1 + r)^{-3}}{r} = 214 \Leftrightarrow \text{PVIFA}(r, 3) = 2,14$. Thử $r = 19\%$: $\frac{1 - (1,19)^{-3}}{0,19} \approx 2,1399 \approx 2,14$, nên $\text{IRR} = 19\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q21",
        num: 21,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Khi lãi suất được sử dụng để tính toán NPV bằng với IRR, điều này ngụ ý rằng:",
        options: {
          A: "Khoản đầu tư ban đầu lớn hơn giá trị chiết khấu hiện tại của dòng tiền",
          B: "Khoản đầu tư ban đầu bằng giá trị chiết khấu của dòng tiền",
          C: "Khoản đầu tư ban đầu thấp hơn giá trị chiết khấu của dòng tiền",
          D: "Tất cả các ý trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Theo định nghĩa, $\text{IRR}$ là mức lãi suất chiết khấu làm $\text{NPV} = PV(\text{dòng thu}) - I_0 = 0$, tức khoản đầu tư ban đầu đúng bằng hiện giá dòng tiền thu về.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q22",
        num: 22,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Công ty bạn xây văn phòng cho thuê. Thu nhập cho thuê năm đầu tiên đạt 100 triệu đồng và dự kiến sau đó tăng 10% mỗi năm. Theo khảo sát, sau 3 năm, công ty có thể bán lại tòa nhà với giá 1 tỷ đồng. Nếu tỷ lệ sinh lời yêu cầu là 12%/năm thì bạn có thể đầu tư tối đa bao nhiêu vốn cho dự án này?",
        options: {
          A: "975 triệu đồng",
          B: "809 triệu đồng",
          C: "1.024 triệu đồng",
          D: "944 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Dòng tiền thu về từng năm: $CF_1 = 100$; $CF_2 = 100 \times 1,1 = 110$; $CF_3 = 110 \times 1,1 + 1.000 = 1.121\text{ triệu đồng}$. Mức vốn đầu tư tối đa chính là hiện giá dòng thu ở $r = 12\%/\text{năm}$: $PV = \frac{100}{1,12} + \frac{110}{1,12^2} + \frac{1.121}{1,12^3} \approx 89,29 + 87,69 + 797,91 \approx 974,88 \approx 975\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q23",
        num: 23,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án có vốn đầu tư 100 triệu đồng. Ngân lưu hoạt động ròng trong 3 năm đều là 50 triệu đồng/năm. Biết chi phí vốn của dự án 10%/năm, lãi suất tái đầu tư dòng thu nhập 12%/năm. Tính MIRR của dự án?",
        options: {
          A: "26,51%",
          B: "42,29%",
          C: "19,05%",
          D: "18,29%"
        },
        answer: "C",
        explanation: String.raw`Giá trị tương lai của dòng tiền ở mức tái đầu tư $12\%/\text{năm}$ tại năm 3 là $TV = 50(1,12)^2 + 50(1,12) + 50 = 62,72 + 56 + 50 = 168,72\text{ triệu đồng}$. Suy ra $\text{MIRR} = \left(\frac{168,72}{100}\right)^{1/3} - 1 = (1,6872)^{1/3} - 1 \approx 19,05\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q24",
        num: 24,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Một dự án đầu tư có dòng tiền chỉ đổi dấu một lần từ âm sang dương và NPV > 0, thời gian hoàn vốn chiết khấu của dự án sẽ:",
        options: {
          A: "Bằng đời sống kinh tế của dự án",
          B: "Ngắn hơn đời sống kinh tế của dự án",
          C: "Dài hơn đời sống kinh tế của dự án",
          D: "Không đủ cơ sở để kết luận"
        },
        answer: "B",
        explanation: String.raw`Khi dòng tiền dự án chỉ đổi dấu một lần từ âm sang dương và $\text{NPV} > 0$, tổng hiện giá dòng thu lớn hơn vốn đầu tư ban đầu nên dự án chắc chắn thu hồi đủ vốn (theo giá trị hiện tại) trước khi kết thúc vòng đời kinh tế.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q25",
        num: 25,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn mua kỳ phiếu mệnh giá 10 triệu đồng, kỳ hạn 2 năm, lãi suất 10%/năm, toàn bộ tiền lãi được nhận trước, ngay khi mua. Lãi suất hiệu dụng năm bạn được nhận là bao nhiêu?",
        options: {
          A: "11,80% /năm",
          B: "7,72% /năm",
          C: "19,52% /năm",
          D: "12,47% /năm"
        },
        answer: "A",
        explanation: String.raw`Tổng tiền lãi nhận trước ngay khi mua cho 2 năm là $10 \times 10\% \times 2 = 2\text{ triệu đồng}$, nên số tiền thực chi tại $t = 0$ là $10 - 2 = 8\text{ triệu đồng}$ để thu về $10\text{ triệu đồng}$ tại $t = 2$. Lãi suất hiệu dụng năm là $r_{\text{eff}} = \left(\frac{10}{8}\right)^{1/2} - 1 = \sqrt{1,25} - 1 \approx 11,80\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q26",
        num: 26,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một khoản tiền gửi kỳ hạn 10 năm, lãi suất 10%/năm (tính kép). Nếu tính đơn thì lãi suất phải là bao nhiêu để kết quả cuối cùng như nhau ?",
        options: {
          A: "10% /năm",
          B: "21,38% /năm",
          C: "15,94% /năm",
          D: "26,56% /năm"
        },
        answer: "C",
        explanation: String.raw`Để kết quả tương đương sau 10 năm: $1 + 10 \times r_{\text{đơn}} = (1 + 0,10)^{10} \approx 2,593742 \Rightarrow r_{\text{đơn}} = \frac{1,593742}{10} \approx 15,94\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q27",
        num: 27,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Lãi kép có cách tính như thế nào?",
        options: {
          A: "Tiền lãi kỳ sau được nhập vào vốn gốc khi tính lãi cho kỳ trước",
          B: "Tiền lãi kỳ trước được nhập vào vốn gốc khi tính lãi cho kỳ sau",
          C: "Tiền lãi kỳ trước không được nhập vào vốn gốc khi tính lãi cho kỳ sau",
          D: "Tiền lãi kỳ sau không được nhập vào vốn gốc khi tính lãi cho kỳ trước"
        },
        answer: "B",
        explanation: String.raw`Bản chất của lãi kép (compound interest) là tiền lãi phát sinh ở kỳ trước được nhập vào vốn gốc để tiếp tục sinh lãi cho kỳ sau (lãi mẹ đẻ lãi con).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q28",
        num: 28,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Khi lãi suất hiệu dụng là 6%/năm; thì lãi suất công bố ghép lãi hàng quí sẽ là?",
        options: {
          A: "17,61%/năm",
          B: "2,93%/năm",
          C: "7,85%/năm",
          D: "5,87%/năm"
        },
        answer: "D",
        explanation: String.raw`Với $\text{EAR} = 6\%/\text{năm}$ ghép lãi hàng quý ($m = 4$): $\text{APR} = 4 \times \left[(1,06)^{1/4} - 1\right] \approx 4 \times 0,014674 = 5,8695\% \approx 5,87\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q29",
        num: 29,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Yếu tố nào sau đây không ảnh hưởng đến thời giá tiền tệ?",
        options: {
          A: "Lượng tiền và hàng hóa trong lưu thông",
          B: "Những ngày lễ lớn trong năm",
          C: "Sự phát triển hay suy thoái của nền kinh tế mà đồng tiền đó đại diện",
          D: "Tất cả các câu trả lời trên đều sai"
        },
        answer: "B",
        explanation: String.raw`Thời giá tiền tệ chịu chi phối bởi lạm phát (quan hệ tiền – hàng trong lưu thông), tỷ suất sinh lời thực và tình trạng tăng trưởng hay suy thoái kinh tế. Những ngày lễ lớn trong năm không phải nhân tố quyết định giá trị tiền tệ theo thời gian.`,
        sourceCorrection: String.raw`Đáp án gốc trong PDF ghi D (Tất cả các câu trả lời trên đều sai), nhưng về mặt kinh tế, lượng tiền-hàng lưu thông (A) tác động đến lạm phát và sự phát triển/suy thoái kinh tế (C) tác động đến lãi suất và rủi ro — đều ảnh hưởng trực tiếp đến thời giá tiền tệ; còn những ngày lễ lớn trong năm (B) không ảnh hưởng đến thời giá tiền tệ. Đã đính chính đáp án thành B.`
      },
      {
        id: "bank5-q30",
        num: 30,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Một nhà đầu tư, đầu tư 100 triệu đồng với suất sinh lời từ quí 1 đến quí 3 lần lượt là 3%, 4%, 5%, ghép lãi hàng quí. Hỏi sau 3 quí, nhà đầu tư có được bao nhiêu từ khoản đầu tư này.",
        options: {
          A: "309 triệu đồng",
          B: "112,476 triệu đồng",
          C: "109,273 triệu đồng",
          D: "110,313 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Áp dụng lãi kép nối tiếp qua 3 quý: $FV = 100 \times (1 + 0,03)(1 + 0,04)(1 + 0,05) = 100 \times 1,12476 = 112,476\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q31",
        num: 31,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Doanh nghiệp vay Ngân hàng 1 tỷ đồng, thời hạn vay 1 năm; lãi suất 15%/năm; trả lãi trước ngay khi nhận vốn vay. Vậy lãi suất hiệu dụng năm của khoản vay này, và khoản tiền công ty nhận được khi vay là bao nhiêu?",
        options: {
          A: "17,65 % và 850 triệu đồng",
          B: "15% và 1 tỷ đồng",
          C: "15% và 850 triệu đồng",
          D: "17,65% và 1 tỷ đồng"
        },
        answer: "A",
        explanation: String.raw`Vì trả lãi trước $15\% \times 1.000 = 150\text{ triệu đồng}$ ngay khi nhận nợ, số tiền công ty thực nhận là $1.000 - 150 = 850\text{ triệu đồng}$ và cuối năm trả lại $1.000\text{ triệu đồng}$. Lãi suất hiệu dụng năm là $r_{\text{eff}} = \frac{150}{850} \approx 17,65\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q32",
        num: 32,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Nếu dự kiến lạm phát tăng trong trường hợp các yếu tố khác không đổi, lãi suất danh nghĩa sẽ:",
        options: {
          A: "Giảm, để bù đắp cho lạm phát kỳ vọng cao hơn",
          B: "Tăng, để bù đắp cho sự mất mát dự kiến trong sức mua của tiền",
          C: "Giữ nguyên, vì chúng không liên quan đến lạm phát",
          D: "Có thể tăng hoặc giảm tùy theo đồng tiền"
        },
        answer: "B",
        explanation: String.raw`Theo hiệu ứng Fisher $(1 + R) = (1 + r)(1 + h)$, khi lạm phát kỳ vọng $h$ tăng mà lãi suất thực $r$ không đổi, lãi suất danh nghĩa $R$ phải tăng lên để bù đắp cho sự sụt giảm sức mua dự kiến của tiền tệ.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q33",
        num: 33,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu chiết khấu n kỳ với lãi suất i%/kỳ, 200 triệu đồng có hiện giá là 80 triệu đồng; thì giá trị tương lai của 200 triệu đồng sau n kỳ với lãi suất tích lũy mỗi kỳ i%, sẽ là:",
        options: {
          A: "500 triệu đồng",
          B: "400 triệu đồng",
          C: "280 triệu đồng",
          D: "320 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Từ $PV = \frac{200}{(1 + i)^n} = 80$, ta rút ra hệ số tích lũy $(1 + i)^n = \frac{200}{80} = 2,5$. Do đó giá trị tương lai của $200\text{ triệu đồng}$ sau $n$ kỳ là $FV = 200 \times (1 + i)^n = 200 \times 2,5 = 500\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q34",
        num: 34,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Với lãi suất chiết khấu 5%/năm. Chuỗi tiền phát sinh vào cuối năm 1, 2, 3 lần lượt là 200 triệu, 400 triệu, 300 triệu đồng; có hiện giá là bao nhiêu?",
        options: {
          A: "821,29 triệu đồng",
          B: "812,44 triệu đồng",
          C: "803,78 triệu đồng",
          D: "900 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Hiện giá chuỗi tiền: $PV = \frac{200}{1,05} + \frac{400}{1,05^2} + \frac{300}{1,05^3} \approx 190,476 + 362,812 + 259,151 = 812,44\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q35",
        num: 35,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Gửi 200 triệu đồng, lãi suất 10%/năm, lãi nhập gốc hàng tháng. Sau 5 năm có được:",
        options: {
          A: "300 triệu đồng",
          B: "329,1 triệu đồng",
          C: "322,1 triệu đồng",
          D: "302,9 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Ghép lãi hàng tháng trong $5 \times 12 = 60\text{ tháng}$ với lãi suất $\frac{10\%}{12}/\text{tháng}$: $FV = 200 \times \left(1 + \frac{0,10}{12}\right)^{60} \approx 200 \times 1,645309 \approx 329,1\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q36",
        num: 36,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu năm đầu tiên, tỷ suất sinh lời trên vốn là 50%, tiếp tục đầu tư mà cuối năm thứ hai kết quả vẫn trở lại bằng vốn đầu tư. Hỏi tỷ suất sinh lời của năm thứ hai là bao nhiêu?",
        options: {
          A: "50%",
          B: "không lời không lỗ",
          C: "âm 50%",
          D: "âm 33,33%"
        },
        answer: "D",
        explanation: String.raw`Gọi tỷ suất sinh lời năm thứ hai là $r_2$. Để cuối năm 2 vừa hòa vốn ban đầu: $(1 + 0,50)(1 + r_2) = 1 \Rightarrow 1 + r_2 = \frac{1}{1,5} = \frac{2}{3} \Rightarrow r_2 = -\frac{1}{3} \approx -33,33\%$ (âm 33,33%).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q37",
        num: 37,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Lãi suất thực theo năm là:",
        options: {
          A: "Lãi suất công bố",
          B: "Lãi suất công bố đã điều chỉnh theo sự mất giá của tiền do lạm phát",
          C: "Lãi suất hiệu dụng năm",
          D: "Lãi suất hiệu dụng năm đã điều chỉnh sự mất giá của tiền do lạm phát"
        },
        answer: "D",
        explanation: String.raw`Trong phương trình Fisher $(1 + R) = (1 + r)(1 + h)$, $R$ là lãi suất hiệu dụng năm (đã quy đổi về thực nhận theo năm) và $r$ là lãi suất thực năm sau khi đã loại trừ tác động lạm phát $h$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q38",
        num: 38,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Nếu giá trị tương lai của 500 triệu đồng với lãi suất i%/kỳ, sau n kỳ là 2 tỷ đồng; thì 500 triệu đồng ở cuối kỳ n, với lãi suất chiết khấu mỗi kỳ i%, có hiện giá là:",
        options: {
          A: "1.500 triệu đồng",
          B: "100 triệu đồng",
          C: "40 triệu đồng",
          D: "125 triệu đồng"
        },
        answer: "D",
        explanation: String.raw`Từ giả thiết $FV = 500 \times (1 + i)^n = 2.000\text{ triệu đồng}$, suy ra hệ số tích lũy $(1 + i)^n = \frac{2.000}{500} = 4$. Vậy hiện giá của $500\text{ triệu đồng}$ ở cuối kỳ $n$ là $PV = \frac{500}{(1 + i)^n} = \frac{500}{4} = 125\text{ triệu đồng}$.`,
        sourceCorrection: String.raw`Đề gốc ghi 4 phương án là 1.500 / 100 / 40 / 55 triệu đồng và chọn D (55 triệu đồng), nhưng về mặt toán học: $FV = 500(1+i)^n = 2.000 \Rightarrow (1+i)^n = 4 \Rightarrow PV = 500 / 4 = 125$ triệu đồng. Đã đính chính phương án D thành 125 triệu đồng.`
      },
      {
        id: "bank5-q39",
        num: 39,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Hôm nay bạn phải trả ngân hàng 16.892.000 đồng vốn và lãi, cho số tiền đã vay ngân hàng 6 tháng trước đó. Nếu lãi suất vay là 2%/tháng, tính lãi tháng, thì 6 tháng trước bạn đã vay là bao nhiêu?",
        options: {
          A: "15 triệu đồng",
          B: "14 triệu đồng",
          C: "14,11 triệu đồng",
          D: "13,32 triệu đồng"
        },
        answer: "A",
        explanation: String.raw`Số tiền gốc vay 6 tháng trước là hiện giá của $16.892.000\text{ đồng}$ chiết khấu 6 tháng với lãi suất $2\%/\text{tháng}$: $PV = \frac{16,892}{(1,02)^6} = \frac{16,892}{1,126162} \approx 15,00\text{ triệu đồng}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q40",
        num: 40,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Khách hàng mua nhà của công ty Hưng Thịnh giá 5 tỷ đồng/căn. Trả ngay 20%; số còn lại, được ngân hàng cho vay, lãi suất 15%/năm, và sẽ trả góp dần cho ngân hàng trong 15 năm với số tiền bằng nhau hàng năm. Kỳ trả đầu tiên là cuối năm thứ nhất. Tính số tiền người mua trả cho ngân hàng mỗi năm.",
        options: {
          A: "641,65 triệu đồng",
          B: "684,07 triệu đồng",
          C: "934,09 triệu đồng",
          D: "855,09 triệu đồng"
        },
        answer: "B",
        explanation: String.raw`Số tiền vay ngân hàng (80% giá trị căn nhà) là $PV = 5.000 \times 80\% = 4.000\text{ triệu đồng}$. Trả góp đều cuối năm trong $n = 15\text{ năm}$ với $r = 15\%/\text{năm}$: $PMT = \frac{4.000 \times 0,15}{1 - (1,15)^{-15}} = \frac{600}{0,877106} \approx 684,07\text{ triệu đồng/năm}$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q41",
        num: 41,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Lý thuyết đánh đổi cơ cấu vốn có nội dung cho rằng",
        options: {
          A: "Doanh nghiệp có thể sử dụng nợ không giới hạn",
          B: "Không có ảnh hưởng của lá chắn thuế đến hoạt động kinh doanh của doanh nghiệp",
          C: "Doanh nghiệp sử dụng nợ trong giới hạn nhất định",
          D: "Việc sử dụng nợ nhiều hay ít, không ảnh hưởng đến giá trị doanh nghiệp"
        },
        answer: "C",
        explanation: String.raw`Lý thuyết đánh đổi cơ cấu vốn (Trade-off Theory) cân bằng giữa lợi ích lá chắn thuế của nợ vay và chi phí kiệt quệ tài chính tăng dần khi vay quá nhiều, nên doanh nghiệp chỉ sử dụng nợ trong giới hạn tối ưu nhất định.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q42",
        num: 42,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Mục tiêu của doanh nghiệp khi quyết định sử dụng các nguồn tài trợ:",
        options: {
          A: "Tối đa hóa chi phí sử dụng vốn",
          B: "Tối đa hóa số nguồn vốn huy động được.",
          C: "Tối thiểu hóa chi phí sử dụng vốn.",
          D: "Tối thiểu hóa giá trị mang lại từ việc sử dụng nguồn tài trợ."
        },
        answer: "C",
        explanation: String.raw`Khi ra quyết định tài trợ, mục tiêu tài chính trực tiếp là tối thiểu hóa chi phí sử dụng vốn bình quân ($\text{WACC}$) nhằm tối đa hóa giá trị doanh nghiệp.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q43",
        num: 43,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Chỉ tiêu phản ánh cơ cấu vốn của doanh nghiệp?",
        options: {
          A: "Tỷ lệ vốn chủ sở hữu trên tổng tài sản",
          B: "Tỷ lệ nợ trên vốn chủ sở hữu",
          C: "Tỷ lệ nợ trên tổng tài sản",
          D: "Các câu trên đều đúng"
        },
        answer: "D",
        explanation: String.raw`Cơ cấu vốn phản ánh tỷ trọng các nguồn vốn dài hạn tài trợ cho tài sản, nên đều có thể biểu diễn thông qua tỷ lệ vốn chủ sở hữu trên tổng tài sản ($E/V$), tỷ lệ nợ trên vốn chủ sở hữu ($D/E$) hoặc tỷ lệ nợ trên tổng tài sản ($D/V$).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q44",
        num: 44,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Khi tỷ lệ giữ lại lợi nhuận để tái đầu tư (plowback ratio) tăng lên 10%. Để giữ cho cổ tức được chi trả DPS không giảm so với trước đó, thì EPS của công ty sẽ phải",
        options: {
          A: "Tăng lên hơn 10%",
          B: "Giảm đúng bằng 10%",
          C: "Tăng lên đúng bằng 10%",
          D: "Giảm đi hơn 10%"
        },
        answer: "A",
        explanation: String.raw`Ta có $\text{DPS} = (1 - b)\times\text{EPS}$. Khi tỷ lệ giữ lại $b$ tăng thêm $10\text{ điểm phần trăm}$ (từ $b_0$ lên $b_0 + 0,10$), tỷ lệ chi trả cổ tức giảm từ $(1 - b_0)$ xuống $(0,90 - b_0)$, tức giảm một tỷ lệ $\frac{0,10}{1 - b_0} \ge 10\%$. Để $\text{DPS}$ không giảm, $\text{EPS}$ phải tăng ít nhất $\frac{1}{1 - 0,10/(1 - b_0)} - 1 \ge \frac{1}{0,9} - 1 \approx 11,11\%$, tức luôn lớn hơn $10\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q45",
        num: 45,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Khi nào thì cổ tức cổ đông phổ thông được chia bằng đúng với EPS của năm đó?",
        options: {
          A: "Khi tỷ lệ chia cổ tức bằng 0",
          B: "Khi doanh nghiệp giữ lại toàn bộ lợi nhuận, hay nói cách khác là doanh nghiệp không chia cổ tức cho cổ đông.",
          C: "Khi toàn bộ lợi nhuận sau thuế được công ty sử dụng để chia cổ tức cho cổ đông.",
          D: "Tất cả câu trên đều đúng"
        },
        answer: "C",
        explanation: String.raw`Vì $\text{DPS} = \text{EPS} \times \text{Tỷ lệ chi trả cổ tức}$, cổ tức mỗi cổ phần ($\text{DPS}$) bằng đúng $\text{EPS}$ khi toàn bộ lợi nhuận sau thuế (không có cổ tức ưu đãi) được chi trả 100% làm cổ tức.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q46",
        num: 46,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Để đánh giá khả năng trả lãi tiền vay của doanh nghiệp, người ta sử dụng chỉ tiêu nào sau đây:",
        options: {
          A: "EBITDA",
          B: "EBIT",
          C: "EBT",
          D: "EBIT x (1 - thuế suất thuế TNDN)"
        },
        answer: "B",
        explanation: String.raw`Hệ số khả năng thanh toán lãi vay ($\text{TIE} = \frac{\text{EBIT}}{I}$) sử dụng $\text{EBIT}$ làm thước đo nguồn lợi nhuận hoạt động để chi trả chi phí lãi vay.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q47",
        num: 47,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Năm N, công ty đạt lợi nhuận sau thuế 2 tỷ đồng. Tổng vốn sử dụng 20 tỷ đồng, trong đó 40% vốn chủ sở hữu, còn lại là nợ vay, chi phí nợ trước thuế 10%/năm. Tính ROE. Biết thuế suất thuế TNDN 20%.",
        options: {
          A: "6%",
          B: "12%",
          C: "16,67%",
          D: "25%"
        },
        answer: "D",
        explanation: String.raw`Vốn chủ sở hữu là $E = 20 \times 40\% = 8\text{ tỷ đồng}$. Vì lợi nhuận sau thuế $\text{EAT} = 2\text{ tỷ đồng}$ đã trừ hết lãi vay và thuế TNDN, nên $\text{ROE} = \frac{\text{EAT}}{E} = \frac{2}{8} = 25\%$. (Lãi suất vay $10\%$ và thuế suất $20\%$ là thông tin nhiễu không cần dùng lại).`,
        sourceCorrection: null
      },
      {
        id: "bank5-q48",
        num: 48,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Công ty A có ROE là 16%, tỷ lệ chia cổ tức là 35%. Tốc độ tăng trưởng cổ tức (g) có kết quả là:",
        options: {
          A: "5,6%",
          B: "29,4%",
          C: "10,4%",
          D: "12%"
        },
        answer: "C",
        explanation: String.raw`Với tỷ lệ chi trả cổ tức $35\%$, tỷ lệ lợi nhuận giữ lại tái đầu tư là $b = 1 - 0,35 = 65\%$. Tốc độ tăng trưởng cổ tức là $g = \text{ROE} \times b = 16\% \times 0,65 = 10,4\%$.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q49",
        num: 49,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "Các công ty sử dụng thị trường tiền tệ như thế nào?",
        options: {
          A: "Huy động vốn cho mục đích dài hạn",
          B: "Quản lý thanh khoản và huy động vốn ngắn hạn",
          C: "Hỗ trợ tài chính cho các dự án quy mô lớn",
          D: "Phát hành trái phiếu và vốn cổ phần"
        },
        answer: "B",
        explanation: String.raw`Thị trường tiền tệ giao dịch các công cụ nợ ngắn hạn (kỳ hạn dưới 1 năm) có tính thanh khoản cao, giúp doanh nghiệp quản lý thanh khoản tạm thời (đầu tư tiền nhàn rỗi) và huy động vốn ngắn hạn.`,
        sourceCorrection: null
      },
      {
        id: "bank5-q50",
        num: 50,
        chapterId: "ross-ch15",
        chapterLabel: "Ross — Chương 15",
        type: "Lý thuyết",
        question: "Trong qui trình phân phối lợi nhuận của công ty cổ phần, phát biểu nào sau đây là sai ?",
        options: {
          A: "Chi phí lãi vay được trả trước thuế thu nhập doanh nghiệp",
          B: "Lãi trái phiếu được trả sau cổ tức của cổ đông ưu tiên",
          C: "Cổ tức của cổ đông ưu tiên được trả sau thuế thu nhập doanh nghiệp",
          D: "Chi trả cổ tức cho cổ đông ưu tiên trước cổ đông thường"
        },
        answer: "B",
        explanation: String.raw`Phát biểu B sai. Trong thứ tự phân phối lợi nhuận, lãi trái phiếu (chi phí lãi vay) được chi trả trước khi tính thuế TNDN; sau khi nộp thuế mới chia cổ tức cho cổ đông ưu tiên rồi cuối cùng đến cổ đông thường.`,
        sourceCorrection: null
      }
    ]
  }
);
