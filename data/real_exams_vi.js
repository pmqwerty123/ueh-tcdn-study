window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [], examSets: [] };
window.TCDN_DATA.examSets = window.TCDN_DATA.examSets || [];

window.TCDN_DATA.examSets.push(
  {
    id: "ueh-de-1",
    title: "Đề thi thật UEH — Đề 1",
    subtitle: "24 câu trắc nghiệm KTHP UEH (kèm lời giải chi tiết đã kiểm chứng)",
    category: "real",
    badge: "Đề thật UEH",
    durationMinutes: 45,
    sourceNote: "Nguồn: PDF Đề 1–2 TCDN UEH",
    questions: [
      {
        id: "de1-q1",
        num: 1,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Cấu trúc vốn của một công ty đề cập đến ___________",
        options: {
          A: "cách mà công ty huy động nguồn tài trợ cho việc đầu tư mua sắm tài sản của công ty",
          B: "cách mà công ty chi trả cổ tức cho cổ đông",
          C: "cách mà công ty nắm giữ tiền mặt",
          D: "cách mà công ty đầu tư mua sắm, phân bổ tài sản của công ty"
        },
        answer: "A",
        explanation: "Cấu trúc vốn (Capital Structure) đề cập đến cách doanh nghiệp kết hợp nợ dài hạn và vốn chủ sở hữu để huy động nguồn tài trợ cho tài sản dài hạn. Phương án B là chính sách cổ tức; C thuộc quản trị tiền mặt ngắn hạn; D là hoạch định ngân sách vốn (Capital Budgeting).",
        sourceCorrection: null
      },
      {
        id: "de1-q2",
        num: 2,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Disneyland có biên lợi nhuận là 3%, tỷ lệ chi trả cổ tức là 35%, số vòng quay tổng tài sản là 1,25 và bội số vốn cổ phần là 1,30. Tốc độ tăng trưởng ổn định của công ty là ________",
        options: {
          A: "3,27%",
          B: "3,57%",
          C: "4,27%",
          D: "4,67%"
        },
        answer: "A",
        explanation: String.raw`Theo đẳng thức DuPont: $\text{ROE} = 0,03 \times 1,25 \times 1,30 = 4,875\%$. Tỷ lệ lợi nhuận giữ lại $b = 1 - 0,35 = 0,65$. Tốc độ tăng trưởng ổn định (bền vững): $\text{SGR} = \frac{\text{ROE} \times b}{1 - \text{ROE} \times b} = \frac{0,04875 \times 0,65}{1 - 0,04875 \times 0,65} = \frac{0,0316875}{0,9683125} = 3,2724\% \approx 3,27\%$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q3",
        num: 3,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "____________ là tỷ lệ tăng trưởng tối đa có thể đạt được mà không cần huy động thêm vốn cổ phần từ bên ngoài khi phải duy trì tỷ lệ nợ trên vốn cổ phần không đổi.",
        options: {
          A: "Tỷ lệ tăng trưởng doanh thu",
          B: "Tỷ lệ tăng trưởng lợi tức cổ phần",
          C: "Tỷ lệ tăng trưởng ổn định",
          D: "Tỷ lệ tăng trưởng nội tại"
        },
        answer: "C",
        explanation: "Tỷ lệ tăng trưởng ổn định / bền vững (Sustainable Growth Rate — SGR) là tốc độ tăng trưởng tối đa mà doanh nghiệp đạt được mà không phát hành thêm vốn cổ phần mới bên ngoài, đồng thời giữ nguyên tỷ lệ Nợ/VCSH. Ngược lại, Tỷ lệ tăng trưởng nội tại (IGR) giả định không dùng bất kỳ tài trợ bên ngoài nào (kể cả nợ).",
        sourceCorrection: null
      },
      {
        id: "de1-q4",
        num: 4,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "Công ty A hiện đang có thu nhập hoạt động 1.000.000 USD, tổng chi phí hoạt động cố định phát sinh trong năm là 500.000 USD. Nếu doanh thu hiện tại tăng thêm 10% thì thu nhập hoạt động của công ty tăng thêm _________",
        options: {
          A: "15%",
          B: "3,5%",
          C: "1,75%",
          D: "17,5%"
        },
        answer: "A",
        explanation: String.raw`Độ lớn đòn bẩy hoạt động là $\text{DOL} = \frac{\text{EBIT} + FC}{\text{EBIT}} = \frac{1.000.000 + 500.000}{1.000.000} = 1,50$. Khi doanh thu tăng 10%, thu nhập hoạt động ($\text{EBIT}$) tăng thêm $1,50 \times 10\% = 15\%$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q5",
        num: 5,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Lý thuyết",
        question: "Người bán thường cho phép người mua kéo dài thời hạn thanh toán hơn trong trường hợp",
        options: {
          A: "Nếu khách hàng mua hàng với quy mô lớn",
          B: "Nếu khách hàng cần thời gian để xác minh chất lượng hàng hóa",
          C: "Nếu khách hàng không tiêu thụ được nhanh chóng",
          D: "Tất cả các trường hợp trên"
        },
        answer: "D",
        explanation: "Theo Ross Chương 28, thời hạn tín dụng (credit period) thường được kéo dài khi giá trị đơn hàng lớn, khi người mua cần thời gian kiểm tra chất lượng hàng hóa, hoặc khi hàng hóa có vòng quay chậm (tùy thuộc vào chu kỳ kinh doanh của người mua và cạnh tranh ngành).",
        sourceCorrection: null
      },
      {
        id: "de1-q6",
        num: 6,
        chapterId: "ross-ch19",
        chapterLabel: "Ross — Chương 19",
        type: "Tính toán",
        question: "Một công ty có giá trị thị trường bằng giá trị sổ sách. Hiện tại, công ty có lượng tiền mặt dư thừa là 600 USD và các tài sản khác là 5.400 USD. Vốn chủ sở hữu (VCP) trị giá 6.000 USD. Công ty có 500 cổ phiếu đang lưu hành và lợi nhuận ròng là 900 USD. Thu nhập trên mỗi cổ phần sẽ là bao nhiêu nếu công ty sử dụng lượng tiền mặt dư thừa của mình để mua lại cổ phiếu?",
        options: {
          A: "1,50 USD",
          B: "1,80 USD",
          C: "1,20 USD",
          D: "2,00 USD"
        },
        answer: "D",
        explanation: String.raw`Giá cổ phiếu hiện tại là $P_0 = \frac{6.000}{500} = 12\text{ USD/cp}$. Dùng 600 USD tiền mặt dư thừa mua lại được $\frac{600}{12} = 50$ cổ phiếu, nên số cổ phiếu lưu hành còn lại là $500 - 50 = 450$ cổ phiếu. Vậy $\text{EPS}_{\text{mới}} = \frac{900}{450} = 2,00\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q7",
        num: 7,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Nếu công ty chấp nhận dự án A thì việc chấp nhận dự án B là không thể vì cả hai dự án đều được yêu cầu phải sử dụng đồng thời cùng một hệ thống nhà xưởng máy móc. Các dự án A và B được gọi là",
        options: {
          A: "Các dự án loại trừ lẫn nhau",
          B: "Các dự án độc lập lẫn nhau",
          C: "A và B đều đúng",
          D: "A và B đều sai"
        },
        answer: "A",
        explanation: "Hai dự án cạnh tranh cùng một nguồn lực giới hạn nên việc chọn dự án này loại bỏ khả năng thực hiện dự án kia được gọi là các dự án loại trừ lẫn nhau (mutually exclusive projects).",
        sourceCorrection: null
      },
      {
        id: "de1-q8",
        num: 8,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Một dự án đầu tư có dòng tiền thuần phát sinh tăng thêm mỗi năm như sau: Năm 0: -24.000 USD | Năm 1: 8.000 USD | Năm 2: 12.000 USD | Năm 3: 9.000 USD. Với lãi suất chiết khấu là 9,5%, dự án này nên _______ vì _______:",
        options: {
          A: "được chấp nhận; IRR lớn hơn lãi suất chiết khấu 0,39%",
          B: "được chấp nhận; IRR lớn hơn lãi suất chiết khấu 3,9%",
          C: "được chấp nhận; IRR là số dương",
          D: "từ chối; IRR nhỏ hơn lãi suất chiết khấu 3,9%"
        },
        answer: "A",
        explanation: String.raw`Giải phương trình $-24.000 + \frac{8.000}{1+\text{IRR}} + \frac{12.000}{(1+\text{IRR})^2} + \frac{9.000}{(1+\text{IRR})^3} = 0$ thu được $\text{IRR} = 9,8886\% \approx 9,89\%$. Vì $\text{IRR} > 9,50\%$ đúng $9,89\% - 9,50\% = 0,39\%$ ($\text{NPV} = +158,36\text{ USD} > 0$), dự án nên được chấp nhận.`,
        sourceCorrection: null
      },
      {
        id: "de1-q9",
        num: 9,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Tính toán",
        question: "Smith and Johnson có doanh thu dự kiến lần lượt là 380.000 USD, 340.000 USD, 430.000 USD, 480.000 USD cho các tháng từ tháng Giêng đến tháng Tư. Thời hạn của khoản phải thu của khách hàng là 15 ngày. Nếu một năm có 360 ngày thì Smith and Johnson đã thu được ______ trong tháng 3.",
        options: {
          A: "360.000 USD",
          B: "385.000 USD",
          C: "430.000 USD",
          D: "340.000 USD"
        },
        answer: "B",
        explanation: String.raw`Với năm 360 ngày (mỗi tháng 30 ngày) và kỳ thu tiền bình quân $d = 15$ ngày, tỷ lệ doanh thu thu trong tháng là $1 - \frac{15}{30} = 50\%$ và thu ở tháng kế tiếp là $\frac{15}{30} = 50\%$. Tiền thu trong tháng 3 bằng $50\%(430.000) + 50\%(340.000) = 215.000 + 170.000 = 385.000\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q10",
        num: 10,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Một công ty đang xem xét 2 dự án có dòng tiền thuần phát sinh như sau: Năm 1: A = 2.500 USD, B = 4.000 USD; Năm 2: A = 3.000 USD, B = 3.500 USD; Năm 3: A = 3.500 USD, B = 3.000 USD; Năm 4: A = 4.000 USD, B = 2.500 USD. Phát biểu nào sau đây là đúng về 2 dự án này? I. Cả 2 dự án đều có giá trị tương lai bằng nhau vào cuối năm 4, với bất kỳ mức lãi suất chiết khấu dương nào. II. Cả 2 dự án đều có giá trị tương lai bằng nhau vào cuối năm 4, với lãi suất chiết khấu bằng 0. III. Cả 2 dự án đều có giá trị tương lai bằng nhau vào mọi thời điểm, với bất kỳ mức lãi suất chiết khấu dương nào. IV. Dự án A có giá trị tương lai cao hơn dự án B tại mọi thời điểm, với bất kỳ mức lãi suất chiết khấu dương nào.",
        options: {
          A: "Câu I và II",
          B: "Câu II",
          C: "Câu II và IV",
          D: "Câu I, III, IV"
        },
        answer: "B",
        explanation: String.raw`Khi lãi suất $r = 0$, tổng dòng tiền của cả A và B đều bằng $2.500 + 3.000 + 3.500 + 4.000 = 13.000\text{ USD}$, nên phát biểu II đúng. Khi $r > 0$, Dự án B nhận được các dòng tiền lớn sớm hơn nên được ghép lãi lâu hơn và có giá trị tương lai (cũng như hiện giá) cao hơn Dự án A; vì vậy I, III và IV đều sai.`,
        sourceCorrection: null
      },
      {
        id: "de1-q11",
        num: 11,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Dòng tiền của công ty phải bằng: $\\text{CF(A)} = \\text{CF(B)} + \\text{CF(S)}$",
        options: {
          A: "Dòng tiền dành cho các cổ đông cộng với dòng tiền dành cho chủ nợ",
          B: "Dòng tiền dành cho chủ nợ trừ đi dòng tiền dành cho các cổ đông",
          C: "Dòng tiền dành cho Chính phủ cộng với dòng tiền dành cho các cổ đông",
          D: "Dòng tiền dành cho các cổ đông trừ đi dòng tiền dành cho chủ nợ"
        },
        answer: "A",
        explanation: String.raw`Theo Đồng nhất thức dòng tiền trong Ross Chương 2, Dòng tiền từ tài sản $\text{CF(A)}$ luôn phân phối hết cho hai nhóm nhà cung cấp vốn: chủ nợ (bondholders — $\text{CF(B)}$) và cổ đông (stockholders — $\text{CF(S)}$).`,
        sourceCorrection: null
      },
      {
        id: "de1-q12",
        num: 12,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Tỷ suất sinh lợi hiệu dụng (EAR) của mức lãi suất công bố r (APR) = 14,9%/năm được ghép lãi theo tháng (m = 12) bằng _______?",
        options: {
          A: "16,17%",
          B: "16,07%",
          C: "16,01%",
          D: "15,96%"
        },
        answer: "D",
        explanation: String.raw`$\text{EAR} = \left(1 + \frac{0,149}{12}\right)^{12} - 1 = (1,0124167)^{12} - 1 = 15,9609\% \approx 15,96\%$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q13",
        num: 13,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Bất lợi chính của việc tách bạch giữa quyền quản lý và quyền sở hữu của một công ty cổ phần là ____________",
        options: {
          A: "phát sinh chi phí đại diện",
          B: "công ty có thể thuê được những nhà quản lý chuyên nghiệp",
          C: "đời sống của công ty được xem là vĩnh viễn",
          D: "các cổ đông thuận lợi trong việc chuyển đổi quyền sở hữu mà không ảnh hưởng các hoạt động của công ty"
        },
        answer: "A",
        explanation: "Khi cổ đông (người sở hữu) tách khỏi ban giám đốc (người điều hành), mâu thuẫn lợi ích giữa hai bên tạo ra vấn đề đại diện và phát sinh chi phí đại diện (agency costs). Các phương án B, C, D đều là ưu điểm của mô hình công ty cổ phần.",
        sourceCorrection: null
      },
      {
        id: "de1-q14",
        num: 14,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Backwoods Lumber Co. có tỷ lệ nợ trên vốn chủ sở hữu là 0,80. Chi phí sử dụng vốn bình quân (WACC) là 12% và chi phí vốn chủ sở hữu ($r_E$) là 15,68%. Chi phí sử dụng nợ của công ty theo Định đề II MM trong điều kiện không có thuế là bao nhiêu?",
        options: {
          A: "7,4%",
          B: "8,2%",
          C: "7,1%",
          D: "8,6%"
        },
        answer: "A",
        explanation: String.raw`Với $D/E = 0,80$, tỷ trọng nợ là $\frac{D}{V} = \frac{0,80}{1 + 0,80} = \frac{4}{9}$ và tỷ trọng VCSH là $\frac{E}{V} = \frac{5}{9}$. Khi không có thuế, $\text{WACC} = R_0 = 12\% = \frac{5}{9}(15,68\%) + \frac{4}{9}R_D \implies 12\% = 8,7111\% + \frac{4}{9}R_D \implies R_D = 3,2889\% \times \frac{9}{4} = 7,40\%$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q15",
        num: 15,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Có thông tin về dòng tiền thuần phát sinh tăng thêm qua các năm của 2 dự án loại trừ nhau mà công ty Xerox đang xem xét như sau: Dự án A: CF0 = -21.000 USD, CF1 = 5.000 USD, CF2 = 9.000 USD, CF3 = 12.000 USD; Dự án B: CF0 = -15.000 USD, CF1 = 4.000 USD, CF2 = 8.000 USD, CF3 = 10.000 USD. Chi phí sử dụng vốn của dự án là 12%/năm. Chỉ số sinh lợi (PI) của 2 dự án lần lượt là ___; _____ từ đó công ty Xerox nên _________ vì _________",
        options: {
          A: "0,961; 1,138; chọn dự án B; PIB > PIA",
          B: "0,592; 1,436; chọn dự án B; PIB > PIA",
          C: "1,281; 1,144; chọn dự án A; PIA > PIB",
          D: "1,511; 1,374; chọn dự án A; PIA > PIB"
        },
        answer: "A",
        explanation: String.raw`Tại $r = 12\%$: $\text{PV}_A = \frac{5.000}{1,12} + \frac{9.000}{1,12^2} + \frac{12.000}{1,12^3} = 4.464,29 + 7.174,74 + 8.541,36 = 20.180,39\text{ USD} \implies \text{PI}_A = \frac{20.180,39}{21.000} = 0,961$ ($\text{NPV}_A = -819,61\text{ USD} < 0$). $\text{PV}_B = \frac{4.000}{1,12} + \frac{8.000}{1,12^2} + \frac{10.000}{1,12^3} = 3.571,43 + 6.377,55 + 7.117,80 = 17.066,78\text{ USD} \implies \text{PI}_B = \frac{17.066,78}{15.000} = 1,138$ ($\text{NPV}_B = +2.066,78\text{ USD} > 0$). Do đó chọn dự án B.`,
        sourceCorrection: null
      },
      {
        id: "de1-q16",
        num: 16,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "Giao dịch nào sau đây làm tăng vốn luân chuyển ròng (NWC) của doanh nghiệp?",
        options: {
          A: "Thu 2.500 USD nợ phải thu của một khách hàng mua hàng của công ty",
          B: "Chi trả cổ tức bằng tiền mặt 2 triệu USD",
          C: "Chi trả 5.000 USD tiền nợ một nhà cung cấp",
          D: "Vay dài hạn 1 triệu USD và đầu tư số tiền này vào hàng tồn kho"
        },
        answer: "D",
        explanation: "Vốn luân chuyển ròng NWC = Tài sản ngắn hạn (TSNH) − Nợ ngắn hạn (NNH). Ở A: Tiền tăng 2.500 USD và Phải thu giảm 2.500 USD nên NWC không đổi. Ở B: Tiền giảm 2 triệu USD làm NWC giảm. Ở C: Tiền giảm 5.000 USD và Phải trả giảm 5.000 USD nên NWC không đổi. Ở D: Hàng tồn kho (TSNH) tăng 1 triệu USD trong khi Nợ dài hạn tăng (NNH không đổi), giúp NWC tăng thêm 1 triệu USD.",
        sourceCorrection: null
      },
      {
        id: "de1-q17",
        num: 17,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Vào đầu năm, tổng nợ của Pete là 350.000 USD trong đó nợ dài hạn là 310.000 USD. Vào cuối năm tổng nợ của công ty là 370.000 USD trong đó nợ dài hạn là 280.000 USD. Tiền lãi vay phải trả cho chủ nợ là 50.000 USD. Theo đó dòng tiền dành cho các chủ nợ là __________",
        options: {
          A: "80.000 USD",
          B: "20.000 USD",
          C: "0 USD",
          D: "-30.000 USD"
        },
        answer: "A",
        explanation: String.raw`Dòng tiền dành cho chủ nợ chỉ tính biến động nợ dài hạn: $\text{CF(B)} = \text{Lãi vay} - (\text{Nợ dài hạn cuối} - \text{Nợ dài hạn đầu}) = 50.000 - (280.000 - 310.000) = 50.000 - (-30.000) = 80.000\text{ USD}$. Tổng nợ là dữ kiện nhiễu.`,
        sourceCorrection: null
      },
      {
        id: "de1-q18",
        num: 18,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Độ nghiêng đòn bẩy tổng thể (DTL) nói lên ý nghĩa _______",
        options: {
          A: "Phần trăm thay đổi trong EPS do 1% thay đổi trong EBIT.",
          B: "Phần trăm thay đổi trong EPS do 1% thay đổi trong doanh thu.",
          C: "Phần trăm thay đổi trong EBIT do 1% thay đổi trong doanh thu.",
          D: "Phần trăm thay đổi trong EBIT do 1% thay đổi trong EPS."
        },
        answer: "B",
        explanation: String.raw`$\text{DTL} = \text{DOL} \times \text{DFL} = \frac{\%\Delta\text{EPS}}{\%\Delta\text{Doanh thu}}$, đo lường phần trăm thay đổi của EPS khi doanh thu thay đổi 1%. Phương án A là định nghĩa của DFL; C là định nghĩa của DOL.`,
        sourceCorrection: null
      },
      {
        id: "de1-q19",
        num: 19,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Trong điều kiện thị trường cạnh tranh hoàn hảo, đặc biệt là không có thuế, nợ có tác động đòn bẩy tài chính đến thu nhập của chủ sở hữu công ty nhưng không làm gia tăng giá trị thị trường của công ty vì ____________",
        options: {
          A: "các nhà đầu tư cá nhân có thể đi vay và cho vay cùng điều kiện nhưng mức lãi suất lại cao hơn khi so với công ty",
          B: "các nhà đầu tư cá nhân có thể đi vay và cho vay cùng điều kiện, cùng mức lãi suất với công ty",
          C: "các nhà đầu tư cá nhân có thể đi vay và cho vay không cùng điều kiện nhưng cùng mức lãi suất với công ty",
          D: "các nhà đầu tư cá nhân có thể đi vay và cho vay cùng điều kiện nhưng mức lãi suất lại thấp hơn khi so với công ty"
        },
        answer: "B",
        explanation: "Đây là giả định cốt lõi của cơ chế Đòn bẩy tự tạo (Homemade Leverage) trong Định đề MM I không thuế: nhà đầu tư cá nhân có thể tự vay hoặc cho vay ở cùng điều kiện và cùng mức lãi suất như doanh nghiệp, nên không trả thêm phí cho đòn bẩy của doanh nghiệp.",
        sourceCorrection: null
      },
      {
        id: "de1-q20",
        num: 20,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Vòng quay khoản phải thu càng cao thì",
        options: {
          A: "Tốc độ thu tiền khách hàng càng chậm hơn",
          B: "Tốc độ thu tiền khách hàng càng nhanh hơn",
          C: "Tốc độ trả tiền cho nhà cung cấp càng chậm hơn",
          D: "Tốc độ trả tiền cho nhà cung cấp càng nhanh hơn"
        },
        answer: "B",
        explanation: String.raw`Vòng quay khoản phải thu $= \frac{\text{Doanh thu bán chịu}}{\text{Phải thu bình quân}}$, và Kỳ thu tiền bình quân $= \frac{365}{\text{Vòng quay KPT}}$. Vòng quay càng cao nghĩa là số ngày thu tiền càng ngắn, tức tốc độ thu tiền khách hàng càng nhanh.`,
        sourceCorrection: null
      },
      {
        id: "de1-q21",
        num: 21,
        chapterId: "ross-ch19",
        chapterLabel: "Ross — Chương 19",
        type: "Lý thuyết",
        question: "Khi các yếu tố khác không đổi, giá trị thị trường của một cổ phiếu sẽ có xu hướng giảm gần bằng với số tiền cổ tức được chi trả vào _____________",
        options: {
          A: "ngày ghi sổ",
          B: "ngày thanh toán",
          C: "ngày không có cổ tức",
          D: "ngày thông báo chi trả cổ tức"
        },
        answer: "C",
        explanation: "Giá cổ phiếu điều chỉnh giảm tương ứng với số tiền cổ tức vào ngày giao dịch không hưởng quyền (ngày không có cổ tức — ex-dividend date), vì người mua vào ngày này không còn được nhận cổ tức kỳ này.",
        sourceCorrection: null
      },
      {
        id: "de1-q22",
        num: 22,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Một doanh nghiệp không sử dụng đòn bẩy tài chính có chi phí sử dụng vốn là 14% và EBIT bằng 150.000 USD. Một doanh nghiệp sử dụng đòn bẩy tài chính (hoạt động tương tự doanh nghiệp không sử dụng đòn bẩy tài chính) có giá trị sổ sách của nợ là 700.000 USD với lãi suất 7%. Thuế suất thuế thu nhập doanh nghiệp là 35%. Hãy xác định giá trị của doanh nghiệp có sử dụng đòn bẩy tài chính, với giả định là EBIT và mức vay nợ không đổi trong tương lai.",
        options: {
          A: "907.679 USD",
          B: "941.429 USD",
          C: "696.429 USD",
          D: "1.184.929 USD"
        },
        answer: "B",
        explanation: String.raw`Theo MM I có thuế: $V_U = \frac{\text{EBIT}(1 - T_C)}{R_0} = \frac{150.000(1 - 0,35)}{0,14} = \frac{97.500}{0,14} = 696.428,57\text{ USD}$. Cộng thêm hiện giá lá chắn thuế $T_C D = 0,35 \times 700.000 = 245.000\text{ USD} \implies V_L = 696.428,57 + 245.000 = 941.428,57 \approx 941.429\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q23",
        num: 23,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Có thông tin về thu nhập chịu thuế và thuế suất như sau: 0 – 50.000 USD: 15%; 50.000 – 75.000 USD: 25%; 75.000 – 100.000 USD: 34%; 100.000 – 135.000 USD: 39%. Công ty có thu nhập chịu thuế là 79.400 USD. Theo bạn công ty sẽ phải nộp thêm bao nhiêu tiền thuế nếu công ty tăng thu nhập chịu thuế của mình lên 21.000 USD?",
        options: {
          A: "7.014 USD",
          B: "7.140 USD",
          C: "7.004 USD",
          D: "7.160 USD"
        },
        answer: "D",
        explanation: String.raw`Khi tăng thêm 21.000 USD từ mức 79.400 USD, thu nhập mới đạt $79.400 + 21.000 = 100.400\text{ USD}$. Phần thu nhập tăng thêm từ 79.400 lên 100.000 USD ($20.600\text{ USD}$) chịu thuế suất 34%: $20.600 \times 0,34 = 7.004\text{ USD}$. Phần vượt 100.000 lên 100.400 USD ($400\text{ USD}$) chịu thuế suất 39%: $400 \times 0,39 = 156\text{ USD}$. Tổng thuế nộp thêm $= 7.004 + 156 = 7.160\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de1-q24",
        num: 24,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Tính toán",
        question: "Một công ty hiện có chu kỳ tiền mặt là 36 ngày. Giả sử rằng công ty thay đổi hoạt động kinh doanh để giảm kỳ thu tiền bình quân 4 ngày, tăng thời gian tồn kho lên 1 ngày và giảm thời gian phải trả cho nhà cung cấp 2 ngày. Độ dài của chu kỳ tiền mặt sẽ là _______ sau những thay đổi này.",
        options: {
          A: "37 ngày",
          B: "35 ngày",
          C: "33 ngày",
          D: "31 ngày"
        },
        answer: "B",
        explanation: String.raw`Biến động Chu kỳ tiền mặt: $\Delta\text{CC} = \Delta\text{Kỳ tồn kho} + \Delta\text{Kỳ thu tiền} - \Delta\text{Kỳ trả tiền} = (+1) + (-4) - (-2) = -1\text{ ngày}$. Chu kỳ tiền mặt mới $= 36 - 1 = 35\text{ ngày}$.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-de-2",
    title: "Đề thi thật UEH — Đề 2",
    subtitle: "24 câu trắc nghiệm KTHP UEH (Câu 1–4, 6–25 trong đề gốc, đã đánh số lại 1–24)",
    category: "real",
    badge: "Đề thật UEH",
    durationMinutes: 45,
    sourceNote: "Nguồn: PDF Đề 1–2 TCDN UEH (đề gốc nhảy từ Câu 4 sang Câu 6)",
    questions: [
      {
        id: "de2-q1",
        num: 1,
        chapterId: "ross-ch19",
        chapterLabel: "Ross — Chương 19",
        type: "Lý thuyết",
        question: "Với tất cả các yếu tố khác như nhau, chi trả cổ tức bằng cổ phiếu sẽ làm ____ số lượng cổ phiếu đang lưu hành và làm ____ giá trị trên mỗi cổ phiếu.",
        options: {
          A: "tăng; tăng",
          B: "giảm; tăng",
          C: "không đổi; tăng",
          D: "tăng; giảm"
        },
        answer: "D",
        explanation: String.raw`Trả cổ tức bằng cổ phiếu tỷ lệ $s$ làm số cổ phiếu tăng lên $N_0(1+s)$, trong khi tổng giá trị vốn chủ sở hữu không đổi nên thị giá mỗi cổ phiếu giảm xuống còn $\frac{P_0}{1+s}$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q2",
        num: 2,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Tính toán",
        question: "A&C có số vòng quay hàng tồn kho là 12,5; số vòng quay khoản phải thu là 6,8 và vòng quay khoản phải trả là 18,6. Giả định một năm có 365 ngày thì chu kỳ kinh doanh của công ty là:",
        options: {
          A: "82,88 ngày",
          B: "53,67 ngày",
          C: "105,85 ngày",
          D: "63,25 ngày"
        },
        answer: "A",
        explanation: String.raw`Chu kỳ kinh doanh (Operating Cycle) $= \text{Kỳ tồn kho} + \text{Kỳ thu tiền} = \frac{365}{12,5} + \frac{365}{6,8} = 29,20 + 53,6765 = 82,88\text{ ngày}$. (Lưu ý: vòng quay khoản phải trả là dữ kiện nhiễu vì đề hỏi Chu kỳ kinh doanh, không phải Chu kỳ tiền mặt).`,
        sourceCorrection: null
      },
      {
        id: "de2-q3",
        num: 3,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Đòn bẩy tài chính tự tạo (homemade leverage) là:",
        options: {
          A: "việc vay hoặc cho vay tiền của các nhà đầu tư cá nhân như một phương tiện để điều chỉnh mức độ đòn bẩy tài chính của họ",
          B: "việc công ty vay nợ để trả cổ tức cho các cổ đông",
          C: "việc công ty sử dụng nợ để tài trợ cho dự án đầu tư mở rộng của công ty",
          D: "việc gia tăng tỷ lệ nợ trên VCSH của một công ty"
        },
        answer: "A",
        explanation: "Đòn bẩy tự tạo (Homemade Leverage) là việc nhà đầu tư cá nhân tự đi vay ký quỹ hoặc mua trái phiếu để tự nhân bản/điều chỉnh đòn bẩy tài chính của danh mục cá nhân cho phù hợp với khẩu vị rủi ro của mình.",
        sourceCorrection: null
      },
      {
        id: "de2-q4",
        num: 4,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Công ty Sidelake có dòng tiền hoạt động là 1.540.000 USD; khấu hao tài sản cố định là 76.000 USD và chi phí lãi vay là 42.800 USD. Công ty đã chi trả nợ vay dài hạn ròng trong năm qua là 34.400 USD. Công ty đã mua sắm tài sản cố định là 790.000 USD và gia tăng trong vốn luân chuyển ròng là 280.000 USD. Dòng tiền dành cho cổ đông trong năm qua của công ty là:",
        options: {
          A: "316.800 USD",
          B: "392.800 USD",
          C: "470.000 USD",
          D: "77.200 USD"
        },
        answer: "B",
        explanation: String.raw`Dòng tiền hoạt động ($\text{OCF} = 1.540.000\text{ USD}$) và Chi tiêu vốn ròng ($\text{NCS} = 790.000\text{ USD}$, tức số tiền đã mua sắm TSCĐ) đã cho trực tiếp nên khấu hao 76.000 USD là dữ kiện nhiễu. Ta có $\text{CF(A)} = 1.540.000 - 790.000 - 280.000 = 470.000\text{ USD}$. Chi trả nợ dài hạn ròng 34.400 USD nghĩa là $\Delta\text{LTD} = -34.400 \implies \text{CF(B)} = 42.800 - (-34.400) = 77.200\text{ USD}$. Vậy $\text{CF(S)} = \text{CF(A)} - \text{CF(B)} = 470.000 - 77.200 = 392.800\text{ USD}$. (Bẫy A: 316.800 USD do trừ nhầm thêm khấu hao 76.000 USD).`,
        sourceCorrection: null
      },
      {
        id: "de2-q5",
        num: 5,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "(Câu 6 đề gốc) Người nào sau đây có quyền lợi được chi trả đối với thu nhập (doanh thu) của một công ty?",
        options: {
          A: "Các cổ đông thường, trái chủ và nhân viên công ty",
          B: "Các cổ đông thường, trái chủ, nhân viên và ban giám đốc công ty",
          C: "Các cổ đông thường và trái chủ",
          D: "Các cổ đông thường, trái chủ, nhân viên, ban giám đốc công ty và Chính phủ"
        },
        answer: "D",
        explanation: "Theo quan điểm Ross Chương 1, dòng tiền/thu nhập tạo ra từ tài sản doanh nghiệp phân phối cho nhiều bên liên quan có quyền đòi hỏi: nhân viên & ban giám đốc (tiền lương, thưởng), Chính phủ (thuế), trái chủ (lãi và gốc vay), và cổ đông thường (phần giá trị thặng dư còn lại).",
        sourceCorrection: null
      },
      {
        id: "de2-q6",
        num: 6,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "(Câu 7 đề gốc) Một công ty có tỷ lệ nợ trên VCSH là 0,75. Chi phí sử dụng nợ trước thuế của công ty là 8,5% và chi phí sử dụng vốn bình quân của công ty là 15%. Chi phí sử dụng VCSH của công ty là ___ nếu bỏ qua thuế thu nhập doanh nghiệp.",
        options: {
          A: "12,21%",
          B: "19,88%",
          C: "16,67%",
          D: "11,25%"
        },
        answer: "B",
        explanation: String.raw`Khi không có thuế, $\text{WACC} = R_0 = 15\%$. Theo Định đề MM II (không thuế): $R_E = R_0 + \frac{D}{E}(R_0 - R_D) = 15\% + 0,75(15\% - 8,5\%) = 15\% + 4,875\% = 19,875\% \approx 19,88\%$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q7",
        num: 7,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Tính toán",
        question: "(Câu 8 đề gốc) Một công ty có chu kỳ tiền mặt là 43 ngày. Giả sử công ty điều chỉnh hoạt động kinh doanh của mình, theo đó, kỳ thu bình quân tăng lên 2 ngày, số ngày tồn kho bình quân giảm 1 ngày và số ngày phải trả bình quân tăng lên 3 ngày. Chu kỳ tiền mặt của công ty sẽ là bao nhiêu sau những thay đổi trên?",
        options: {
          A: "39 ngày",
          B: "41 ngày",
          C: "38 ngày",
          D: "43 ngày"
        },
        answer: "B",
        explanation: String.raw`$\Delta\text{CC} = \Delta\text{Kỳ tồn kho} + \Delta\text{Kỳ thu tiền} - \Delta\text{Kỳ trả tiền} = (-1) + (+2) - (+3) = -2\text{ ngày}$. Chu kỳ tiền mặt mới $= 43 - 2 = 41\text{ ngày}$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q8",
        num: 8,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Tính toán",
        question: "(Câu 9 đề gốc) Tập đoàn Rodney Rogers có kế hoạch thành lập một công ty mới hoạt động trong lĩnh vực kinh doanh các sản phẩm từ sữa. Tập đoàn này dự kiến năm thứ nhất sẽ đạt được doanh thu ở mức 5.000 triệu USD, thu nhập hoạt động dự kiến đạt được ở mức doanh số này là 1.200 triệu USD. Dự kiến tổng chi phí hoạt động biến đổi sẽ chiếm 60% doanh số, hỏi tổng chi phí hoạt động cố định dự kiến là bao nhiêu?",
        options: {
          A: "700 triệu USD",
          B: "1.000 triệu USD",
          C: "900 triệu USD",
          D: "800 triệu USD"
        },
        answer: "D",
        explanation: String.raw`Biến phí hoạt động $= 60\% \times 5.000 = 3.000\text{ triệu USD}$. Vì $\text{EBIT} = \text{Doanh thu} - VC - FC$, suy ra $FC = 5.000 - 3.000 - 1.200 = 800\text{ triệu USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q9",
        num: 9,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "(Câu 10 đề gốc) Nếu một công ty chấp nhận dự án A thì việc chấp nhận dự án B là không thể vì cả hai dự án đều được yêu cầu phải sử dụng đồng thời cùng một hệ thống nhà xưởng máy móc. Các dự án A và B được gọi là _______:",
        options: {
          A: "Các dự án loại trừ lẫn nhau",
          B: "Các dự án mở rộng",
          C: "Các dự án phụ thuộc lẫn nhau",
          D: "Các dự án độc lập lẫn nhau"
        },
        answer: "A",
        explanation: "Do hai dự án không thể cùng được chấp nhận do dùng chung một hệ thống nhà xưởng máy móc, đây là các dự án loại trừ lẫn nhau (mutually exclusive projects).",
        sourceCorrection: null
      },
      {
        id: "de2-q10",
        num: 10,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "(Câu 11 đề gốc) Dòng tiền của công ty phải bằng ______________:",
        options: {
          A: "Dòng tiền dành cho các cổ đông cộng với dòng tiền dành cho chủ nợ",
          B: "Dòng tiền dành cho các cổ đông trừ đi dòng tiền dành cho chủ nợ",
          C: "Dòng tiền dành cho Chính phủ cộng với dòng tiền dành cho các cổ đông",
          D: "Dòng tiền dành cho chủ nợ trừ đi dòng tiền dành cho các cổ đông"
        },
        answer: "A",
        explanation: String.raw`Đồng nhất thức dòng tiền chuẩn: $\text{CF(A)} = \text{CF(S)} + \text{CF(B)}$ (Dòng tiền cho cổ đông cộng với dòng tiền cho chủ nợ).`,
        sourceCorrection: null
      },
      {
        id: "de2-q11",
        num: 11,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "(Câu 12 đề gốc) ____________ là tỷ lệ tăng trưởng tối đa mà DN có thể đạt được khi không sử dụng bất kỳ nguồn tài trợ nào từ bên ngoài (EFN = 0).",
        options: {
          A: "Tỷ lệ tăng trưởng nội tại",
          B: "Tỷ lệ tăng trưởng doanh thu",
          C: "Tỷ lệ tăng trưởng ổn định",
          D: "Tỷ lệ tăng trưởng lợi tức cổ phần"
        },
        answer: "A",
        explanation: "Tỷ lệ tăng trưởng nội tại (Internal Growth Rate — IGR) là mức tăng trưởng tối đa chỉ dựa vào lợi nhuận giữ lại mà không cần vay thêm nợ hay phát hành vốn cổ phần từ bên ngoài.",
        sourceCorrection: null
      },
      {
        id: "de2-q12",
        num: 12,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "(Câu 13 đề gốc) Khung thời gian cần thiết để một khoản đầu tư tạo ra dòng tiền đủ để thu hồi toàn bộ vốn đầu tư ban đầu được gọi là _______:",
        options: {
          A: "Giá trị hiện tại thuần của dự án",
          B: "Tỷ suất sinh lợi nội bộ của dự án",
          C: "Chỉ số sinh lời của dự án",
          D: "Thời gian thu hồi vốn của dự án"
        },
        answer: "D",
        explanation: "Thời gian thu hồi vốn / hoàn vốn (Payback Period) đo lường số năm cần thiết để dòng tiền tích lũy bù đắp đủ chi phí đầu tư ban đầu.",
        sourceCorrection: null
      },
      {
        id: "de2-q13",
        num: 13,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "(Câu 14 đề gốc) Bạn vừa được tuyển vào làm việc tại một ngân hàng địa phương. Ông giám đốc đề xuất cho bạn 2 thỏa thuận về tiền lương khác nhau. Bạn có thể nhận được 60.000 USD cuối mỗi năm trong 4 năm sắp đến hoặc 40.000 USD cuối mỗi năm trong 4 năm sắp đến cùng với tiền thưởng 50.000 USD ngày hôm nay. Nếu lãi suất thị trường là 15%/năm, bạn sẽ chọn _____ vì giá trị hiện tại của thỏa thuận tốt nhất này là ________",
        options: {
          A: "thỏa thuận 2; 198.000 USD",
          B: "thỏa thuận 2; 164.199,13 USD",
          C: "thỏa thuận 1; 170.000 USD",
          D: "thỏa thuận 1; 171.298,7 USD"
        },
        answer: "D",
        explanation: String.raw`Hệ số hiện giá dòng tiền đều 4 năm tại $15\%$ là $\frac{1 - 1,15^{-4}}{0,15} = 2,854978$. Thỏa thuận 1: $\text{PV}_1 = 60.000 \times 2,854978 = 171.298,70\text{ USD}$. Thỏa thuận 2: $\text{PV}_2 = 50.000 + 40.000 \times 2,854978 = 164.199,13\text{ USD}$ (đã hiệu chỉnh lỗi đánh máy 164.99,13 trong PDF gốc). Chọn Thỏa thuận 1 vì hiện giá cao hơn.`,
        sourceCorrection: null
      },
      {
        id: "de2-q14",
        num: 14,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "(Câu 15 đề gốc) Đặc điểm nào dưới đây là lợi thế của loại hình công ty cổ phần? I. Chịu trách nhiệm hữu hạn đối với khoản vay nợ của công ty. II. Cổ đông bị đánh thuế 2 lần. III. Có khả năng phát hành chứng khoán ra thị trường để huy động vốn. IV. Đời sống của công ty là vĩnh viễn.",
        options: {
          A: "III và IV",
          B: "I, III và IV",
          C: "I, II và III",
          D: "I và II"
        },
        answer: "B",
        explanation: "Trách nhiệm hữu hạn (I), dễ dàng huy động vốn qua thị trường chứng khoán (III) và đời sống vĩnh viễn (IV) là ba ưu thế nổi bật của công ty cổ phần; đánh thuế hai lần (II) là nhược điểm.",
        sourceCorrection: null
      },
      {
        id: "de2-q15",
        num: 15,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "(Câu 16 đề gốc) Một dự án đầu tư có dòng tiền thuần phát sinh tăng thêm mỗi năm như sau: Năm 0: -24.000 USD | Năm 1: 8.000 USD | Năm 2: 12.000 USD | Năm 3: 9.000 USD. Với chi phí sử dụng vốn là 9,5%/năm, dự án này nên ______ vì ___________",
        options: {
          A: "được chấp nhận; IRR > 0",
          B: "không được chấp nhận; IRR nhỏ hơn chi phí sử dụng vốn 3,97%",
          C: "được chấp nhận; IRR = 9,897% lớn hơn chi phí sử dụng vốn 3,97%",
          D: "được chấp nhận; IRR = 9,897% lớn hơn chi phí sử dụng vốn 0,397%"
        },
        answer: "D",
        explanation: String.raw`Giải phương trình NPV = 0 cho dòng tiền $[-24.000, 8.000, 12.000, 9.000]$ thu được $\text{IRR} = 9,8886\%$, lớn hơn chi phí sử dụng vốn $9,50\%$ khoảng $0,3886\%$ (đề gốc làm tròn thành $9,897\%$ và chênh lệch $0,397\%$). Vì $\text{IRR} > 9,5\%$ nên chấp nhận dự án (Đáp án D; chú ý bẫy A nói $\text{IRR} > 0$ không đủ để chấp nhận vì phải so sánh $\text{IRR}$ với $r$).`,
        sourceCorrection: null
      },
      {
        id: "de2-q16",
        num: 16,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Lý thuyết",
        question: "(Câu 17 đề gốc) Bạn đang xem xét các điều khoản bán hàng để mua sắm. Có 4 nhà cung cấp chào hàng sản phẩm bạn cần mua với mức giá như nhau. Bạn sẽ chọn nhà cung cấp nào sau đây nếu bạn dự định thanh toán sớm nhận chiết khấu thương mại? Nhà cung cấp A: 1/10, net 20 | Nhà cung cấp B: 2/15, net 30 | Nhà cung cấp C: 2/5, net 30 | Nhà cung cấp D: 1/15, net 45.",
        options: {
          A: "Nhà cung cấp C",
          B: "Nhà cung cấp B",
          C: "Nhà cung cấp A",
          D: "Nhà cung cấp D"
        },
        answer: "B",
        explanation: "Vì dự định thanh toán sớm để hưởng chiết khấu, người mua ưu tiên tỷ lệ chiết khấu cao nhất (2% ở B và C tốt hơn 1% ở A và D) và thời gian được hưởng chiết khấu dài hơn để giữ tiền lâu hơn (15 ngày ở B tốt hơn 5 ngày ở C). Hơn nữa, chi phí cơ hội EAR của việc bỏ qua chiết khấu ở B lên tới 63,51%/năm, cao nhất trong 4 nhà cung cấp. Do đó chọn Nhà cung cấp B.",
        sourceCorrection: null
      },
      {
        id: "de2-q17",
        num: 17,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "(Câu 18 đề gốc) Công ty Thompson & Thompson kỳ vọng có EBIT không đổi là 45.000 USD, chi phí sử dụng vốn bình quân trong trường hợp không sử dụng nợ vay là 12% và thuế suất thuế thu nhập doanh nghiệp là 40%. Công ty đang vay nợ 95.000 USD với lãi suất là 10% và dự kiến sẽ duy trì mức nợ này không đổi trong tương lai. Tính giá trị công ty theo định đề I của M&M trong trường hợp có thuế?",
        options: {
          A: "181.860 USD",
          B: "263.000 USD",
          C: "195.321 USD",
          D: "256.500 USD"
        },
        answer: "B",
        explanation: String.raw`Giá trị công ty không nợ: $V_U = \frac{\text{EBIT}(1 - T_C)}{R_0} = \frac{45.000(1 - 0,40)}{0,12} = \frac{27.000}{0,12} = 225.000\text{ USD}$. Hiện giá lá chắn thuế: $T_C D = 0,40 \times 95.000 = 38.000\text{ USD}$. Vậy $V_L = 225.000 + 38.000 = 263.000\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q18",
        num: 18,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "(Câu 19 đề gốc) Định đề I của MM trong điều kiện thị trường cạnh tranh hoàn hảo, đặc biệt là không có thuế cho rằng ___________:",
        options: {
          A: "giá trị DN không sử dụng nợ vay bằng giá trị DN có sử dụng nợ vay",
          B: "đòn bẩy tài chính độc lập với giá trị DN",
          C: "sự thay đổi trong cấu trúc vốn không ảnh hưởng đến giá trị DN",
          D: "Tất cả nhận định trên đều đúng"
        },
        answer: "D",
        explanation: "Trong điều kiện thị trường hoàn hảo và không có thuế, Định đề MM I khẳng định cấu trúc vốn là không liên quan: $V_L = V_U$, giá trị doanh nghiệp chỉ phụ thuộc vào dòng tiền từ tài sản chứ không phụ thuộc vào tỷ lệ nợ vay.",
        sourceCorrection: null
      },
      {
        id: "de2-q19",
        num: 19,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "(Câu 20 đề gốc) Mart's Boutique có doanh thu 670.000 USD; tổng chi phí hoạt động (chưa tính khấu hao) là 460.000 USD; lãi vay là 50.000 USD và khấu hao TSCĐ là 55.000 USD. Thuế suất thuế thu nhập DN là 34%. Lãi ròng của Mart's Boutique là ______.",
        options: {
          A: "138.600 USD",
          B: "69.300 USD",
          C: "35.700 USD",
          D: "105.000 USD"
        },
        answer: "B",
        explanation: String.raw`$\text{EBIT} = 670.000 - 460.000 - 55.000 = 155.000\text{ USD}$; $\text{EBT} = 155.000 - 50.000 = 105.000\text{ USD}$; Lãi ròng $= 105.000 \times (1 - 0,34) = 69.300\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q20",
        num: 20,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Tính toán",
        question: "(Câu 21 đề gốc) Một công ty bán 3.500 sản phẩm mỗi năm. Chi phí tồn trữ là 3,45 USD trên mỗi sản phẩm và chi phí cố định cho mỗi đơn đặt hàng là 86,94 USD. Sản lượng đặt hàng tối ưu là bao nhiêu? (Biết $\\text{EOQ} = \\sqrt{2DS/H}$)",
        options: {
          A: "623 sản phẩm",
          B: "830 sản phẩm",
          C: "215 sản phẩm",
          D: "420 sản phẩm"
        },
        answer: "D",
        explanation: String.raw`$\text{EOQ} = \sqrt{\frac{2 \times 3.500 \times 86,94}{3,45}} = \sqrt{\frac{608.580}{3,45}} = \sqrt{176.400} = 420\text{ sản phẩm}$. (Đã sửa lỗi OCR trong PDF gốc ghi nhầm đơn vị tiền tệ trước 3.500 sản phẩm).`,
        sourceCorrection: null
      },
      {
        id: "de2-q21",
        num: 21,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "(Câu 22 đề gốc) Nếu các yếu tố khác không đổi, khi _________ thì lượng tiền mặt nắm giữ của công ty sẽ giảm.",
        options: {
          A: "phát hành thêm cổ phần mới",
          B: "gia tăng dự trữ hàng tồn kho",
          C: "vay thêm nợ vay dài hạn",
          D: "cắt giảm hàng tồn kho"
        },
        answer: "B",
        explanation: "Gia tăng hàng tồn kho là Sử dụng tiền (Use of Cash) — doanh nghiệp phải chi tiền mặt ra để mua thêm tồn kho nên lượng tiền mặt giảm. Các phương án A, C, D đều là Nguồn tiền (Sources of Cash) làm tăng tiền mặt.",
        sourceCorrection: null
      },
      {
        id: "de2-q22",
        num: 22,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "(Câu 23 đề gốc) Disneyland có biên lợi nhuận là 3%, tỷ lệ chi trả cổ tức là 35%, số vòng quay tổng tài sản là 1,25 và bội số vốn cổ phần là 1,30. Tốc độ tăng trưởng ổn định của công ty là ________",
        options: {
          A: "3,27%",
          B: "4,67%",
          C: "3,67%",
          D: "4,27%"
        },
        answer: "A",
        explanation: String.raw`$\text{ROE} = 0,03 \times 1,25 \times 1,30 = 4,875\%$ và $b = 1 - 0,35 = 0,65 \implies \text{SGR} = \frac{0,04875 \times 0,65}{1 - 0,04875 \times 0,65} = 3,2724\% \approx 3,27\%$.`,
        sourceCorrection: null
      },
      {
        id: "de2-q23",
        num: 23,
        chapterId: "ross-ch19",
        chapterLabel: "Ross — Chương 19",
        type: "Lý thuyết",
        question: "(Câu 24 đề gốc) Nếu bỏ qua thuế và chi phí giao dịch, việc mua lại cổ phiếu sẽ làm: I. giảm tổng tài sản của công ty. II. tăng thu nhập trên mỗi cổ phần (EPS). III. giảm tỷ lệ P/E. IV. giảm tổng VCSH của công ty.",
        options: {
          A: "I, II và IV đúng",
          B: "I và II đúng",
          C: "II và III đúng",
          D: "III và IV đúng"
        },
        answer: "A",
        explanation: "Khi chi tiền mặt mua lại cổ phiếu, tiền mặt (tổng tài sản) giảm (I đúng), vốn chủ sở hữu giảm bằng đúng giá trị mua lại (IV đúng), và cùng mức lợi nhuận ròng chia cho ít cổ phiếu hơn nên EPS tăng (II đúng). Đáp án chuẩn UEH chọn A (I, II và IV đúng). Lưu ý học thuật: trên thực tế nếu giá cổ phiếu P giữ nguyên trong khi EPS tăng thì tỷ số P/E = P/EPS cũng giảm theo (III), nhưng theo bộ đáp án gốc UEH câu này chọn A.",
        sourceCorrection: null
      },
      {
        id: "de2-q24",
        num: 24,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "(Câu 25 đề gốc) Độ nghiêng đòn bẩy kinh doanh (DOL) nói lên ý nghĩa _____:",
        options: {
          A: "Phần trăm thay đổi trong EPS do 1% thay đổi trong EBIT",
          B: "Phần trăm thay đổi trong EPS do 1% thay đổi trong doanh thu",
          C: "Phần trăm thay đổi trong EBIT do 1% thay đổi trong EPS",
          D: "Phần trăm thay đổi trong EBIT do 1% thay đổi trong doanh thu"
        },
        answer: "D",
        explanation: String.raw`$\text{DOL} = \frac{\%\Delta\text{EBIT}}{\%\Delta\text{Doanh thu}}$, phản ánh độ nhạy phần trăm của lợi nhuận hoạt động (EBIT) khi doanh thu thay đổi 1%.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-lms-quiz",
    title: "Đề LMS UEH — Trắc nghiệm Chương 1–5",
    subtitle: "38 câu trắc nghiệm LMS UEH (Chương 1–5, quy đổi chuẩn 4 lựa chọn & giải thích chi tiết)",
    category: "real",
    badge: "Đề thật UEH",
    durationMinutes: 65,
    sourceNote: "Nguồn: TCDN_Goodluck.pdf (UEH LMS Quiz 1–2)",
    questions: [
      {
        id: "lms-q1",
        num: 1,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn vừa mua một nhà kho mới trị giá 4,5 triệu USD. Trong đó, 80% được tài trợ bằng khoản vay cầm cố kỳ hạn 30 năm. Mỗi tháng bạn trả cho khoản vay này là 27.500 USD. Hỏi lãi suất công bố theo năm (APR) của ngân hàng và lãi suất hiệu dụng năm (EAR) mà bạn thực tế phải trả lần lượt là bao nhiêu?",
        options: {
          A: "8,43% và 8,63%",
          B: "8,76% và 8,96%",
          C: "8,43% và 8,76%",
          D: "8,63% và 8,96%"
        },
        answer: "C",
        explanation: String.raw`Số tiền vay gốc là $80\% \times 4.500.000 = 3.600.000\text{ USD}$ trong $n = 30 \times 12 = 360$ tháng. Giải phương trình $3.600.000 = 27.500 \times \frac{1 - (1 + r_{\text{tháng}})^{-360}}{r_{\text{tháng}}}$ thu được $r_{\text{tháng}} = 0,7024\%$. Suy ra $\text{APR} = 0,7024\% \times 12 = 8,43\%$ và $\text{EAR} = (1 + 0,007024)^{12} - 1 = 8,76\%$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q2",
        num: 2,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Dickinson Brothers, Inc. đang xem xét đầu tư một máy sản xuất bàn phím giá 9.500 USD, đời sống kinh tế 5 năm, khấu hao đường thẳng hết toàn bộ và giá trị thu hồi bằng 0. Máy sản xuất 2.500 bàn phím/năm; giá bán năm 1 là 12 USD và tăng 3%/năm; chi phí biến đổi năm 1 là 8 USD và tăng 5%/năm; định phí tiền mặt 1.500 USD/năm; đòi hỏi đầu tư ngay 1.000 USD vào NWC (thu hồi ở năm 5). Dự án sử dụng mảnh đất đang được chào mua với giá sau thuế 2.000 USD (có thể bán lại cuối năm 5 với giá sau thuế 3.500 USD). Thuế suất 20%, lãi suất chiết khấu 12%. Phát biểu nào sau đây ĐÚNG về các dòng tiền và NPV của dự án?",
        options: {
          A: "Dòng tiền năm 0 là -10.500 USD, năm 2 là 7.100 USD và NPV là 13.323 USD.",
          B: "Dòng tiền năm 0 là -12.500 USD, năm 1 là 7.180 USD, năm 3 là 7.002 USD, năm 5 là 11.244 USD và NPV của dự án là 15.309 USD.",
          C: "Dòng tiền năm 0 là -12.500 USD, năm 2 là 8.100 USD, năm 5 là 7.744 USD và NPV là 15.309 USD.",
          D: "Dòng tiền năm 0 là -9.500 USD, năm 4 là 6.883 USD, năm 5 là 10.244 USD và NPV là 13.323 USD."
        },
        answer: "B",
        explanation: String.raw`Khấu hao $= 9.500 / 5 = 1.900\text{ USD/năm}$. Năm 0 (gồm chi phí cơ hội mảnh đất 2.000 USD và NWC 1.000 USD): $\text{CF}_0 = -9.500 - 1.000 - 2.000 = -12.500\text{ USD}$. Các năm $t = 1\dots 5$ có $\text{OCF}_t = [2.500(12\cdot 1,03^{t-1} - 8\cdot 1,05^{t-1}) - 1.500 - 1.900](0,80) + 1.900$, cho kết quả: $\text{CF}_1 = 7.180,00\text{ USD}$; $\text{CF}_2 = 7.100,00\text{ USD}$; $\text{CF}_3 = 7.001,60\text{ USD}$; $\text{CF}_4 = 6.883,45\text{ USD}$; $\text{OCF}_5 = 6.744,11\text{ USD}$. Cộng thu hồi NWC 1.000 USD và bán đất 3.500 USD ở năm 5: $\text{CF}_5 = 6.744,11 + 1.000 + 3.500 = 11.244,11\text{ USD}$. Chiết khấu tại $r = 12\%$ thu được $\text{NPV} = 15.309,16 \approx 15.309\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q3",
        num: 3,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Lý thuyết",
        question: "Nhận định: \"Giá trị tương lai của một dòng tiền đều vô hạn có thể được xác định tương tự như những dòng tiền có thời gian hữu hạn\" là Đúng hay Sai, và vì sao?",
        options: {
          A: "Đúng, vì có thể dùng công thức FV = (C/r) × (1 + r)^n với n hữu hạn.",
          B: "Sai, vì dòng tiền vô hạn kéo dài mãi mãi nên tổng giá trị tương lai tiến ra vô cùng (không xác định được FV hữu hạn); ta chỉ xác định được Hiện giá (PV = C/r).",
          C: "Đúng, nhưng chỉ áp dụng được khi lãi suất chiết khấu r nhỏ hơn tốc độ tăng trưởng g.",
          D: "Sai, vì dòng tiền đều vô hạn cũng không thể tính được cả Hiện giá (PV)."
        },
        answer: "B",
        explanation: String.raw`Dòng tiền đều vô hạn (perpetuity) không bao giờ kết thúc nên giá trị tương lai tại $t \to \infty$ là vô cùng, không thể tính được một giá trị FV hữu hạn như dòng tiền có kỳ hạn; chỉ có Hiện giá hội tụ về $\text{PV}_0 = \frac{C}{r}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q4",
        num: 4,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn muốn mua một chiếc máy tính mới với giá 1.500 USD. Theo hợp đồng mua trả góp, bạn sẽ phải thanh toán đều mỗi tháng một khoản tiền bằng nhau trong vòng 1 năm với lãi suất công bố là 10,5%. Hỏi mỗi tháng bạn sẽ phải thanh toán bao nhiêu? Biết khoản thanh toán đầu tiên phải được thực hiện ngay khi mua máy tính.",
        options: {
          A: "115,81 USD",
          B: "145,25 USD",
          C: "132,22 USD",
          D: "131,08 USD"
        },
        answer: "D",
        explanation: String.raw`Lãi suất tháng $r_{\text{tháng}} = \frac{10,5\%}{12} = 0,875\%$. Vì trả góp ngay tại thời điểm mua ($t = 0\dots 11$), đây là dòng tiền đều đầu kỳ (Annuity due) 12 kỳ: $1.500 = \text{PMT}\left[\frac{1 - (1,00875)^{-12}}{0,00875}\right](1,00875) = \text{PMT}(11,34347)(1,00875) = \text{PMT}(11,44273) \implies \text{PMT} = 131,08\text{ USD}$. (Bẫy C: 132,22 USD là trả cuối kỳ, quên nhân $1,00875$).`,
        sourceCorrection: null
      },
      {
        id: "lms-q5",
        num: 5,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Phát biểu nào sau đây liên quan đến Giá trị hiện tại thuần (NPV) là chính xác?",
        options: {
          A: "Một khoản đầu tư chỉ được chấp nhận nếu NPV chính xác bằng 0.",
          B: "Một khoản đầu tư nên được chấp nhận nếu NPV dương và bị từ chối nếu NPV âm.",
          C: "Một khoản đầu tư có tổng dòng tiền vào lớn hơn dòng tiền ra (chưa chiết khấu), không cần biết thời điểm phát sinh, luôn có NPV dương và phải luôn được chấp nhận.",
          D: "Một khoản đầu tư chỉ nên được chấp nhận nếu NPV bằng với dòng tiền ban đầu."
        },
        answer: "B",
        explanation: "Quy tắc ra quyết định chuẩn của NPV: chấp nhận dự án khi NPV > 0 (làm tăng giá trị thị trường của cổ phần) và từ chối khi NPV < 0. Phương án C bỏ qua giá trị thời gian của tiền.",
        sourceCorrection: null
      },
      {
        id: "lms-q6",
        num: 6,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Khoản mục nào sau đây KHÔNG đưa vào dòng tiền khi xây dựng dòng tiền dự án đầu tư?",
        options: {
          A: "Thay đổi vốn luân chuyển ròng tăng thêm",
          B: "Chi phí chìm (sunk costs)",
          C: "Chi phí khấu hao tăng thêm (để tính lá chắn thuế)",
          D: "Giá trị thanh lý tài sản sau thuế khi kết thúc dự án"
        },
        answer: "B",
        explanation: "Chi phí chìm (sunk costs) là chi phí đã phát sinh trong quá khứ và không thay đổi dù dự án được chấp nhận hay bị từ chối, nên tuyệt đối loại khỏi dòng tiền dự án (ngược với chi phí cơ hội, thay đổi NWC, lá chắn thuế khấu hao và giá trị thanh lý sau thuế).",
        sourceCorrection: null
      },
      {
        id: "lms-q7",
        num: 7,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Xét một dự án có đầu tư ban đầu âm và các dòng tiền thu về trong tương lai dương. Khi lãi suất chiết khấu tăng lên, tỷ suất sinh lợi nội bộ (IRR) sẽ ___________ và NPV sẽ __________.",
        options: {
          A: "giảm, không đổi",
          B: "tăng, không đổi",
          C: "không đổi, tăng",
          D: "không đổi, giảm"
        },
        answer: "D",
        explanation: "IRR chỉ phụ thuộc vào bản thân chuỗi dòng tiền dự án nên không đổi khi lãi suất chiết khấu r thay đổi. Ngược lại, khi r tăng thì hiện giá các dòng tiền tương lai dương giảm xuống, khiến NPV giảm.",
        sourceCorrection: null
      },
      {
        id: "lms-q8",
        num: 8,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn bất ngờ nhận được quyền thừa kế trị giá 1 triệu USD nếu nhận ngay lập tức, hoặc sẽ nhận sau 3 năm nữa với giá trị 1,25 triệu USD. Phát biểu nào sau đây ĐÚNG?",
        options: {
          A: "Nếu lãi suất tiền gửi hiện ở mức 10%/năm thì bạn sẽ chọn phương án 3 năm sau mới nhận tiền.",
          B: "Nếu lãi suất giảm xuống còn 5%/năm thì bạn sẽ chọn phương án nhận tiền ngay.",
          C: "Nếu lãi suất ở mức 10%/năm thì bạn chọn nhận tiền ngay; còn nếu lãi suất là 5%/năm thì bạn chọn đợi 3 năm sau mới nhận tiền.",
          D: "Ở cả hai mức lãi suất 5% và 10%/năm, bạn đều nên chọn phương án nhận tiền ngay lập tức."
        },
        answer: "C",
        explanation: String.raw`Lãi suất hòa vốn là $(1,25)^{1/3} - 1 = 7,72\%$. Tại $r = 10\%$, hiện giá của 1,25 triệu USD sau 3 năm chỉ là $\frac{1,25}{1,10^3} = 0,9391\text{ triệu USD} < 1\text{ triệu USD} \implies$ chọn nhận ngay. Tại $r = 5\%$, hiện giá là $\frac{1,25}{1,05^3} = 1,0798\text{ triệu USD} > 1\text{ triệu USD} \implies$ chọn đợi 3 năm.`,
        sourceCorrection: "Đề LMS PDF gốc hỏi 'chọn phát biểu không đúng' nhưng cả phương án a và b đều sai về tài chính; đã chuẩn hóa câu hỏi sang chọn phát biểu ĐÚNG."
      },
      {
        id: "lms-q9",
        num: 9,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Bạn đang cân nhắc giữa hai khoản đầu tư có cùng chi phí ban đầu 80.000 USD: Khoản đầu tư X trả cho bạn 125.000 USD sau 6 năm; Khoản đầu tư Y trả cho bạn 185.000 USD sau 12 năm. Dựa vào tỷ suất sinh lợi hàng năm của khoản đầu tư, bạn sẽ chọn phương án nào?",
        options: {
          A: "Chọn X vì tỷ suất sinh lợi của X là 7,72%/năm, cao hơn Y là 7,24%/năm.",
          B: "Chọn Y vì tỷ suất sinh lợi của Y là 7,72%/năm, cao hơn X là 7,24%/năm.",
          C: "Chọn Y vì tổng số tiền nhận được (185.000 USD) lớn hơn X (125.000 USD).",
          D: "Chọn X vì tỷ suất sinh lợi của X là 9,38%/năm, cao hơn Y là 6,94%/năm."
        },
        answer: "A",
        explanation: String.raw`Với X: $80.000(1 + r_X)^6 = 125.000 \implies r_X = (1,5625)^{1/6} - 1 = 7,72\%/\text{năm}$. Với Y: $80.000(1 + r_Y)^{12} = 185.000 \implies r_Y = (2,3125)^{1/12} - 1 = 7,24\%/\text{năm}$. Vì $r_X > r_Y$, chọn khoản đầu tư X.`,
        sourceCorrection: null
      },
      {
        id: "lms-q10",
        num: 10,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Cho dự án đầu tư có dòng tiền phát sinh: Năm 0: -2.500 USD | Năm 1: 1.250 USD | Năm 2: 1.200 USD | Năm 3: 900 USD | Năm 4: 300 USD. Nếu r = 10%, hãy chọn phát biểu KHÔNG đúng trong các phát biểu sau:",
        options: {
          A: "Chỉ số sinh lợi (PI) của dự án này lớn hơn 1.",
          B: "Tỷ suất sinh lợi nội bộ (IRR) của dự án này lớn hơn tỷ suất sinh lợi mong đợi (r).",
          C: "Thời gian thu hồi vốn (PP) và thời gian thu hồi vốn có chiết khấu (DPP) của dự án đều lớn hơn 2,5 năm.",
          D: "Đây là dự án đầu tư hiệu quả vì NPV của dự án dương."
        },
        answer: "C",
        explanation: String.raw`Tại $r = 10\%$: $\text{PV}_1 = 1.136,36$; $\text{PV}_2 = 991,74$; $\text{PV}_3 = 676,18$; $\text{PV}_4 = 204,90\text{ USD}$. Tổng $\text{PV(Thu)} = 3.009,19\text{ USD} \implies \text{NPV} = +509,19\text{ USD} > 0$, $\text{PI} = 1,204 > 1$, $\text{IRR} = 21,02\% > 10\%$. Thời gian hoàn vốn thường: $\text{PP} = 2 + \frac{2.500 - 2.450}{900} = 2,06\text{ năm} < 2,5\text{ năm}$ (trong khi $\text{DPP} = 2 + \frac{2.500 - 2.128,10}{676,18} = 2,55\text{ năm}$). Vậy câu C sai vì PP chỉ bằng 2,06 năm.`,
        sourceCorrection: null
      },
      {
        id: "lms-q11",
        num: 11,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Xét các phát biểu về NPV và IRR sau đây: (1) Với các dự án loại trừ nhau, nếu NPV và IRR mâu thuẫn thì luôn dựa vào IRR. (2) NPV của dòng tiền bình thường sẽ dương nếu IRR nhỏ hơn chi phí vốn. (3) IRR là lãi suất chiết khấu làm cho tổng hiện giá dòng tiền vào bằng tổng hiện giá dòng tiền ra. (4) Khi thẩm định dự án loại trừ nhau, nếu NPV và IRR mâu thuẫn thì luôn ưu tiên chọn theo NPV. Tổ hợp phát biểu nào chính xác?",
        options: {
          A: "Chỉ (1) và (2) đúng",
          B: "Chỉ (3) và (4) đúng",
          C: "Chỉ (1) và (4) đúng",
          D: "Chỉ (2) và (3) đúng"
        },
        answer: "B",
        explanation: "Phát biểu (3) đúng theo định nghĩa IRR (khi tổng PV dòng tiền vào bằng tổng PV dòng tiền ra thì NPV = 0); phát biểu (4) đúng vì với các dự án loại trừ lẫn nhau, NPV luôn là tiêu chuẩn tối ưu. Phát biểu (1) sai (phải theo NPV) và (2) sai (NPV dương khi IRR > r đối với dự án đầu tư bình thường).",
        sourceCorrection: null
      },
      {
        id: "lms-q12",
        num: 12,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Giả sử một dòng tiền đều có 20 kỳ phát sinh khoản thanh toán 500 USD mỗi năm, kỳ thanh toán đầu tiên diễn ra sau 4 năm kể từ hôm nay (tại t = 4). Biết lãi suất hàng năm là 10,0% cho giai đoạn từ năm 1 đến năm 3 và 8,0% cho giai đoạn sau đó. Giá trị hiện tại hôm nay (t = 0) của dòng tiền này là bao nhiêu?",
        options: {
          A: "4.909,07 USD",
          B: "3.896,95 USD",
          C: "3.688,26 USD",
          D: "3.352,97 USD"
        },
        answer: "C",
        explanation: String.raw`Dòng tiền 20 kỳ bắt đầu ở $t = 4$ (từ $t = 4$ đến $t = 23$) được định giá tại $t = 3$ bằng lãi suất giai đoạn sau ($8\%$): $\text{PV}_3 = 500 \times \frac{1 - 1,08^{-20}}{0,08} = 4.909,07\text{ USD}$. Sau đó chiết khấu 3 năm về $t = 0$ bằng lãi suất giai đoạn năm 1–3 ($10\%$): $\text{PV}_0 = \frac{4.909,07}{1,10^3} = 3.688,26\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q13",
        num: 13,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Mark đang xem xét mua một dự án đầu tư. Dự kiến dòng tiền đầu tiên từ dự án sẽ là 615.000 USD, nhận được sau 2 năm nữa kể từ hôm nay (t = 2). Dòng tiền các năm sau đó sẽ tăng trưởng 1,5%/năm cho đến vô hạn. Nếu lãi suất chiết khấu là 11%/năm thì giá trị hợp lý hôm nay (t = 0) của dự án này là bao nhiêu?",
        options: {
          A: "6.473.684,21 USD",
          B: "5.832.147,94 USD",
          C: "5.254.187,33 USD",
          D: "5.590.909,09 USD"
        },
        answer: "B",
        explanation: String.raw`Dòng tiền tăng trưởng vĩnh viễn bắt đầu tại $t = 2$ nên công thức Gordon định giá tại $t = 1$: $\text{PV}_1 = \frac{615.000}{0,11 - 0,015} = \frac{615.000}{0,095} = 6.473.684,21\text{ USD}$. Chiết khấu thêm 1 năm về $t = 0$: $\text{PV}_0 = \frac{6.473.684,21}{1,11} = 5.832.147,94\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q14",
        num: 14,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Barrett Pharmaceuticals đang xem xét một dự án dược phẩm có chi phí đầu tư ngay là 3.500 triệu USD, kỳ vọng tạo ra dòng tiền cuối năm đầu tiên 250 triệu USD và tăng trưởng 1,5%/năm mãi mãi. Ở mức lãi suất chiết khấu nào thì Barrett sẽ bàng quan giữa việc chấp nhận hay từ chối dự án?",
        options: {
          A: "7,14%",
          B: "5,64%",
          C: "10,00%",
          D: "8,64%"
        },
        answer: "D",
        explanation: String.raw`Doanh nghiệp bàng quan khi $\text{NPV} = 0$, tức $\text{PV} = 3.500 = \frac{250}{r - 0,015} \implies r - 0,015 = \frac{250}{3.500} = 0,071429 \implies r = 0,015 + 0,071429 = 8,6429\% \approx 8,64\%$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q15",
        num: 15,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Tính toán",
        question: "Chi phí đầu tư ban đầu vào một cửa hàng tạp hóa mới là 30 triệu USD. Dự án tạo ra dòng tiền sau thuế 2 triệu USD/năm trong 5 năm. Vào cuối năm thứ 5 cửa hàng có thể bán được với giá 40 triệu USD, biết giá trị sổ sách còn lại là 35 triệu USD và thuế suất TNDN 20%. NPV của dự án này là bao nhiêu nếu lãi suất chiết khấu là 10%?",
        options: {
          A: "18 triệu USD",
          B: "1,8 triệu USD",
          C: "1,18 triệu USD",
          D: "19 triệu USD"
        },
        answer: "B",
        explanation: String.raw`Giá trị thanh lý sau thuế cuối năm 5: $\text{ATS} = 40 - 20\%(40 - 35) = 39\text{ triệu USD}$. Suy ra $\text{NPV} = -30 + 2 \times \frac{1 - 1,10^{-5}}{0,10} + \frac{39}{1,10^5} = -30 + 7,5816 + 24,2159 = +1,7975 \approx 1,8\text{ triệu USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q16",
        num: 16,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Alpha Bank trả lãi đơn 8,5%/năm cho tài khoản đầu tư tại ngân hàng này. Nếu Beta Bank áp dụng ghép lãi hàng năm cho tài khoản tương ứng, lãi suất mỗi năm của Beta Bank phải bằng bao nhiêu để tạo ra cùng số tiền cuối kỳ với Alpha Bank cho kỳ hạn đầu tư 15 năm?",
        options: {
          A: "5,63%",
          B: "8,50%",
          C: "6,24%",
          D: "7,18%"
        },
        answer: "A",
        explanation: String.raw`Sau 15 năm, 1 đồng gửi tại Alpha Bank (lãi đơn) thành $1 + 15 \times 0,085 = 2,275\text{ đồng}$. Để Beta Bank đạt cùng giá trị: $(1 + r)^{15} = 2,275 \implies r = (2,275)^{1/15} - 1 = 5,63\%/\text{năm}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q17",
        num: 17,
        chapterId: "ross-ch4",
        chapterLabel: "Ross — Chương 4",
        type: "Tính toán",
        question: "Giá trị hiện tại hôm nay (t = 0) của dòng tiền đều 5.000 USD mỗi năm là bao nhiêu nếu khoản tiền đầu tiên nhận được sau 4 năm nữa (t = 4) và khoản cuối cùng nhận được sau 30 năm nữa (t = 30), với lãi suất chiết khấu 8%/năm?",
        options: {
          A: "54.675,82 USD",
          B: "42.905,65 USD",
          C: "43.403,43 USD",
          D: "40.188,36 USD"
        },
        answer: "C",
        explanation: String.raw`Số kỳ thanh toán từ $t = 4$ đến $t = 30$ là $n = 30 - 4 + 1 = 27\text{ kỳ}$ (bẫy rất dễ nhầm thành 26 kỳ). Công thức định giá tại $t = 3$: $\text{PV}_3 = 5.000 \times \frac{1 - 1,08^{-27}}{0,08} = 54.675,82\text{ USD}$. Chiết khấu 3 năm về $t = 0$: $\text{PV}_0 = \frac{54.675,82}{1,08^3} = 43.403,43\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q18",
        num: 18,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Một công ty có tổng nợ 4.620 USD và tỷ lệ nợ trên vốn chủ sở hữu là 0,57. Giá trị tổng tài sản của công ty này là:",
        options: {
          A: "9.571,95 USD",
          B: "11.034,00 USD",
          C: "12.725,26 USD",
          D: "7.253,40 USD"
        },
        answer: "C",
        explanation: String.raw`Từ $\frac{D}{E} = 0,57 \implies E = \frac{4.620}{0,57} = 8.105,26\text{ USD}$. Vậy $\text{Tổng tài sản} = D + E = 4.620 + 8.105,26 = 12.725,26\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q19",
        num: 19,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Một công ty có vốn hóa thị trường là 2 triệu USD, giá trị thị trường của khoản nợ phải chịu lãi là 1 triệu USD, giá trị sổ sách của khoản nợ phải chịu lãi là 500.000 USD và tiền mặt là 100.000 USD. Thu nhập trước thuế và lãi vay (EBIT) là 1,15 triệu USD, chi phí khấu hao 450.000 USD. Giá trị doanh nghiệp (EV) và bội số EV/EBITDA lần lượt là bao nhiêu?",
        options: {
          A: "2,9 triệu USD và 2,52 lần",
          B: "3,4 triệu USD và 1,81 lần",
          C: "3,4 triệu USD và 2,52 lần",
          D: "2,9 triệu USD và 1,81 lần"
        },
        answer: "D",
        explanation: String.raw`$\text{EV} = \text{Vốn hóa TT} + \text{Giá trị TT của nợ} - \text{Tiền mặt} = 2 + 1 - 0,1 = 2,9\text{ triệu USD}$ (không dùng giá trị sổ sách nợ). $\text{EBITDA} = \text{EBIT} + \text{Khấu hao} = 1,15 + 0,45 = 1,60\text{ triệu USD}$. Do đó $\frac{\text{EV}}{\text{EBITDA}} = \frac{2,9}{1,60} = 1,8125 \approx 1,81\text{ lần}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q20",
        num: 20,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Để tránh các vấn đề liên quan đến chênh lệch quy mô khi so sánh các công ty với nhau, phương pháp tốt nhất là:",
        options: {
          A: "So sánh báo cáo tài chính theo tỷ trọng (common-size) và/hoặc so sánh các tỷ số tài chính.",
          B: "Không thể so sánh báo cáo tài chính giữa các công ty có quy mô khác nhau.",
          C: "Cả hai đáp án A và B đều đúng.",
          D: "Cả hai đáp án A và B đều sai."
        },
        answer: "A",
        explanation: "Chuẩn hóa báo cáo tài chính theo quy mô chung (common-size statements) và sử dụng các tỷ số tài chính giúp loại bỏ ảnh hưởng của quy mô tuyệt đối để so sánh trực tiếp hiệu quả giữa các doanh nghiệp.",
        sourceCorrection: null
      },
      {
        id: "lms-q21",
        num: 21,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Nhận định: \"Toàn bộ tài sản có thể chuyển đổi sang tiền mặt tại một mức giá nào đó\" là Đúng hay Sai theo khái niệm tính thanh khoản của Ross Chương 2?",
        options: {
          A: "Sai, vì tài sản cố định như máy móc chuyên dùng hoàn toàn không thể bán lấy tiền mặt.",
          B: "Đúng — mọi tài sản đều có thể chuyển thành tiền mặt ở một mức giá nào đó, nhưng tính thanh khoản cao hay thấp phụ thuộc vào tốc độ chuyển đổi và mức độ bị mất giá khi bán gấp.",
          C: "Sai, chỉ có các khoản phải thu và hàng tồn kho mới có thể chuyển đổi thành tiền mặt.",
          D: "Đúng, và do đó mọi tài sản trên bảng cân đối kế toán đều có tính thanh khoản ngang bằng nhau."
        },
        answer: "B",
        explanation: "Tính thanh khoản (Liquidity) có 2 khía cạnh: (1) thời gian chuyển đổi thành tiền mặt và (2) mức độ giữ nguyên giá trị (không bị bán tháo mất giá). Gần như mọi tài sản đều bán được nếu chấp nhận hạ giá sâu, nhưng tài sản thanh khoản cao bán được nhanh mà ít mất giá trị.",
        sourceCorrection: null
      },
      {
        id: "lms-q22",
        num: 22,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Thuế suất TNDN lũy tiến của một công ty là: 0–50.000 USD (15%), 50.001–75.000 USD (25%), 75.001–100.000 USD (34%), 100.001–335.000 USD (39%). Nếu thu nhập chịu thuế là 326.500 USD thì mức thuế suất trung bình (ATR) của doanh nghiệp là bao nhiêu?",
        options: {
          A: "35,76%",
          B: "34,64%",
          C: "31,38%",
          D: "33,87%"
        },
        answer: "D",
        explanation: String.raw`Tổng thuế phải nộp $= 50.000(0,15) + 25.000(0,25) + 25.000(0,34) + (326.500 - 100.000)(0,39) = 7.500 + 6.250 + 8.500 + 88.335 = 110.585\text{ USD}$. Vậy $\text{ATR} = \frac{110.585}{326.500} = 33,87\%$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q23",
        num: 23,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Câu nào dưới đây về các loại hình doanh nghiệp là ĐÚNG?",
        options: {
          A: "Cả doanh nghiệp tư nhân và công ty hợp danh đều chịu thuế thu nhập cá nhân.",
          B: "Công ty hợp danh là hình thức tổ chức doanh nghiệp phức tạp nhất.",
          C: "Các thành viên hợp danh thông thường (general partners) và cổ đông công ty cổ phần đều chỉ chịu trách nhiệm hữu hạn trong phạm vi vốn góp.",
          D: "Cả công ty hợp danh và công ty cổ phần đều phải chịu thuế hai lần."
        },
        answer: "A",
        explanation: "Doanh nghiệp tư nhân và công ty hợp danh không bị đánh thuế thu nhập doanh nghiệp ở cấp công ty mà lợi nhuận chuyển thẳng vào thu nhập cá nhân của chủ sở hữu để tính thuế TNCN. Công ty cổ phần mới phức tạp nhất và chịu thuế hai lần; thành viên hợp danh thông thường chịu trách nhiệm vô hạn.",
        sourceCorrection: null
      },
      {
        id: "lms-q24",
        num: 24,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Chi phí đại diện (agency costs) đề cập đến:",
        options: {
          A: "các chi phí bất kỳ liên quan đến xung đột lợi ích giữa các cổ đông và nhà quản lý.",
          B: "tổng chi phí quản lý mà công ty phải trả khi thuê các nhà quản lý.",
          C: "tổng chi phí tiền lãi trả cho các chủ nợ trong suốt thời gian tồn tại của công ty.",
          D: "các chi phí phát sinh từ việc vỡ nợ và phá sản của một công ty."
        },
        answer: "A",
        explanation: "Chi phí đại diện phát sinh từ mâu thuẫn lợi ích giữa người chủ (cổ đông) và người đại diện (ban quản lý), bao gồm cả chi phí trực tiếp (giám sát, đặc quyền) và gián tiếp (bỏ lỡ dự án tốt).",
        sourceCorrection: null
      },
      {
        id: "lms-q25",
        num: 25,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Jessica Boutique có tiền mặt là 50 USD, các khoản phải thu là 60 USD, các khoản phải trả 400 USD và hàng tồn kho là 100 USD. Giá trị của tỷ số thanh toán hiện hành và tỷ số thanh toán nhanh lần lượt là:",
        options: {
          A: "0,125 và 0,15",
          B: "0,275 và 0,525",
          C: "0,525 và 0,275",
          D: "0,15 và 0,275"
        },
        answer: "C",
        explanation: String.raw`Tài sản ngắn hạn $\text{CA} = 50 + 60 + 100 = 210\text{ USD}$; Nợ ngắn hạn $\text{CL} = 400\text{ USD}$. Tỷ số thanh toán hiện hành $= \frac{210}{400} = 0,525$; Tỷ số thanh toán nhanh $= \frac{210 - 100}{400} = \frac{110}{400} = 0,275$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q26",
        num: 26,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Câu nào dưới đây là ĐÚNG (\"KHÔNG đúng, ngoại trừ\")?",
        options: {
          A: "Công ty hợp danh là hình thức tổ chức doanh nghiệp phức tạp nhất.",
          B: "Các thành viên góp vốn hữu hạn (limited partners) trong công ty hợp danh và cổ đông công ty cổ phần đều chỉ chịu trách nhiệm hữu hạn đối với các khoản nợ của công ty trong phạm vi vốn góp.",
          C: "Cả công ty hợp danh và công ty cổ phần đều phải chịu thuế hai lần.",
          D: "Cả công ty tư nhân và công ty hợp danh đều phải chịu thuế thu nhập doanh nghiệp."
        },
        answer: "B",
        explanation: "Trong công ty hợp danh hữu hạn, các thành viên góp vốn (limited partners) chịu trách nhiệm hữu hạn trong phạm vi vốn góp (tương tự cổ đông công ty cổ phần), khác với thành viên hợp danh quản lý (general partner) chịu trách nhiệm vô hạn.",
        sourceCorrection: null
      },
      {
        id: "lms-q27",
        num: 27,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Bảng cân đối kế toán năm 2017 của Annas Inc. cho thấy nợ dài hạn 1,23 triệu USD, vốn cổ phần thường 595.000 USD và thặng dư vốn 2,13 triệu USD. Năm 2018 các khoản này lần lượt là nợ dài hạn 1,54 triệu USD, vốn cổ phần thường 764.000 USD và thặng dư vốn 2,54 triệu USD. Báo cáo thu nhập năm 2018 có lãi vay 145.000 USD, cổ tức tiền mặt đã trả 236.000 USD, chi tiêu vốn thuần 975.000 USD và vốn luân chuyển ròng giảm 107.000 USD. Dòng tiền cho chủ nợ và dòng tiền cho cổ đông năm 2018 lần lượt là:",
        options: {
          A: "-343.000 USD và 360.000 USD",
          B: "-165.000 USD và -343.000 USD",
          C: "-343.000 USD và -508.000 USD",
          D: "-165.000 USD và 360.000 USD"
        },
        answer: "B",
        explanation: String.raw`$\text{CF(B)} = 145.000 - (1.540.000 - 1.230.000) = 145.000 - 310.000 = -165.000\text{ USD}$. Vốn góp mới $= (764.000 + 2.540.000) - (595.000 + 2.130.000) = 3.304.000 - 2.725.000 = +579.000\text{ USD} \implies \text{CF(S)} = 236.000 - 579.000 = -343.000\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q28",
        num: 28,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Jupiter có doanh thu 6.400 USD. Biên lợi nhuận ròng là 4%. Công ty hiện có 6.400 cổ phiếu đang lưu hành. Giá thị trường của mỗi cổ phiếu là 1,2 USD. Tỷ số giá trên thu nhập (P/E) là bao nhiêu?",
        options: {
          A: "30",
          B: "21",
          C: "14",
          D: "13"
        },
        answer: "A",
        explanation: String.raw`Lợi nhuận ròng $= 6.400 \times 4\% = 256\text{ USD} \implies \text{EPS} = \frac{256}{6.400} = 0,04\text{ USD/cp}$. Do đó $P/E = \frac{1,20}{0,04} = 30$.`,
        sourceCorrection: null
      },
      {
        id: "lms-q29",
        num: 29,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Khoản mục nào sau đây KHÔNG được bao gồm trong tính toán Dòng tiền hoạt động (OCF) theo giáo trình Ross?",
        options: {
          A: "Khấu hao",
          B: "Lãi vay phải trả",
          C: "Thu nhập trước lãi và thuế (EBIT)",
          D: "Thuế hiện hành"
        },
        answer: "B",
        explanation: String.raw`Theo Ross, $\text{OCF} = \text{EBIT} + \text{Khấu hao} - \text{Thuế}$. Chi phí lãi vay thuộc dòng tiền tài trợ ($\text{CF(B)}$), không nằm trong công thức OCF.`,
        sourceCorrection: null
      },
      {
        id: "lms-q30",
        num: 30,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Bảng cân đối kế toán năm 2017 của Gordon Inc. thể hiện tài sản cố định ròng là 2,95 triệu USD và năm 2018 là 3,21 triệu USD. Báo cáo thu nhập năm 2018 có chi phí khấu hao là 185.000 USD, còn năm 2017 là 165.000 USD. Chi tiêu vốn thuần (NCS) của Gordon trong năm 2018 là bao nhiêu?",
        options: {
          A: "280.000 USD",
          B: "425.000 USD",
          C: "260.000 USD",
          D: "445.000 USD"
        },
        answer: "D",
        explanation: String.raw`$\text{NCS}_{2018} = \text{NFA}_{2018} - \text{NFA}_{2017} + \text{Khấu hao}_{2018} = 3.210.000 - 2.950.000 + 185.000 = 445.000\text{ USD}$. Khấu hao năm 2017 (165.000 USD) là dữ kiện nhiễu.`,
        sourceCorrection: null
      },
      {
        id: "lms-q31",
        num: 31,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Những phát biểu sau đây về báo cáo tài chính là đúng, NGOẠI TRỪ:",
        options: {
          A: "Báo cáo thu nhập không có tính lũy kế hàng năm như bảng cân đối kế toán.",
          B: "Báo cáo thu nhập mang tính chất thời kỳ, còn bảng cân đối kế toán mang tính chất thời điểm.",
          C: "Các khoản mục trong phần tài sản thuộc bảng cân đối kế toán được sắp xếp theo thứ tự tính thanh khoản giảm dần.",
          D: "Các khoản mục trong phần nguồn vốn thuộc bảng cân đối kế toán được sắp xếp theo thứ tự thời gian đáo hạn giảm dần."
        },
        answer: "D",
        explanation: "Bên phần nguồn vốn của Bảng cân đối kế toán, các khoản mục được sắp xếp theo thứ tự thời gian đáo hạn tăng dần (Nợ ngắn hạn trước, sau đó đến Nợ dài hạn, và cuối cùng là Vốn chủ sở hữu không có ngày đáo hạn).",
        sourceCorrection: null
      },
      {
        id: "lms-q32",
        num: 32,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Mục tiêu chính của quản trị tài chính là:",
        options: {
          A: "tối đa hóa giá trị hiện tại của cổ phiếu.",
          B: "giảm thiểu chi phí hoạt động và tối đa hóa hiệu quả của công ty.",
          C: "tối đa hóa cổ tức hiện tại trên mỗi cổ phiếu.",
          D: "duy trì sự tăng trưởng ổn định trong cả doanh thu và thu nhập ròng."
        },
        answer: "A",
        explanation: "Mục tiêu chính của quản trị tài chính doanh nghiệp là tối đa hóa giá trị hiện tại trên mỗi cổ phần đang lưu hành (tối đa hóa tài sản cổ đông hiện hữu).",
        sourceCorrection: null
      },
      {
        id: "lms-q33",
        num: 33,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Hãy chọn phát biểu ĐÚNG về 3 quyết định tài chính cốt lõi:",
        options: {
          A: "Quản lý vốn luân chuyển là việc quản lý các tài sản dài hạn.",
          B: "Quản lý vốn luân chuyển liên quan đến việc doanh nghiệp huy động vốn dài hạn để tài trợ dự án đầu tư.",
          C: "Hoạch định ngân sách vốn là quyết định đầu tư vào các tài sản dài hạn, liên quan đến việc chi tiêu vốn của doanh nghiệp.",
          D: "Quyết định cấu trúc vốn liên quan đến việc quản lý các tài sản ngắn hạn và nợ ngắn hạn."
        },
        answer: "C",
        explanation: "Hoạch định ngân sách vốn (Capital Budgeting) liên quan đến lựa chọn đầu tư tài sản dài hạn; Cấu trúc vốn (Capital Structure) liên quan đến hỗn hợp nợ dài hạn và VCSH; Quản trị vốn luân chuyển (Working Capital Management) quản lý TSNH và NNH.",
        sourceCorrection: null
      },
      {
        id: "lms-q34",
        num: 34,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Một công ty có tỷ số thanh toán hiện hành (Current Ratio) là 1,9. Nếu một số khoản phải trả được thanh toán bớt bằng tiền mặt thì:",
        options: {
          A: "Mẫu số sẽ giảm nhiều hơn tử số (theo tỷ lệ phần trăm) nên kết quả là tỷ số thanh toán hiện hành sẽ tăng.",
          B: "Tử số và mẫu số sẽ giảm cùng một tỷ lệ nên tỷ số thanh toán hiện hành không thay đổi.",
          C: "Tử số sẽ giảm, mẫu số tăng nên tỷ số thanh toán hiện hành sẽ giảm.",
          D: "Tử số sẽ giảm nhiều hơn mẫu số nên kết quả là tỷ số thanh toán hiện hành sẽ giảm."
        },
        answer: "A",
        explanation: String.raw`Vì $\text{CR} = \frac{\text{CA}}{\text{CL}} = 1,9 > 1$, khi cả tử số và mẫu số cùng giảm đi một lượng tiền mặt $\Delta > 0$ như nhau, tỷ lệ sụt giảm ở mẫu số ($\Delta / \text{CL}$) lớn hơn ở tử số ($\Delta / \text{CA}$), làm cho tỷ số $\frac{\text{CA} - \Delta}{\text{CL} - \Delta} > 1,9$ tăng lên.`,
        sourceCorrection: null
      },
      {
        id: "lms-q35",
        num: 35,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Đâu là những thuận lợi của hình thức tổ chức công ty cổ phần? I. Chủ sở hữu chịu trách nhiệm hữu hạn đối với các khoản nợ của công ty. II. Đánh thuế hai lần. III. Khả năng huy động vốn rất lớn. IV. Đời sống của công ty là hữu hạn.",
        options: {
          A: "Chỉ I và III",
          B: "Chỉ I, III và IV",
          C: "Chỉ II, III và IV",
          D: "Chỉ I, II và III"
        },
        answer: "A",
        explanation: "Trách nhiệm hữu hạn (I) và khả năng huy động vốn lớn (III) là ưu điểm. Đánh thuế hai lần (II) là nhược điểm, còn đời sống công ty cổ phần là vĩnh viễn chứ không phải hữu hạn (IV sai).",
        sourceCorrection: null
      },
      {
        id: "lms-q36",
        num: 36,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "(Cùng dữ liệu Annas Inc. ở Câu 27: $\\text{CF(B)} = -165.000\\text{ USD}$, $\\text{CF(S)} = -343.000\\text{ USD}$, $\\text{NCS} = 975.000\\text{ USD}$ và $\\Delta\\text{NWC} = -107.000\\text{ USD}$): Dòng tiền hoạt động (OCF) và Dòng tiền từ tài sản (CFFA) của công ty trong năm 2018 lần lượt là:",
        options: {
          A: "360.000 USD và -508.000 USD",
          B: "-343.000 USD và 360.000 USD",
          C: "-508.000 USD và 360.000 USD",
          D: "-165.000 USD và -508.000 USD"
        },
        answer: "A",
        explanation: String.raw`$\text{CF(A)} = \text{CF(B)} + \text{CF(S)} = -165.000 + (-343.000) = -508.000\text{ USD}$. Từ $\text{CF(A)} = \text{OCF} - \text{NCS} - \Delta\text{NWC} \implies \text{OCF} = \text{CF(A)} + \text{NCS} + \Delta\text{NWC} = -508.000 + 975.000 + (-107.000) = +360.000\text{ USD}$.`,
        sourceCorrection: "Đề LMS PDF gốc ghi nhầm dấu âm (-360.000 USD) ở phương án a; đã hiệu chỉnh thành +360.000 USD theo đồng nhất thức dòng tiền."
      },
      {
        id: "lms-q37",
        num: 37,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "M&M có doanh thu 2.800 USD, giá vốn hàng bán là 2.100 USD, hàng tồn kho 600 USD, các khoản phải thu 700 USD và khoản phải trả là 550 USD. Trung bình công ty mất bao nhiêu thời gian để bán hàng tồn kho và thanh toán tiền mua hàng (dùng năm 365 ngày)?",
        options: {
          A: "91,25 ngày tồn kho và 104,29 ngày thanh toán tiền",
          B: "104,29 ngày tồn kho và 91,25 ngày thanh toán tiền",
          C: "95,60 ngày tồn kho và 104,29 ngày thanh toán tiền",
          D: "104,29 ngày tồn kho và 95,60 ngày thanh toán tiền"
        },
        answer: "D",
        explanation: String.raw`Kỳ tồn kho $= \frac{365}{2.100 / 600} = \frac{365}{3,5} = 104,29\text{ ngày}$. Kỳ trả tiền người bán $= \frac{365}{2.100 / 550} = 95,60\text{ ngày}$. (Doanh thu và Phải thu là dữ kiện nhiễu).`,
        sourceCorrection: null
      },
      {
        id: "lms-q38",
        num: 38,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Tính toán",
        question: "Một công ty có số liệu tài chính năm 2017 và 2018 (lần lượt): Doanh thu 740 | 785; Giá vốn hàng bán 430 | 460; Lãi vay 33 | 35; Khấu hao 250 | 210; Tiền mặt 70 | 75; Phải thu 563 | 502; Phải trả 390 | 405; Tồn kho 662 | 640; Nợ dài hạn 340 | 410; TSCĐ ròng 1.680 | 1.413; Vốn cổ phần thường 700 | 235; Cổ tức 16 | 17; Thuế suất 35% | 35%. Dòng tiền hoạt động (OCF) năm 2018 và Dòng tiền trả cho cổ đông năm 2018 lần lượt là:",
        options: {
          A: "297 USD và 482 USD",
          B: "482 USD và -35 USD",
          C: "482 USD và 297 USD",
          D: "-35 USD và 82 USD"
        },
        answer: "A",
        explanation: String.raw`Năm 2018: $\text{EBIT} = 785 - 460 - 210 = 115\text{ USD}$; $\text{EBT} = 115 - 35 = 80\text{ USD}$; $\text{Thuế} = 80 \times 35\% = 28\text{ USD}$. Vậy $\text{OCF} = 115 + 210 - 28 = 297\text{ USD}$. Dòng tiền cho cổ đông: $\text{CF(S)} = 17 - (235 - 700) = 17 - (-465) = 482\text{ USD}$.`,
        sourceCorrection: null
      }
    ]
  },
  {
    id: "ueh-de-luom-lat",
    title: "Đề thi thật UEH — Đề Lượm Lặt",
    subtitle: "16 câu trắc nghiệm tổng hợp cuối kỳ UEH (kèm lời giải chi tiết)",
    category: "real",
    badge: "Đề thật UEH",
    durationMinutes: 30,
    sourceNote: "Nguồn: TCDN_Goodluck.pdf (Đề thi Lượm Lặt)",
    questions: [
      {
        id: "ll-q1",
        num: 1,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Lý thuyết",
        question: "Nếu một công ty tạo ra 15% lợi nhuận trên tài sản (ROA) và 15% lợi nhuận trên vốn chủ sở hữu (ROE) thì công ty đó:",
        options: {
          A: "Đang sử dụng tài sản của mình một cách hiệu quả nhất có thể",
          B: "Có hệ số nợ trên vốn chủ sở hữu là 1",
          C: "Có hệ số vốn chủ sở hữu là 1",
          D: "Có thể có nợ ngắn hạn, nhưng không có nợ dài hạn"
        },
        answer: "C",
        explanation: String.raw`Theo DuPont, $\text{ROE} = \text{ROA} \times \text{EM}$. Khi $\text{ROE} = \text{ROA} = 15\%$, hệ số nhân vốn chủ sở hữu $\text{EM} = \frac{\text{Tổng TS}}{\text{VCSH}} = 1$, nghĩa là công ty không sử dụng nợ vay (100% VCSH). (Đã sửa lỗi đánh máy 'hộ số' trong PDF gốc thành 'hệ số').`,
        sourceCorrection: null
      },
      {
        id: "ll-q2",
        num: 2,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "Điều nào sau đây liên quan đến chính sách tài chính ngắn hạn hạn chế (restrictive policy)? (I) Ít hoặc không đầu tư vào chứng khoán thị trường. (II) Mở rộng điều khoản tín dụng cho khách hàng. (III) Duy trì số dư tiền mặt thấp. (IV) Gia tăng mức dự trữ tồn kho.",
        options: {
          A: "II và IV",
          B: "I và III",
          C: "I, II, III",
          D: "Cả 4 ý"
        },
        answer: "B",
        explanation: "Chính sách tài chính ngắn hạn hạn chế (thắt chặt) duy trì tỷ lệ TSNH/Doanh thu thấp: giữ ít tiền mặt và chứng khoán khả mại (I, III), tồn kho tinh gọn và thắt chặt bán chịu (ngược với II và IV thuộc chính sách linh hoạt).",
        sourceCorrection: null
      },
      {
        id: "ll-q3",
        num: 3,
        chapterId: "ross-ch5",
        chapterLabel: "Ross — Chương 5",
        type: "Lý thuyết",
        question: "Khoảng thời gian mà một công ty phải đợi để thu lại số tiền vốn đầu tư mà họ đã bỏ vào một dự án gọi là:",
        options: {
          A: "Hiện giá thuần",
          B: "Tỷ suất sinh lợi nội bộ",
          C: "Thời gian chiết khấu",
          D: "Thời gian thu hồi vốn"
        },
        answer: "D",
        explanation: "Thời gian thu hồi vốn / hoàn vốn (Payback Period) đo khoảng thời gian cần thiết để dòng tiền tích lũy bù đắp đủ chi phí đầu tư ban đầu.",
        sourceCorrection: null
      },
      {
        id: "ll-q4",
        num: 4,
        chapterId: "ross-ch1",
        chapterLabel: "Ross — Chương 1",
        type: "Lý thuyết",
        question: "Thông tin nào dưới đây được xem là quyết định cấu trúc vốn?",
        options: {
          A: "Xác định số tiền cần thiết để tài trợ cho việc mua chịu sản phẩm của khách hàng",
          B: "Lựa chọn một trong hai dự án đầu tư để thực hiện",
          C: "Xác định lượng hàng tồn kho cần thiết trong kỳ kinh doanh của công ty",
          D: "Xác định mức nợ dài hạn sử dụng cho dự án đầu tư của công ty"
        },
        answer: "D",
        explanation: "Quyết định cấu trúc vốn xác định hỗn hợp nợ dài hạn và vốn chủ sở hữu để tài trợ hoạt động/dự án (D). Phương án A và C thuộc quản trị vốn luân chuyển; B là hoạch định ngân sách vốn.",
        sourceCorrection: null
      },
      {
        id: "ll-q5",
        num: 5,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Lý thuyết",
        question: "Dịch vụ chăm sóc khách hàng của công ty X cho phép khách hàng được quyền thanh toán trong vòng 15 ngày kể từ ngày sử dụng dịch vụ. Khoảng thời gian 15 ngày được gọi là:",
        options: {
          A: "Chu kỳ tiền mặt",
          B: "Thời hạn tín dụng",
          C: "Thời hạn giải ngân",
          D: "Chu kỳ kinh doanh"
        },
        answer: "B",
        explanation: "Khoảng thời gian tối đa khách hàng được phép trì hoãn thanh toán kể từ ngày mua hàng/dịch vụ gọi là Thời hạn tín dụng (Credit Period).",
        sourceCorrection: null
      },
      {
        id: "ll-q6",
        num: 6,
        chapterId: "gitman-ch13",
        chapterLabel: "Gitman — Chương 13",
        type: "Lý thuyết",
        question: "Một công ty có đòn bẩy hoạt động cao được biểu hiện bởi _____________ trong khi một công ty có đòn bẩy tài chính cao được thể hiện bởi _____________.",
        options: {
          A: "Biến phí sản xuất cao; Biến phí tài chính cao",
          B: "Định phí sản xuất thấp; Định phí tài chính thấp",
          C: "Định phí sản xuất cao; Định phí tài chính cao",
          D: "Định phí sản xuất cao; Biến phí tài chính thấp"
        },
        answer: "C",
        explanation: "Đòn bẩy hoạt động (DOL) bắt nguồn từ định phí sản xuất/hoạt động (FC), còn đòn bẩy tài chính (DFL) bắt nguồn từ định phí tài chính (lãi vay I và cổ tức ưu đãi PD).",
        sourceCorrection: null
      },
      {
        id: "ll-q7",
        num: 7,
        chapterId: "ross-ch15",
        chapterLabel: "Ross — Chương 15",
        type: "Lý thuyết",
        question: "Nội dung nào KHÔNG bao gồm trong một bản khế ước trái phiếu (bond indenture)?",
        options: {
          A: "Đăng ký chủ sở hữu",
          B: "Các điều khoản bảo vệ (covenants)",
          C: "Các điều khoản thanh toán",
          D: "Cấp độ ưu tiên về trái quyền"
        },
        answer: "A",
        explanation: "Khế ước trái phiếu (Bond Indenture) là hợp đồng giữa doanh nghiệp phát hành và đại diện trái chủ, quy định điều khoản thanh toán, thứ tự ưu tiên tài sản đảm bảo và các điều khoản bảo vệ (positive/negative covenants); đăng ký chủ sở hữu cổ phần không nằm trong khế ước trái phiếu.",
        sourceCorrection: null
      },
      {
        id: "ll-q8",
        num: 8,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Lý thuyết",
        question: "Nội dung nào sau đây nói rằng giá trị của một công ty không liên quan đến cấu trúc vốn của công ty?",
        options: {
          A: "Định đề I của M&M",
          B: "Định đề II của M&M",
          C: "Vấn đề kiệt quệ tài chính",
          D: "Vấn đề đại diện"
        },
        answer: "A",
        explanation: String.raw`Định đề I của Modigliani–Miller (khi không có thuế) khẳng định $V_L = V_U$, tức giá trị doanh nghiệp hoàn toàn độc lập với cấu trúc vốn.`,
        sourceCorrection: null
      },
      {
        id: "ll-q9",
        num: 9,
        chapterId: "ross-ch2",
        chapterLabel: "Ross — Chương 2",
        type: "Lý thuyết",
        question: "Lợi nhuận giữ lại (Retained Earnings) là:",
        options: {
          A: "Giống như tiền mặt trong ngân hàng",
          B: "Không quan trọng khi xác định chi trả cổ tức",
          C: "Một chỉ số về tính thanh khoản của công ty",
          D: "Lợi nhuận tích lũy của công ty sau khi chi trả cổ tức"
        },
        answer: "D",
        explanation: "Lợi nhuận giữ lại là khoản mục vốn chủ sở hữu tích lũy phần lợi nhuận ròng còn lại sau khi đã chi trả cổ tức qua các năm (không phải tiền mặt nằm sẵn trong két).",
        sourceCorrection: null
      },
      {
        id: "ll-q10",
        num: 10,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Lý thuyết",
        question: "Những khoản nào sau đây sẽ ảnh hưởng đến chính sách quản lý vốn lưu động (vốn luân chuyển) của doanh nghiệp? (I) Các khoản phải trả. (II) Các khoản phải thu. (III) Tài sản cố định. (IV) Hàng tồn kho.",
        options: {
          A: "II, III, IV",
          B: "I, II, IV",
          C: "I và IV",
          D: "I và II"
        },
        answer: "B",
        explanation: "Quản trị vốn luân chuyển tập trung vào tài sản ngắn hạn (Tiền, Phải thu II, Hàng tồn kho IV) và nợ ngắn hạn (Phải trả I). Tài sản cố định (III) thuộc hoạch định ngân sách vốn dài hạn.",
        sourceCorrection: null
      },
      {
        id: "ll-q11",
        num: 11,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Lý thuyết",
        question: "Mô hình EOQ được dùng để xác định:",
        options: {
          A: "Tổng chi phí hàng tồn kho của công ty trong một năm bất kỳ",
          B: "Tổng lượng hàng tồn kho mà một công ty cần trong một năm bất kỳ",
          C: "Doanh số bán hàng của công ty bị mất mỗi ngày khi hàng tồn kho bị cạn kiệt",
          D: "Lượng hàng tồn kho tối ưu nên đặt mua tại một thời điểm"
        },
        answer: "D",
        explanation: "Mô hình EOQ (Economic Order Quantity) tìm quy mô mỗi lần đặt hàng ($Q^*$) nhằm tối thiểu hóa tổng chi phí đặt hàng và chi phí tồn trữ hàng năm.",
        sourceCorrection: null
      },
      {
        id: "ll-q12",
        num: 12,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Lý thuyết",
        question: "Ba thành phần của chính sách quản trị tín dụng thương mại là:",
        options: {
          A: "Chính sách thu hồi nợ, xác định lãi suất và phân tích trả nợ",
          B: "Chính sách thu hồi nợ, phân tích tín dụng và các điều khoản bán hàng",
          C: "Phân tích tín dụng, phân tích trả nợ và các điều khoản bán hàng",
          D: "Chính sách thu hồi nợ, phân tích tín dụng và xác định lãi suất"
        },
        answer: "B",
        explanation: "Theo Ross Chương 28, ba thành phần của chính sách tín dụng là: (1) Điều khoản bán hàng (Terms of Sale), (2) Phân tích tín dụng (Credit Analysis) và (3) Chính sách thu hồi nợ (Collection Policy).",
        sourceCorrection: null
      },
      {
        id: "ll-q13",
        num: 13,
        chapterId: "ross-ch26",
        chapterLabel: "Ross — Chương 26",
        type: "Tính toán",
        question: "Công ty của bạn có vòng quay hàng tồn kho là 14, vòng quay khoản phải trả là 8 và vòng quay các khoản phải thu là 19. Chu kỳ hoạt động kinh doanh của công ty bạn là bao lâu (dùng năm 365 ngày)?",
        options: {
          A: "45,63 ngày",
          B: "45,28 ngày",
          C: "53,78 ngày",
          D: "45,06 ngày"
        },
        answer: "B",
        explanation: String.raw`$\text{Chu kỳ kinh doanh} = \text{Kỳ tồn kho} + \text{Kỳ thu tiền} = \frac{365}{14} + \frac{365}{19} = 26,0714 + 19,2105 = 45,28\text{ ngày}$. (Vòng quay khoản phải trả 8 là dữ kiện nhiễu).`,
        sourceCorrection: null
      },
      {
        id: "ll-q14",
        num: 14,
        chapterId: "ross-ch16",
        chapterLabel: "Ross — Chương 16",
        type: "Tính toán",
        question: "Công ty X đang kỳ vọng EBIT hàng năm là 20.000 USD. Hiện tại công ty không vay nợ và có chi phí vốn cổ phần là 12%. Thuế suất thuế TNDN là 35%. Công ty có thể vay nợ vĩnh viễn với lãi suất 10% sao cho khoản nợ ($D$) bằng 50% giá trị công ty khi không sử dụng nợ ($V_U$). Giá trị của công ty trong trường hợp có sử dụng nợ là bao nhiêu?",
        options: {
          A: "150.000,00 USD",
          B: "108.333,33 USD",
          C: "160.000,00 USD",
          D: "127.291,67 USD"
        },
        answer: "D",
        explanation: String.raw`Giá trị khi không nợ: $V_U = \frac{20.000(1 - 0,35)}{0,12} = \frac{13.000}{0,12} = 108.333,33\text{ USD}$. Giá trị nợ vay: $D = 50\% \times 108.333,33 = 54.166,67\text{ USD}$. Theo MM I có thuế: $V_L = V_U + T_C D = 108.333,33 + 0,35(54.166,67) = 127.291,67\text{ USD}$.`,
        sourceCorrection: null
      },
      {
        id: "ll-q15",
        num: 15,
        chapterId: "ross-ch3",
        chapterLabel: "Ross — Chương 3",
        type: "Tính toán",
        question: "Một công ty có 160.000 cổ phiếu đang lưu hành, doanh thu 1,94 triệu USD, thu nhập ròng 126.400 USD, tỷ số giá trên thu nhập (P/E) là 18,7 và giá trị sổ sách mỗi cổ phiếu là 9,12 USD. Tỷ số giá trị thị trường trên giá trị sổ sách (M/B) của công ty là bao nhiêu?",
        options: {
          A: "2,23",
          B: "2,57",
          C: "1,84",
          D: "1,62"
        },
        answer: "D",
        explanation: String.raw`$\text{EPS} = \frac{126.400}{160.000} = 0,79\text{ USD/cp}$. Giá thị trường mỗi cổ phiếu $= P/E \times \text{EPS} = 18,7 \times 0,79 = 14,773\text{ USD}$. Vậy $M/B = \frac{14,773}{9,12} = 1,6198 \approx 1,62$.`,
        sourceCorrection: null
      },
      {
        id: "ll-q16",
        num: 16,
        chapterId: "ross-ch28",
        chapterLabel: "Ross — Chương 28",
        type: "Tính toán",
        question: "Một công ty bán được 4.500 sản phẩm mỗi năm. Chi phí tồn trữ là 2,15 USD/sản phẩm/năm và chi phí đặt hàng 1 lần là 67 USD. Số lượng đặt hàng tối ưu theo mô hình EOQ là bao nhiêu?",
        options: {
          A: "374 sản phẩm",
          B: "421 sản phẩm",
          C: "530 sản phẩm",
          D: "506 sản phẩm"
        },
        answer: "C",
        explanation: String.raw`$\text{EOQ} = \sqrt{\frac{2 \times 4.500 \times 67}{2,15}} = \sqrt{\frac{603.000}{2,15}} = \sqrt{280.465,12} = 529,59 \approx 530\text{ sản phẩm}$.`,
        sourceCorrection: null
      }
    ]
  }
);
