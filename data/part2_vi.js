window.TCDN_DATA = window.TCDN_DATA || { chapters: [], mcqs: [], writtenProblems: [], flashcards: [] };

window.TCDN_DATA.chapters.push(
  {
    id: "ross-ch15",
    order: 6,
    block: "Khối 2: Tài trợ dài hạn, Đòn bẩy & Cấu trúc vốn",
    book: "Ross",
    chapterLabel: "Ross — Chương 15",
    title: "Tài trợ dài hạn",
    englishTitle: "Long-Term Financing",
    readMinutes: 12,
    summary: String.raw`Chương 15 giới thiệu các công cụ huy động vốn dài hạn của doanh nghiệp — từ cổ phiếu thường, cổ phiếu ưu đãi đến trái phiếu doanh nghiệp — cùng cơ chế biểu quyết bảo vệ cổ đông thiểu số, điều khoản bảo vệ trái chủ và xu hướng tài trợ thực tế.`,
    sections: [
      {
        heading: "6.1 Đặc điểm cổ phiếu thường (Common Stock Features)",
        intuition: String.raw`Cổ đông thường là chủ sở hữu cuối cùng (residual owners) của công ty cổ phần: họ hưởng phần giá trị còn lại sau khi đã thanh toán hết cho chủ nợ và cổ đông ưu đãi, đồng thời được bảo vệ bởi trách nhiệm hữu hạn (tối đa chỉ mất số vốn đã góp).`,
        bullets: [
          String.raw`**Số lượng cổ phần**: **Cổ phần được phép phát hành** (*authorized shares*) là mức trần trong điều lệ; **Cổ phần đã phát hành** (*issued shares*) là số đã bán hoặc phân phối; **Cổ phần đang lưu hành** (*outstanding shares*) bằng số đã phát hành trừ đi **cổ phiếu quỹ** (*treasury stock* — cổ phiếu công ty mua lại).`,
          String.raw`**Mệnh giá (Par value)**: Giá trị danh nghĩa ghi sổ kế toán (ví dụ 10.000 VND tại Việt Nam hoặc 1 USD trong giáo trình Mỹ), không phản ánh thị giá.`,
          String.raw`**Thặng dư vốn cổ phần (Capital surplus)**: Phần tiền thu được vượt trên mệnh giá khi phát hành cổ phiếu mới.`,
          String.raw`**Lợi nhuận giữ lại (Retained earnings)**: Lợi nhuận ròng tích lũy được giữ lại tái đầu tư thay vì chia cổ tức.`,
          String.raw`**Giá trị sổ sách vs. Thị giá**: $\text{Book value per share} = \frac{\text{Tổng vốn chủ sở hữu}}{\text{Số cổ phần đang lưu hành}}$, còn **thị giá** (*market value*) là giá giao dịch hiện hành trên thị trường.`,
          String.raw`**Ủy quyền biểu quyết (Proxy voting) & Cổ phiếu phân hạng (Classes of stock)**: Cổ đông vắng mặt có thể ủy quyền biểu quyết qua *proxy*; một số công ty phát hành cổ phiếu hai hạng (ví dụ hạng A: 1 phiếu/CP, hạng B: 10 phiếu/CP) để nhà sáng lập giữ quyền kiểm soát.`
        ]
      },
      {
        heading: "6.2 Biểu quyết thông thường vs. Biểu quyết tích lũy (Straight vs. Cumulative Voting)",
        intuition: String.raw`Giả sử có $S$ cổ phần có quyền biểu quyết và $M$ ghế HĐQT cần bầu. Để chắc chắn giành được $N$ ghế trước phe đa số đối lập, hãy hình dung chia toàn bộ số cổ phần thành $M + 1$ nhóm bằng nhau: nếu bạn nắm giữ **nhiều hơn hẳn $N$ nhóm**, phe còn lại không thể dàn đều phiếu sang $M + 1 - N$ ứng viên khác để vượt qua cả $N$ ứng viên của bạn.`,
        table: {
          headers: ["Cơ chế biểu quyết", "Cách bỏ phiếu", "Bên hưởng lợi"],
          rows: [
            [
              String.raw`**Biểu quyết thông thường** (*Straight voting*)`,
              String.raw`Mỗi cổ phần có 1 phiếu cho mỗi ghế, bầu lần lượt từng ghế một`,
              String.raw`**Cổ đông đa số** ($50\% + 1$ cổ phần thắng **100%** số ghế, loại bỏ thiểu số)`
            ],
            [
              String.raw`**Biểu quyết tích lũy / dồn phiếu** (*Cumulative voting*)`,
              String.raw`Mỗi cổ phần có tổng cộng $M$ phiếu ($M$ = số ghế bầu); được **dồn toàn bộ phiếu cho 1 ứng viên**`,
              String.raw`**Cổ đông thiểu số** có thể liên kết để chắc chắn giành ghế trong HĐQT`
            ]
          ]
        },
        formulas: [
          {
            label: "Số cổ phần tối thiểu để chắc chắn giành N ghế (Biểu quyết tích lũy)",
            latex: String.raw`\text{Số CP tối thiểu} = \left\lfloor \frac{N \times S}{M + 1} \right\rfloor + 1 \quad \left(\text{số nguyên nhỏ nhất lớn hơn hẳn } \frac{N \times S}{M + 1}\right)`,
            note: String.raw`Sách giáo khoa thường viết gọn $\frac{N \times S}{M + 1} + 1$. Nếu $\frac{N \times S}{M + 1}$ là số nguyên chẵn, cộng thêm $1$ cho ra đáp án đúng; nếu là số thập phân, lấy phần nguyên $\lfloor \cdot \rfloor + 1$ (tức làm tròn lên số nguyên tiếp theo lớn hơn hẳn tỷ số đó).`,
            variables: [
              { symbol: String.raw`N`, meaning: "Số ghế Hội đồng quản trị bạn muốn chắc chắn giành được" },
              { symbol: String.raw`S`, meaning: "Tổng số cổ phần có quyền biểu quyết đang lưu hành" },
              { symbol: String.raw`M`, meaning: "Tổng số ghế Hội đồng quản trị được đưa ra bầu trong kỳ" },
              { symbol: String.raw`\lfloor \cdot \rfloor`, meaning: "Hàm lấy phần nguyên (làm tròn xuống số nguyên gần nhất)" }
            ],
            meaning: String.raw`Mỗi cổ phần có $M$ phiếu và có thể dồn hết cho một nhóm ứng viên, nên để đánh bại bạn ở cả $N$ ghế, phe đối lập phải phân bổ đủ phiếu để thắng $M + 1 - N$ ghế sao cho mỗi ghế của họ nhận nhiều phiếu hơn ghế yếu nhất của bạn. Chia tổng $S$ cổ phần thành $M + 1$ khối bằng nhau: khi bạn nắm **nhiều hơn hẳn $N$ khối** (tức vượt qua mốc $\frac{N \times S}{M + 1}$ ít nhất $1$ cổ phần), tổng số phiếu của phe còn lại dù chia đều cho $M + 1 - N$ ứng viên vẫn chắc chắn thua số phiếu của từng ứng viên bên bạn. Cộng thêm $1$ ngay cả khi phép chia vừa chẵn là để phá thế hòa phiếu.`,
            whenToUse: String.raw`Dùng khi đề bài hỏi "cần tối thiểu bao nhiêu cổ phần" để đảm bảo trúng $N$ ghế dưới cơ chế **biểu quyết tích lũy (cumulative voting)**. Mẹo nhớ: mẫu số là $M + 1$ chứ không phải $M$, và nếu $\frac{N \times S}{M + 1}$ chia hết thì tuyệt đối không được quên cộng $1$.`
          }
        ]
      },
      {
        heading: "6.3 Quyền ưu tiên mua (Preemptive Rights) & Cổ phiếu ưu đãi (Preferred Stock)",
        intuition: String.raw`Quyền ưu tiên mua bảo vệ cổ đông hiện hữu khỏi bị pha loãng tỷ lệ sở hữu khi công ty phát hành thêm cổ phiếu mới; còn cổ phiếu ưu đãi là chứng khoán "lai" giữa nợ và vốn chủ sở hữu.`,
        bullets: [
          String.raw`**Quyền ưu tiên mua cổ phần mới (Preemptive rights)**: Cho phép cổ đông hiện hữu được quyền mua trước cổ phần phát hành mới theo tỷ lệ sở hữu hiện tại.`,
          String.raw`**Cổ phiếu ưu đãi (Preferred stock)**: Trả cổ tức cố định giống nợ nhưng không có ngày đáo hạn và việc tạm hoãn cổ tức **không** gây phá sản. Được ưu tiên nhận cổ tức và thanh lý tài sản trước cổ đông thường, thường **không có quyền biểu quyết**, và cổ tức ưu đãi **không được khấu trừ thuế** cho doanh nghiệp phát hành.`,
          String.raw`**Cổ tức tích lũy (Cumulative dividends)**: Các kỳ cổ tức ưu đãi chưa trả sẽ cộng dồn thành nợ tồn đọng (*arrearages*) và phải trả đủ trước khi cổ đông thường được nhận bất kỳ đồng cổ tức nào.`
        ]
      },
      {
        heading: "6.4 Nợ dài hạn, Khế ước trái phiếu & Mô hình tài trợ",
        intuition: String.raw`Vay nợ dài hạn mang lại lá chắn thuế từ lãi vay và không làm mất quyền kiểm soát, nhưng đi kèm rủi ro phá sản nếu mất khả năng thanh toán và bị ràng buộc bởi các điều khoản bảo vệ trái chủ.`,
        table: {
          headers: ["Đặc điểm", "Nợ dài hạn / Trái phiếu", "Cổ phiếu ưu đãi", "Cổ phiếu thường"],
          rows: [
            ["Khấu trừ thuế", "Lãi vay **được khấu trừ thuế**", "Cổ tức **không** được khấu trừ thuế", "Cổ tức **không** được khấu trừ thuế"],
            ["Quyền biểu quyết", "Không", "Thường không", "Đầy đủ quyền biểu quyết"],
            ["Rủi ro vỡ nợ", "Không trả lãi/gốc $\\rightarrow$ **phá sản**", "Hoãn cổ tức $\\rightarrow$ không vỡ nợ", "Không có nghĩa vụ pháp lý phải trả cổ tức"]
          ]
        },
        bullets: [
          String.raw`**Khế ước trái phiếu (Indenture)**: Hợp đồng pháp lý chính thức giữa doanh nghiệp phát hành và người ủy thác đại diện trái chủ, quy định mọi điều khoản, tài sản đảm bảo và biện pháp xử lý.`,
          String.raw`**Điều khoản bảo vệ (Protective covenants)**: Gồm **điều khoản hạn chế** (*negative covenants* — cấm/giới hạn chia cổ tức cao, cấm thế chấp trùng tài sản, hạn chế phát hành thêm nợ ưu tiên cao hơn) và **điều khoản bắt buộc** (*positive covenants* — duy trì hệ số thanh toán hiện hành / NWC tối thiểu, cung cấp báo cáo tài chính kiểm toán).`,
          String.raw`**Quỹ hoàn trả trái phiếu (Sinking fund)**: Tài khoản do bên ủy thác quản lý nhằm mua lại/thu hồi dần một phần trái phiếu trước khi đáo hạn, giúp giảm rủi ro vỡ nợ dồn vào cuối kỳ.`,
          String.raw`**Điều khoản mua lại trước hạn (Call provision)**: Cho phép tổ chức phát hành mua lại trái phiếu theo **giá mua lại** (*call price* = mệnh giá + *call premium*) trước đáo hạn — thường thực hiện khi lãi suất thị trường giảm. Vì tạo rủi ro tái đầu tư cho trái chủ, trái phiếu có quyền mua lại phải có **lợi suất (YTM) cao hơn** (giá thấp hơn) trái phiếu không thể mua lại.`,
          String.raw`**Mô hình tài trợ thực tế (Patterns of financing)**: Doanh nghiệp chủ yếu dựa vào **nguồn vốn nội bộ** (lợi nhuận giữ lại + khấu hao, chiếm khoảng 70%–85% tổng nhu cầu vốn), tiếp theo là **nợ vay bên ngoài**, còn phát hành **cổ phiếu mới ròng** thường âm do hoạt động mua lại cổ phiếu quỹ.`
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Biểu quyết tích lũy (Trường hợp số nguyên & số thập phân)",
        prompt: String.raw`Một công ty có $S = 1.000.000$ cổ phần đang lưu hành và bầu $M = 4$ ghế HĐQT theo cơ chế biểu quyết tích lũy. Tính số cổ phần tối thiểu để chắc chắn trúng $N = 1$ ghế (Trường hợp A) và $N = 2$ ghế (Trường hợp B). Ngoài ra xét Trường hợp C: $S = 100$ cổ phần, $M = 2$ ghế, cần $N = 1$ ghế.`,
        steps: [
          String.raw`**Trường hợp A ($S = 1.000.000$, $M = 4$, $N = 1$)**: Áp dụng công thức $\left\lfloor \frac{1 \times 1{,}000{,}000}{4 + 1} \right\rfloor + 1 = 200{,}000 + 1 = 200{,}001$ cổ phần.`,
          String.raw`*Kiểm chứng Trường hợp A*: Bạn có $200{,}001 \times 4 = 800{,}004$ phiếu dồn hết cho 1 ứng viên. Phe đối lập có $799{,}999$ cổ phần $\times 4 = 3{,}199{,}996$ phiếu; chia đều cho 4 ghế khác thì mỗi ghế chỉ tối đa $799{,}999 < 800{,}004$.`,
          String.raw`**Trường hợp B ($S = 1.000.000$, $M = 4$, $N = 2$)**: $\left\lfloor \frac{2 \times 1{,}000{,}000}{4 + 1} \right\rfloor + 1 = 400{,}000 + 1 = 400{,}001$ cổ phần.`,
          String.raw`**Trường hợp C ($S = 100$, $M = 2$, $N = 1$)**: $\frac{1 \times 100}{2 + 1} = 33.33 \implies$ số nguyên nhỏ nhất lớn hơn hẳn $33.33$ là $34$ cổ phần ($\lfloor 33.33 \rfloor + 1 = 34$).`
        ],
        answer: String.raw`Trường hợp A: **200.001 cổ phần**; Trường hợp B: **400.001 cổ phần**; Trường hợp C: **34 cổ phần**.`
      }
    ],
    examTraps: [
      String.raw`**Bẫy số nguyên chẵn trong biểu quyết tích lũy**: Nếu $\frac{N \times S}{M + 1} = 200{,}000$, đáp án phải là **$200{,}001$**, KHÔNG phải $200{,}000$ (với $200{,}000$ cổ phần, phe đối lập có $800{,}000$ cổ phần và có thể hòa phiếu với bạn).`,
      String.raw`**Chiều tác động của Call Provision**: Quyền mua lại trước hạn có lợi cho **bên phát hành**, nên trái phiếu có điều khoản này có **giá thấp hơn** và **YTM cao hơn** trái phiếu thường tương đương.`,
      String.raw`**Bẫy thuế của cổ phiếu ưu đãi**: Khác với lãi trái phiếu, cổ tức ưu đãi được chi trả từ lợi nhuận **sau thuế** nên không tạo ra lá chắn thuế.`
    ],
    keyFormulas: [
      {
        name: "Biểu quyết tích lũy (Số cổ phần tối thiểu)",
        latex: String.raw`\text{Số CP tối thiểu} = \left\lfloor \frac{N \times S}{M + 1} \right\rfloor + 1`,
        tip: String.raw`Luôn lấy số nguyên lớn hơn hẳn tỷ số $\frac{N \times S}{M + 1}$; kể cả khi chia hết vẫn cộng thêm 1.`
      },
      {
        name: "Số cổ phần đang lưu hành",
        latex: String.raw`\text{Cổ phần đang lưu hành} = \text{Cổ phần đã phát hành} - \text{Cổ phiếu quỹ}`,
        tip: "Cổ phiếu quỹ không có quyền biểu quyết và không nhận cổ tức."
      }
    ]
  },
  {
    id: "gitman-ch13",
    order: 7,
    block: "Khối 2: Tài trợ dài hạn, Đòn bẩy & Cấu trúc vốn",
    book: "Gitman",
    chapterLabel: "Gitman — Chương 13",
    title: "Đòn bẩy và Cấu trúc vốn",
    englishTitle: "Leverage and Capital Structure",
    readMinutes: 15,
    summary: String.raw`Chương 13 của Gitman phân tích cách các chi phí cố định (kinh doanh và tài chính) khuếch đại lợi nhuận và rủi ro thông qua DOL, DFL, DTL, điểm hòa vốn, phương pháp EBIT–EPS và các lý thuyết cấu trúc vốn.`,
    sections: [
      {
        heading: "7.1 Điểm hòa vốn kinh doanh & Đòn bẩy hoạt động (Operating Breakeven & DOL)",
        intuition: String.raw`Điểm hòa vốn kinh doanh trả lời câu hỏi: cần bán bao nhiêu sản phẩm ($Q_{BE}$) hoặc đạt doanh thu bao nhiêu ($S_{BE}$) để tổng số dư đảm phí $(P - VC)Q$ vừa đủ bù đắp chi phí cố định hoạt động $FC$ (tức $\text{EBIT} = 0$). Còn DOL đo độ nhạy của $\text{EBIT}$ khi doanh thu thay đổi $1\%$: nếu $FC = 0$ thì $\text{DOL} = 1$.`,
        formulas: [
          {
            label: "Điểm hòa vốn kinh doanh (theo sản lượng & doanh thu)",
            latex: String.raw`Q_{BE} = \frac{FC}{P - VC}, \qquad S_{BE} = Q_{BE} \times P = \frac{FC}{1 - \frac{VC}{P}}`,
            note: String.raw`$P$ là giá bán đơn vị, $VC$ là biến phí đơn vị, $FC$ là định phí hoạt động.`,
            variables: [
              { symbol: String.raw`Q_{BE}`, meaning: "Sản lượng hòa vốn kinh doanh (đơn vị sản phẩm)" },
              { symbol: String.raw`S_{BE}`, meaning: "Doanh thu hòa vốn kinh doanh (tiền)" },
              { symbol: String.raw`FC`, meaning: "Tổng định phí hoạt động (Fixed Operating Costs)" },
              { symbol: String.raw`P`, meaning: "Giá bán mỗi đơn vị sản phẩm" },
              { symbol: String.raw`VC`, meaning: "Biến phí mỗi đơn vị sản phẩm" }
            ],
            meaning: String.raw`Mỗi sản phẩm bán ra tạo ra phần **số dư đảm phí** $(P - VC)$ dùng để bù đắp định phí hoạt động $FC$. Chia tổng định phí $FC$ cho số dư đảm phí đơn vị $(P - VC)$ cho biết cần bán đúng bao nhiêu sản phẩm để $\text{EBIT} = 0$. Nhân thêm giá $P$ (hoặc chia $FC$ cho tỷ lệ số dư đảm phí $1 - \frac{VC}{P}$) sẽ ra ngay doanh thu hòa vốn $S_{BE}$.`,
            whenToUse: String.raw`Dùng khi đề hỏi sản lượng hoặc doanh thu để $\text{EBIT} = 0$ (hòa vốn hoạt động / kinh doanh). Lưu ý $FC$ ở đây **không** bao gồm lãi vay $I$ hay cổ tức ưu đãi $PD$.`
          },
          {
            label: "Độ lớn đòn bẩy hoạt động (DOL)",
            latex: String.raw`\text{DOL} = \frac{\%\Delta \text{EBIT}}{\%\Delta \text{Sales}} = \frac{Q(P - VC)}{Q(P - VC) - FC} = \frac{\text{EBIT} + FC}{\text{EBIT}}`,
            note: String.raw`$\text{DOL}$ càng lớn khi doanh nghiệp càng gần điểm hòa vốn và giảm dần khi sản lượng vượt xa $Q_{BE}$.`,
            variables: [
              { symbol: String.raw`\text{DOL}`, meaning: "Độ lớn đòn bẩy hoạt động (Degree of Operating Leverage) tại mức sản lượng Q" },
              { symbol: String.raw`Q`, meaning: "Sản lượng tiêu thụ hiện tại" },
              { symbol: String.raw`\text{EBIT}`, meaning: "Lợi nhuận trước lãi vay và thuế = Q(P - VC) - FC" },
              { symbol: String.raw`FC`, meaning: "Định phí hoạt động" }
            ],
            meaning: String.raw`Vì định phí $FC$ không đổi khi sản lượng tăng, toàn bộ phần số dư đảm phí tăng thêm từ doanh thu mới chảy thẳng vào $\text{EBIT}$, làm $\text{EBIT}$ biến động mạnh hơn doanh thu theo tỷ lệ $\frac{\text{Số dư đảm phí}}{\text{EBIT}} = \frac{\text{EBIT} + FC}{\text{EBIT}}$. Nếu doanh nghiệp không có định phí hoạt động ($FC = 0$), $\text{DOL} = 1$ (không có khuếch đại).`,
            whenToUse: String.raw`Dùng khi biết $Q, P, VC, FC$ (hoặc biết $\text{EBIT}$ và $FC$, hoặc biết $\%\Delta \text{Sales}$ và $\%\Delta \text{EBIT}$). Mẹo: khi sản lượng nằm ngay trên $Q_{BE}$ một chút, $\text{DOL}$ rất lớn; khi bán dưới $Q_{BE}$ ($\text{EBIT} < 0$), $\text{DOL}$ mang dấu âm.`
          },
          {
            label: "Công thức rút gọn DOL theo hòa vốn & Sản lượng mục tiêu EBIT",
            latex: String.raw`\text{DOL} = \frac{Q}{Q - Q_{BE}}, \qquad Q_{\text{mục tiêu}} = \frac{FC + \text{EBIT}}{P - VC}`,
            note: String.raw`Hai công thức giải nhanh rất hay gặp trong ngân hàng đề thi UEH khi đề cho sẵn $Q_{BE}$ hoặc yêu cầu tìm sản lượng $Q$ để đạt mức $\text{EBIT}$ mục tiêu.`,
            variables: [
              { symbol: String.raw`Q_{BE}`, meaning: "Sản lượng hòa vốn kinh doanh = FC / (P - VC)" },
              { symbol: String.raw`Q_{\text{mục tiêu}}`, meaning: "Sản lượng cần bán để đạt mức EBIT cho trước" }
            ],
            meaning: String.raw`Thay $FC = Q_{BE}(P - VC)$ vào công thức $\text{DOL} = \frac{Q(P-VC)}{Q(P-VC) - Q_{BE}(P-VC)}$ rồi rút gọn $(P - VC)$ ở tử và mẫu, ta thu được $\text{DOL} = \frac{Q}{Q - Q_{BE}}$ — cho thấy độ lớn đòn bẩy hoạt động chỉ phụ thuộc khoảng cách tương đối so với điểm hòa vốn. Tương tự, từ $\text{EBIT} = Q(P - VC) - FC$, chuyển vế giải ra $Q = \frac{FC + \text{EBIT}}{P - VC}$.`,
            whenToUse: String.raw`Dùng $\text{DOL} = \frac{Q}{Q - Q_{BE}}$ khi đề chỉ cho $Q$ và $Q_{BE}$ mà không cho $P, VC, FC$; dùng $Q = \frac{FC + \text{EBIT}}{P - VC}$ khi đề cho $\text{EBIT}$ mục tiêu (hoặc cho $\text{DOL}$ và $Q_{BE}$) rồi bắt tìm ngược $Q$.`
          }
        ]
      },
      {
        heading: "7.2 Đòn bẩy tài chính (DFL), Đòn bẩy tổng hợp (DTL) & Hòa vốn tài chính",
        intuition: String.raw`Đòn bẩy tài chính xuất phát từ chi phí tài trợ cố định gồm lãi vay ($I$) và cổ tức ưu đãi ($PD$). **Điểm mấu chốt về thuế**: lãi vay $I$ được trả *trước thuế*, còn $PD$ phải trả *sau thuế* TNDN ($T$). Để quy đổi $PD$ về cùng mặt bằng trước thuế với $\text{EBIT}$ và $I$, ta phải chia cho $(1 - T)$: cần kiếm $\frac{PD}{1 - T}$ trước thuế mới còn đúng $PD$ sau thuế.`,
        formulas: [
          {
            label: "Độ lớn đòn bẩy tài chính (DFL)",
            latex: String.raw`\text{DFL} = \frac{\%\Delta \text{EPS}}{\%\Delta \text{EBIT}} = \frac{\text{EBIT}}{\text{EBIT} - I - \frac{PD}{1 - T}}`,
            note: String.raw`Nếu không có cổ phiếu ưu đãi ($PD = 0$), $\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - I}$.`,
            variables: [
              { symbol: String.raw`\text{DFL}`, meaning: "Độ lớn đòn bẩy tài chính (Degree of Financial Leverage) tại mức EBIT hiện tại" },
              { symbol: String.raw`\text{EBIT}`, meaning: "Lợi nhuận trước lãi vay và thuế" },
              { symbol: String.raw`I`, meaning: "Chi phí lãi vay phải trả trong kỳ (trước thuế)" },
              { symbol: String.raw`PD`, meaning: "Cổ tức cổ phiếu ưu đãi phải trả trong kỳ (sau thuế)" },
              { symbol: String.raw`T`, meaning: "Thuế suất thuế thu nhập doanh nghiệp" }
            ],
            meaning: String.raw`Lãi vay $I$ được trừ trực tiếp vào $\text{EBIT}$ trước khi tính thuế nên không cần điều chỉnh thuế, trong khi cổ tức ưu đãi $PD$ được trích từ lợi nhuận **sau thuế** nên để còn $PD$ sau khi nộp thuế suất $T$, doanh nghiệp phải tạo ra $\frac{PD}{1 - T}$ lợi nhuận trước thuế. Do đó $\text{EBIT} - I - \frac{PD}{1 - T}$ chính là phần thu nhập trước thuế thực sự thuộc về cổ đông thường; khi $\text{EBIT}$ tăng $1\%$, thu nhập thuộc cổ đông thường (và $\text{EPS}$) tăng mạnh hơn theo tỷ số $\text{DFL}$.`,
            whenToUse: String.raw`Dùng khi đề hỏi mức độ nhạy của $\text{EPS}$ trước biến động $\text{EBIT}$, hoặc cho $I, PD, T$ và $\text{EBIT}$ để tính $\text{DFL}$. Cảnh giác: nếu $PD = 0$ thì $T$ không xuất hiện trong công thức $\text{DFL}$; hễ có $PD > 0$ thì bắt buộc chia $PD$ cho $(1 - T)$.`
          },
          {
            label: "Độ lớn đòn bẩy tổng hợp (DTL)",
            latex: String.raw`\text{DTL} = \text{DOL} \times \text{DFL} = \frac{\%\Delta \text{EPS}}{\%\Delta \text{Sales}} = \frac{Q(P - VC)}{Q(P - VC) - FC - I - \frac{PD}{1 - T}}`,
            note: String.raw`Đo tác động cộng hưởng của cả $FC$ và $(I, PD)$ lên $\text{EPS}$ khi doanh thu đổi $1\%$.`,
            variables: [
              { symbol: String.raw`\text{DTL}`, meaning: "Độ lớn đòn bẩy tổng hợp (Degree of Total Leverage)" },
              { symbol: String.raw`\text{DOL}`, meaning: "Độ lớn đòn bẩy hoạt động tại sản lượng Q" },
              { symbol: String.raw`\text{DFL}`, meaning: "Độ lớn đòn bẩy tài chính tại mức EBIT tương ứng" },
              { symbol: String.raw`FC, I, PD`, meaning: "Định phí hoạt động, lãi vay và cổ tức ưu đãi" }
            ],
            meaning: String.raw`Doanh số đổi $1\%$ làm $\text{EBIT}$ đổi $\text{DOL}\%$, và sự thay đổi đó tiếp tục được nhân qua $\text{DFL}$ lần để ra biến động của $\text{EPS}$, nên độ lớn đòn bẩy tổng hợp là **tích** $\text{DOL} \times \text{DFL}$. Khi viết dưới dạng đầy đủ, tử số là tổng số dư đảm phí $Q(P - VC)$ còn mẫu số đã trừ trọn cả định phí hoạt động lẫn toàn bộ định phí tài chính quy đổi trước thuế.`,
            whenToUse: String.raw`Dùng để dự báo trực tiếp $\%\Delta \text{EPS} = \text{DTL} \times \%\Delta \text{Sales}$ hoặc tìm $\text{DTL}$ khi đề cho $\text{DOL}$ và $\text{DFL}$ (hoặc ngược lại: biết $\text{DTL}$ và $\text{DOL}$ để suy ra $\text{DFL} = \text{DTL} / \text{DOL}$).`
          },
          {
            label: "Điểm hòa vốn tài chính (Financial Breakeven Point)",
            latex: String.raw`\text{EBIT}_{\text{fin BE}} = I + \frac{PD}{1 - T}`,
            note: String.raw`Là mức $\text{EBIT}$ tại đó $\text{EPS} = 0$ (lợi nhuận hoạt động vừa đủ trả lãi vay và cổ tức ưu đãi quy đổi trước thuế).`,
            variables: [
              { symbol: String.raw`\text{EBIT}_{\text{fin BE}}`, meaning: "Mức EBIT hòa vốn tài chính (điểm cắt trục hoành trên đồ thị EBIT–EPS)" },
              { symbol: String.raw`I`, meaning: "Lãi vay cố định hàng năm" },
              { symbol: String.raw`PD`, meaning: "Cổ tức cổ phiếu ưu đãi hàng năm" },
              { symbol: String.raw`T`, meaning: "Thuế suất thuế TNDN" }
            ],
            meaning: String.raw`Đặt tử số của $\text{EPS} = \frac{(\text{EBIT} - I)(1 - T) - PD}{N} = 0$ rồi giải ra $\text{EBIT}$, ta được $\text{EBIT} - I = \frac{PD}{1 - T} \implies \text{EBIT}_{\text{fin BE}} = I + \frac{PD}{1 - T}$. Đây chính là mức $\text{EBIT}$ tối thiểu để trả hết nghĩa vụ tài chính cố định trước khi cổ đông thường bắt đầu có thu nhập dương.`,
            whenToUse: String.raw`Dùng khi đề hỏi mức $\text{EBIT}$ để $\text{EPS} = 0$ (hoặc tìm hoành độ giao điểm của đường EBIT–EPS với trục $\text{EBIT}$).`
          }
        ],
        table: {
          headers: ["Chỉ tiêu đòn bẩy", "Chi phí cố định tạo ra", "Ý nghĩa độ nhạy", "Điểm hòa vốn tương ứng"],
          rows: [
            ["**DOL**", String.raw`Định phí hoạt động ($FC$)`, String.raw`$\%\Delta \text{EBIT} \div \%\Delta \text{Sales}$`, String.raw`Hòa vốn kinh doanh: $Q_{BE} = \frac{FC}{P - VC}$ ($\text{EBIT} = 0$)`],
            ["**DFL**", String.raw`Chi phí tài chính cố định ($I, PD$)`, String.raw`$\%\Delta \text{EPS} \div \%\Delta \text{EBIT}$`, String.raw`Hòa vốn tài chính: $\text{EBIT} = I + \frac{PD}{1 - T}$ ($\text{EPS} = 0$)`],
            ["**DTL**", String.raw`Cả $FC$ và $(I, PD)$`, String.raw`$\text{DOL} \times \text{DFL} = \%\Delta \text{EPS} \div \%\Delta \text{Sales}$`, String.raw`Hòa vốn tổng thể ($\text{EPS} = 0$ theo sản lượng)`]
          ]
        }
      },
      {
        heading: "7.3 Phân tích EBIT–EPS & Các lý thuyết Cấu trúc vốn",
        intuition: String.raw`Phương pháp EBIT–EPS vẽ đường biểu diễn $\text{EPS}$ theo $\text{EBIT}$ cho các phương án tài trợ khác nhau: phương án dùng nhiều nợ hơn bắt đầu tại $\text{EBIT}_{\text{fin BE}}$ cao hơn nhưng có **độ dốc lớn hơn** (EPS cao hơn khi vượt điểm giao nhau, thấp hơn khi dưới điểm giao nhau). Tuy nhiên, **cấu trúc vốn tối ưu** là cấu trúc tối đa hóa **giá cổ phiếu / giá trị doanh nghiệp** và tối thiểu hóa **WACC**, chứ không đơn thuần là tối đa hóa EPS.`,
        bullets: [
          String.raw`**Công thức đường EBIT–EPS**: $\text{EPS} = \frac{(\text{EBIT} - I)(1 - T) - PD}{N}$, trong đó $N$ là số cổ phần thường đang lưu hành.`
        ],
        table: {
          headers: ["Lý thuyết cấu trúc vốn", "Cơ chế cốt lõi", "Dự báo về tỷ lệ nợ tối ưu"],
          rows: [
            ["**MM (Không thuế)**", "Rủi ro và dòng tiền tài sản không đổi", String.raw`Cấu trúc vốn **không liên quan** ($V_L = V_U$)`],
            ["**MM (Có thuế TNDN)**", String.raw`Lãi vay tạo lá chắn thuế vĩnh viễn ($T_C D$)`, "**100% nợ** tối đa hóa giá trị doanh nghiệp"],
            ["**Đánh đổi tĩnh** (*Static Trade-off*)", "Cân bằng **PV(Lá chắn thuế)** với **PV(Chi phí kiệt quệ tài chính)**", "Có **tỷ lệ nợ tối ưu nội sinh** nơi lợi ích thuế biên = chi phí kiệt quệ biên"],
            ["**Trật tự phân hạng** (*Pecking Order*)", "Thông tin bất cân xứng: phát hành cổ phiếu mới phát tín hiệu định giá quá cao", "Không có tỷ lệ mục tiêu; ưu tiên **(1) Nội bộ $\\rightarrow$ (2) Nợ $\\rightarrow$ (3) Cổ phiếu mới**"]
          ]
        }
      }
    ],
    examples: [
      {
        title: "Ví dụ 2: Điểm hòa vốn, DOL, DFL, DTL & Hòa vốn tài chính",
        prompt: String.raw`Một doanh nghiệp bán $Q = 5.000$ sản phẩm với giá $P = 50\text{ USD/sp}$, biến phí $VC = 30\text{ USD/sp}$, định phí hoạt động $FC = 60.000\text{ USD}$. Chi phí lãi vay hàng năm $I = 8.000\text{ USD}$, cổ tức ưu đãi $PD = 9.000\text{ USD}$, thuế suất $T = 25\%$. Tính $Q_{BE}$, $S_{BE}$, $\text{DOL}$, $\text{DFL}$, $\text{EBIT}_{\text{fin BE}}$, $\text{DTL}$ và kiểm chứng khi doanh số tăng $10\%$.`,
        steps: [
          String.raw`**Bước 1 — Hòa vốn kinh doanh**: $Q_{BE} = \frac{60{,}000}{50 - 30} = 3{,}000$ sản phẩm; $S_{BE} = 3{,}000 \times 50 = 150{,}000$ (150.000 USD).`,
          String.raw`**Bước 2 — EBIT hiện tại & DOL**: $\text{EBIT} = 5{,}000(50 - 30) - 60{,}000 = 100{,}000 - 60{,}000 = 40{,}000$ (40.000 USD). Khi đó $\text{DOL} = \frac{100{,}000}{40{,}000} = 2.50$.`,
          String.raw`**Bước 3 — Quy đổi $PD$ trước thuế, DFL & Hòa vốn tài chính**: $\frac{PD}{1 - T} = \frac{9{,}000}{1 - 0.25} = 12{,}000$ (12.000 USD). Suy ra $\text{DFL} = \frac{40{,}000}{40{,}000 - 8{,}000 - 12{,}000} = \frac{40{,}000}{20{,}000} = 2.00$, và $\text{EBIT}_{\text{fin BE}} = 8{,}000 + 12{,}000 = 20{,}000$ (20.000 USD).`,
          String.raw`**Bước 4 — DTL & Kiểm chứng**: $\text{DTL} = 2.50 \times 2.00 = 5.00$. Nếu sản lượng tăng $+10\%$ (lên $5.500$ sp), $\text{EBIT}$ tăng $2,50 \times 10\% = +25\%$ (từ 40.000 USD lên 50.000 USD), và lợi nhuận thuộc cổ đông thường tăng $5,00 \times 10\% = +50\%$ (từ $(40{,}000 - 8{,}000)(0.75) - 9{,}000 = 15.000\text{ USD}$ lên $(50{,}000 - 8{,}000)(0.75) - 9{,}000 = 22.500\text{ USD}$).`
        ],
        answer: String.raw`$Q_{BE} = 3.000$ sp; $S_{BE} = 150.000\text{ USD}$; $\text{DOL} = 2,50$; $\text{DFL} = 2,00$; $\text{EBIT}_{\text{fin BE}} = 20.000\text{ USD}$; $\text{DTL} = 5,00$.`
      }
    ],
    examTraps: [
      String.raw`**Quên quy đổi $\frac{PD}{1 - T}$**: Khi đề bài cho cổ tức ưu đãi $PD > 0$ và thuế suất $T > 0$, quên chia $PD$ cho $(1 - T)$ trong DFL, DTL hoặc $\text{EBIT}_{\text{fin BE}}$ là lỗi mất điểm số 1 ở kỳ thi UEH.`,
      String.raw`**DOL và DFL không cố định**: Đây là độ co giãn tại một mức sản lượng/EBIT cụ thể — chúng đạt mức cao nhất gần điểm hòa vốn và **giảm dần** khi $Q$ hoặc $\text{EBIT}$ tăng cao hơn.`,
      String.raw`**Nhân chứ không cộng**: $\text{DTL} = \text{DOL} \times \text{DFL}$, tuyệt đối không lấy $\text{DOL} + \text{DFL}$.`
    ],
    keyFormulas: [
      {
        name: "Điểm hòa vốn kinh doanh",
        latex: String.raw`Q_{BE} = \frac{FC}{P - VC}, \qquad S_{BE} = \frac{FC}{1 - VC/P}`,
        tip: "Điểm tại đó EBIT = 0."
      },
      {
        name: "DOL, DFL & DTL",
        latex: String.raw`\text{DOL} = \frac{Q(P-VC)}{\text{EBIT}}, \quad \text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - I - \frac{PD}{1-T}}, \quad \text{DTL} = \text{DOL} \times \text{DFL}`,
        tip: String.raw`Luôn nhớ nhân tử $\frac{1}{1 - T}$ cho cổ tức ưu đãi $PD$.`,
        variables: [
          { symbol: String.raw`\text{DOL}`, meaning: "Độ lớn đòn bẩy hoạt động (%ΔEBIT / %ΔDoanh thu)" },
          { symbol: String.raw`\text{DFL}`, meaning: "Độ lớn đòn bẩy tài chính (%ΔEPS / %ΔEBIT)" },
          { symbol: String.raw`\text{DTL}`, meaning: "Độ lớn đòn bẩy tổng hợp (%ΔEPS / %ΔDoanh thu)" },
          { symbol: String.raw`I, PD, T`, meaning: "Chi phí lãi vay, cổ tức ưu đãi và thuế suất TNDN" }
        ],
        meaning: String.raw`DOL đo tác động khuếch đại của định phí hoạt động ($FC$) lên $\text{EBIT}$; DFL đo tác động khuếch đại của định phí tài chính ($I$ và $\frac{PD}{1-T}$) lên $\text{EPS}$; nhân hai chỉ số thu được DTL — tác động cộng hưởng từ doanh thu lên $\text{EPS}$.`,
        whenToUse: String.raw`Dùng khi đánh giá độ nhạy của $\text{EBIT}$ và $\text{EPS}$ trước biến động doanh thu. Nhớ quy đổi cổ tức ưu đãi sang trước thuế $\frac{PD}{1 - T}$ (không nhân $(1-T)$ vào lãi vay $I$), và nhân $\text{DOL} \times \text{DFL}$ thay vì cộng.`
      },
      {
        name: "Điểm hòa vốn tài chính",
        latex: String.raw`\text{EBIT}_{\text{fin BE}} = I + \frac{PD}{1 - T}`,
        tip: "Điểm tại đó EPS = 0."
      }
    ]
  },
  {
    id: "ross-ch16",
    order: 8,
    block: "Khối 2: Tài trợ dài hạn, Đòn bẩy & Cấu trúc vốn",
    book: "Ross",
    chapterLabel: "Ross — Chương 16",
    title: "Cấu trúc vốn: Các khái niệm cơ bản",
    englishTitle: "Capital Structure: Basic Concepts",
    readMinutes: 15,
    summary: String.raw`Chương 16 của Ross nối tiếp Gitman Chương 13 bằng cách chuyển từ góc nhìn EPS sang góc nhìn định giá (Mô hình chiếc bánh & Đòn bẩy tự tạo), thiết lập các Định đề Modigliani–Miller (MM) khi không có thuế và khi có thuế TNDN.`,
    sections: [
      {
        heading: "8.1 Cầu nối quan trọng: Ross Chương 16 liên kết với Gitman Chương 13 như thế nào?",
        intuition: String.raw`**Điểm chuyển giao cốt lõi**: Gitman Chương 13 nhìn nợ vay qua lăng kính **báo cáo kết quả kinh doanh (EPS và DFL)**. Ross Chương 16 cảnh báo rằng **tối đa hóa EPS KHÔNG đồng nghĩa với tối đa hóa giá cổ phiếu!** Vì sao? Khi vay nợ, EPS kỳ vọng tăng lên, *nhưng* rủi ro của cổ đông cũng tăng theo khiến tỷ suất sinh lợi đòi hỏi $R_E$ tăng lên. Ross Chương 16 dùng lăng kính **định giá / không kinh doanh chênh lệch giá (Mô hình chiếc bánh)** để chỉ ra khi nào đòn bẩy thực sự tạo thêm giá trị ($V = D + E$) và khi nào chỉ chia lại cùng một chiếc bánh.`,
        bullets: [
          String.raw`**Mô hình chiếc bánh (Pie Model)**: Tổng giá trị doanh nghiệp $V = D + E$ được quyết định bởi dòng tiền từ tài sản thực (bên trái bảng cân đối kế toán); lựa chọn tài trợ (bên phải) chỉ cắt chiếc bánh giữa chủ nợ ($D$) và cổ đông ($E$).`
        ]
      },
      {
        heading: "8.2 Khuếch đại ROE/EPS & Điểm bàng quan EBIT–EPS",
        intuition: String.raw`Đòn bẩy tài chính giúp ROE và EPS tăng mạnh khi tỷ suất sinh lợi trên tài sản ($\text{ROA} = \text{EBIT}/V$) lớn hơn lãi suất vay $R_D$, nhưng sẽ làm ROE giảm sâu hơn khi $\text{ROA} < R_D$. Còn **Điểm bàng quan EBIT–EPS** ($\text{EBIT}^*$) là mức $\text{EBIT}$ mà hai phương án tài trợ cho cùng một $\text{EPS}$: trên $\text{EBIT}^*$, phương án nhiều nợ hơn cho EPS cao hơn; dưới $\text{EBIT}^*$, phương án ít nợ hơn có lợi về EPS hơn.`,
        table: {
          headers: ["Trạng thái kinh tế", "EBIT", "ROA (EBIT/V)", "Phương án U (100% Vốn CSH): ROE / EPS", "Phương án L (50% Nợ @ 8%): ROE / EPS", "Kết luận"],
          rows: [
            ["**Suy thoái**", "40.000 USD", String.raw`$4\%$ ($< R_D$)`, String.raw`$4\%$ / 0,40 USD`, String.raw`$0\%$ / 0,00 USD`, String.raw`Nợ **gây hại** khi $\text{ROA} < R_D$`],
            ["**Kỳ vọng**", "100.000 USD", String.raw`$10\%$ ($> R_D$)`, String.raw`$10\%$ / 1,00 USD`, String.raw`$12\%$ / 1,20 USD`, String.raw`Nợ **tăng ROE** khi $\text{ROA} > R_D$`],
            ["**Bùng nổ**", "160.000 USD", String.raw`$16\%$ ($> R_D$)`, String.raw`$16\%$ / 1,60 USD`, String.raw`$24\%$ / 2,40 USD`, "Lợi nhuận và rủi ro đều được khuếch đại"]
          ]
        },
        formulas: [
          {
            label: "Điểm bàng quan EBIT–EPS",
            latex: String.raw`\frac{(\text{EBIT}^* - I_A)(1 - T_C) - PD_A}{N_A} = \frac{(\text{EBIT}^* - I_B)(1 - T_C) - PD_B}{N_B}`,
            note: String.raw`Minh họa bảng trên: Tổng tài sản 1.000.000 USD, $T_C = 0$; Phương án U gồm 100.000 CP @ 10 USD; Phương án L gồm 500.000 USD nợ @ $8\%$ ($I = 40.000\text{ USD}$) + 50.000 CP. *Mẹo thi nhanh*: Nếu $PD_A = PD_B = 0$ và cùng thuế suất $T_C$, nhân tử $(1 - T_C)$ triệt tiêu ở hai vế nên $\text{EBIT}^*$ không phụ thuộc thuế suất!`,
            variables: [
              { symbol: String.raw`\text{EBIT}^*`, meaning: "Mức EBIT bàng quan mà hai phương án cho cùng EPS" },
              { symbol: String.raw`I_A, I_B`, meaning: "Chi phí lãi vay của Phương án A và Phương án B" },
              { symbol: String.raw`PD_A, PD_B`, meaning: "Cổ tức cổ phiếu ưu đãi của Phương án A và Phương án B" },
              { symbol: String.raw`N_A, N_B`, meaning: "Số cổ phần thường đang lưu hành sau tài trợ của mỗi phương án" },
              { symbol: String.raw`T_C`, meaning: "Thuế suất thuế thu nhập doanh nghiệp" }
            ],
            meaning: String.raw`Mỗi vế của phương trình chính là công thức $\text{EPS}$ của một phương án tài trợ. Phương án dùng nhiều nợ hơn có chi phí lãi vay $I$ cao hơn nhưng số cổ phần chia sẻ $N$ nhỏ hơn (vì không phải phát hành thêm CP hoặc mua lại bớt CP), tạo ra đường EPS dốc hơn. Giải phương trình cho $\text{EBIT}^*$ xác định đúng ngưỡng cắt nhau: trên $\text{EBIT}^*$ chọn phương án nhiều nợ cho EPS cao hơn, dưới $\text{EBIT}^*$ chọn phương án ít nợ hơn.`,
            whenToUse: String.raw`Dùng khi đề cho 2 phương án huy động vốn (ví dụ: 100% cổ phiếu vs. phát hành nợ + cổ phiếu) và hỏi mức $\text{EBIT}$ để hai phương án có cùng $\text{EPS}$. Nếu $PD = 0$, bỏ luôn $(1 - T_C)$ để giải cực nhanh.`
          }
        ]
      },
      {
        heading: String.raw`8.3 Đòn bẩy tự tạo (Homemade Leverage) & Định đề MM Không thuế ($T_C = 0$)`,
        intuition: String.raw`Trong thị trường vốn hoàn hảo, nhà đầu tư cá nhân có thể tự vay hoặc cho vay với cùng lãi suất $R_D$ như doanh nghiệp (**đòn bẩy tự tạo**). Vì tự tái tạo hoặc triệt tiêu đòn bẩy được, nhà đầu tư sẽ **không trả thêm tiền** cho doanh nghiệp chỉ vì doanh nghiệp vay hộ mình. Do đó, cắt chiếc bánh thế nào cũng không làm chiếc bánh to hơn ($V_L = V_U$), và mức tăng của $R_E$ vừa vặn triệt tiêu lợi thế lãi vay rẻ $R_D$ để $\text{WACC}$ giữ nguyên bằng $R_0$.`,
        bullets: [
          String.raw`**Kiểm chứng nhanh Đòn bẩy tự tạo (từ bảng trên)**: Thay vì bỏ 500 USD mua 50 cổ phiếu của công ty có đòn bẩy L, nhà đầu tư tự bỏ 500 USD vốn riêng + vay cá nhân 500 USD ở lãi suất $8\%$ (trả lãi 40 USD) để mua 100 cổ phiếu của công ty không nợ U (tổng 1.000 USD). Khi **Bùng nổ** ($\text{EPS}_U = 1{,}60\text{ USD}$): thu ròng $100 \times 1{,}60 - 40 = 120\text{ USD}$ trên 500 USD vốn tự có ($24\%$ ROE — khớp tuyệt đối 50 CP của L: $50 \times 2{,}40 = 120\text{ USD}$). Khi **Suy thoái** ($\text{EPS}_U = 0{,}40\text{ USD}$): thu ròng $100 \times 0{,}40 - 40 = 0\text{ USD}$ ($0\%$ ROE — khớp tuyệt đối L).`
        ],
        formulas: [
          {
            label: "Định đề MM I (Không thuế)",
            latex: String.raw`V_L = V_U = \frac{\text{EBIT}}{R_0}`,
            note: String.raw`Cấu trúc vốn không ảnh hưởng đến giá trị doanh nghiệp ($R_0$ là chi phí sử dụng vốn của doanh nghiệp không vay nợ).`,
            variables: [
              { symbol: String.raw`V_L`, meaning: "Tổng giá trị doanh nghiệp có vay nợ (Levered Firm = D + E)" },
              { symbol: String.raw`V_U`, meaning: "Tổng giá trị doanh nghiệp không vay nợ (Unlevered Firm)" },
              { symbol: String.raw`\text{EBIT}`, meaning: "Lợi nhuận hoạt động kỳ vọng mỗi năm (vĩnh viễn)" },
              { symbol: String.raw`R_0`, meaning: "Chi phí vốn cổ phần không vay nợ (tỷ suất sinh lợi đòi hỏi của tài sản)" }
            ],
            meaning: String.raw`Khi không có thuế và chi phí giao dịch, tổng dòng tiền tạo ra từ tài sản mỗi năm vẫn là $\text{EBIT}$ bất kể doanh nghiệp chia cho chủ nợ hay cổ đông theo tỷ lệ nào. Vì nhà đầu tư có thể tự vay/cho vay cá nhân (*đòn bẩy tự tạo*) để tái tạo cùng cấu trúc rủi ro, giá trị của công ty có nợ $V_L$ phải bằng đúng giá trị công ty không nợ $V_U$.`,
            whenToUse: String.raw`Dùng trong thế giới MM không có thuế ($T_C = 0$) để tính nhanh tổng giá trị doanh nghiệp từ $\text{EBIT}$ và $R_0$ (hoặc $\text{WACC}$), từ đó suy ra giá trị vốn chủ sở hữu $E = V_L - D$.`
          },
          {
            label: "Định đề MM II & WACC (Không thuế)",
            latex: String.raw`R_E = R_0 + \frac{D}{E}(R_0 - R_D), \qquad \text{WACC} = \frac{E}{V}R_E + \frac{D}{V}R_D = R_0`,
            note: String.raw`Nợ ưu tiên nhận dòng tiền an toàn trước nên phần còn lại cho cổ đông rủi ro hơn, đẩy $R_E$ tăng tuyến tính theo $D/E$ và giữ $\text{WACC}$ không đổi.`,
            variables: [
              { symbol: String.raw`R_E`, meaning: "Chi phí vốn chủ sở hữu có đòn bẩy (Cost of Levered Equity)" },
              { symbol: String.raw`R_0`, meaning: "Chi phí sử dụng vốn không vay nợ (= WACC trong thế giới không thuế)" },
              { symbol: String.raw`R_D`, meaning: "Chi phí nợ vay trước thuế (Cost of Debt)" },
              { symbol: String.raw`D / E`, meaning: "Tỷ số nợ trên vốn chủ sở hữu theo giá trị thị trường" }
            ],
            meaning: String.raw`Trọng số bình quân gia quyền của chi phí vốn tài sản luôn cố định bằng $R_0 = \frac{E}{D+E}R_E + \frac{D}{D+E}R_D$; biến đổi đại số phương trình này ra ngay $R_E = R_0 + \frac{D}{E}(R_0 - R_D)$. Điều này chứng minh rằng khi tăng nợ có chi phí rẻ $R_D < R_0$, phần rủi ro tài chính tăng thêm đẩy $R_E$ lên một lượng vừa khít để $\text{WACC}$ hoàn toàn không giảm.`,
            whenToUse: String.raw`Dùng khi biết $R_0, R_D, D/E$ để tìm $R_E$, hoặc đề cho $R_E$, $\text{WACC}$ (= $R_0$) và $D/E$ để giải ngược tìm lãi suất nợ $R_D$ trong bài toán không thuế.`
          },
          {
            label: String.raw`Mẹo UEH: Quy đổi tỷ trọng $D/E \leftrightarrow D/V$ và giải ngược $R_D$ (Không thuế)`,
            latex: String.raw`\frac{D}{V} = \frac{D/E}{1 + D/E}, \qquad \frac{D}{E} = \frac{D/V}{1 - D/V}, \qquad R_D = R_0 - \frac{E}{D}(R_E - R_0)`,
            note: String.raw`Cực kỳ hữu ích cho các câu trắc nghiệm UEH (như ngân hàng 240 câu): đề thường cho tỷ trọng nợ $D/V$ (ví dụ $40\%$) nhưng bắt tính $R_E$ (cần $D/E$), hoặc cho $R_E, \text{WACC}, D/E$ để tìm ngược $R_D$.`,
            variables: [
              { symbol: String.raw`D / V`, meaning: "Tỷ trọng nợ trên tổng giá trị doanh nghiệp (V = D + E)" },
              { symbol: String.raw`D / E`, meaning: "Tỷ số nợ trên vốn chủ sở hữu" },
              { symbol: String.raw`R_D`, meaning: "Lãi suất nợ vay giải ngược từ MM II không thuế" }
            ],
            meaning: String.raw`Vì $V = D + E$, chia cả tử và mẫu của $\frac{D}{D+E}$ cho $E$ sẽ ra $\frac{D/E}{1 + D/E}$ (ví dụ $D/E = 1 \implies D/V = 50\%$; $D/V = 40\% \implies D/E = 0.4/0.6 = 2/3$). Tương tự, chuyển vế công thức MM II không thuế $R_E - R_0 = \frac{D}{E}(R_0 - R_D)$ sẽ giải ngay ra $R_D = R_0 - \frac{E}{D}(R_E - R_0)$ (với $R_0 = \text{WACC}$).`,
            whenToUse: String.raw`Dùng ngay khi đề bài trộn lẫn giữa tỷ lệ $D/V$ và $D/E$, hoặc hỏi ngược chi phí nợ $R_D$ khi đã cho $R_E$, $\text{WACC}$ và đòn bẩy $D/E$ (với giả định không thuế).`
          }
        ]
      },
      {
        heading: String.raw`8.4 Định đề MM Có thuế TNDN ($T_C > 0$)`,
        intuition: String.raw`Khi có thuế TNDN, chi phí lãi vay được khấu trừ thuế giúp Nhà nước gánh hộ $T_C \cdot R_D \cdot D$ tiền thuế mỗi năm. Chiết khấu dòng lá chắn thuế vĩnh viễn này theo $R_D$ ta được $\text{PV(Lá chắn thuế)} = \frac{T_C R_D D}{R_D} = T_C D$. Chiếc bánh giá trị nay to thêm đúng bằng phần lá chắn thuế này, $R_E$ tăng chậm hơn nhờ hệ số $(1 - T_C)$, và $\text{WACC}$ giảm dần khi vay thêm nợ.`,
        formulas: [
          {
            label: "Định đề MM I (Có thuế TNDN)",
            latex: String.raw`V_L = V_U + T_C D \qquad \text{với } V_U = \frac{\text{EBIT}(1 - T_C)}{R_0}`,
            note: String.raw`Lưu ý bắt buộc nhân $\text{EBIT}$ với $(1 - T_C)$ khi tính $V_U$ trong môi trường có thuế.`,
            variables: [
              { symbol: String.raw`V_L`, meaning: "Giá trị doanh nghiệp có vay nợ khi có thuế TNDN" },
              { symbol: String.raw`V_U`, meaning: "Giá trị doanh nghiệp không vay nợ sau thuế" },
              { symbol: String.raw`T_C`, meaning: "Thuế suất thuế thu nhập doanh nghiệp" },
              { symbol: String.raw`D`, meaning: "Giá trị thị trường của nợ vay vĩnh viễn" },
              { symbol: String.raw`T_C D`, meaning: "Hiện giá lá chắn thuế từ lãi vay (PV of Interest Tax Shield)" }
            ],
            meaning: String.raw`Mỗi năm doanh nghiệp trả lãi $R_D D$ và được khấu trừ thuế nên tiết kiệm $T_C R_D D$ tiền thuế; vì dòng tiết kiệm thuế này có rủi ro tương đương nợ vay, chiết khấu vĩnh viễn theo $R_D$ cho giá trị đúng bằng $\frac{T_C R_D D}{R_D} = T_C D$. Do đó, tổng chiếc bánh giá trị của công ty có nợ lớn hơn công ty không nợ đúng bằng $T_C D$ (phần giảm được từ thuế nộp cho Nhà nước).`,
            whenToUse: String.raw`Dùng khi có thuế suất TNDN $T_C > 0$ và nợ vay vĩnh viễn $D$. Luôn tính $V_U = \frac{\text{EBIT}(1 - T_C)}{R_0}$ trước rồi mới cộng thêm $T_C D$ để ra $V_L$.`
          },
          {
            label: "Định đề MM II (Có thuế TNDN)",
            latex: String.raw`R_E = R_0 + \frac{D}{E}(1 - T_C)(R_0 - R_D)`,
            note: String.raw`Lá chắn thuế hấp thụ bớt rủi ro nên độ dốc của $R_E$ giảm đi theo nhân tử $(1 - T_C)$.`,
            variables: [
              { symbol: String.raw`R_E`, meaning: "Chi phí vốn chủ sở hữu có đòn bẩy (khi có thuế TNDN)" },
              { symbol: String.raw`R_0`, meaning: "Chi phí sử dụng vốn không vay nợ" },
              { symbol: String.raw`R_D`, meaning: "Chi phí nợ vay trước thuế" },
              { symbol: String.raw`D / E`, meaning: "Tỷ số nợ trên vốn chủ sở hữu theo giá trị thị trường (E = V_L - D)" },
              { symbol: String.raw`T_C`, meaning: "Thuế suất thuế TNDN" }
            ],
            meaning: String.raw`Từ cân bằng giá trị $V_L = V_U + T_C D = D + E$, dòng tiền sau thuế của tài sản $V_U$ cộng dòng tiền lá chắn thuế $T_C D$ phải bằng tổng thu nhập chia cho chủ nợ và cổ đông. Vì Nhà nước gián tiếp chia sẻ tỷ lệ $T_C$ rủi ro thông qua lá chắn thuế, rủi ro còn lại đổ lên vốn chủ sở hữu bị giảm bớt theo hệ số $(1 - T_C)$ — khiến $R_E$ vẫn tăng theo $D/E$ nhưng **chậm hơn** so với trường hợp không thuế.`,
            whenToUse: String.raw`Dùng khi tính $R_E$ trong bài toán có thuế $T_C > 0$. Chú ý: phải dùng $E = V_L - D$ (tức $E$ đã bao gồm phần giá trị tăng thêm $T_C D$) và đừng quên nhân tử $(1 - T_C)$!`
          },
          {
            label: "WACC có lá chắn thuế",
            latex: String.raw`\text{WACC} = \frac{E}{V_L}R_E + \frac{D}{V_L}R_D(1 - T_C) = R_0\left(1 - \frac{T_C D}{V_L}\right)`,
            note: String.raw`Vì chi phí nợ sau thuế là $R_D(1 - T_C)$, $\text{WACC}$ giảm liên tục khi tăng tỷ trọng nợ.`,
            variables: [
              { symbol: String.raw`\text{WACC}`, meaning: "Chi phí sử dụng vốn bình quân gia quyền sau thuế" },
              { symbol: String.raw`E / V_L, D / V_L`, meaning: "Trọng số thị trường của Vốn CSH và Nợ trên tổng giá trị V_L" },
              { symbol: String.raw`R_D(1 - T_C)`, meaning: "Chi phí nợ vay sau thuế" },
              { symbol: String.raw`T_C`, meaning: "Thuế suất thuế TNDN" }
            ],
            meaning: String.raw`Vì lãi vay tạo lá chắn thuế nên chi phí thực của nợ là $R_D(1 - T_C)$ thay vì $R_D$, đồng thời $R_E$ tăng chậm hơn nhờ $(1 - T_C)$, kết quả là $\text{WACC}$ giảm xuống thấp hơn $R_0$ mỗi khi vay thêm nợ. Công thức rút gọn $R_0\left(1 - \frac{T_C D}{V_L}\right)$ cho phép tính ngay $\text{WACC}$ mà không cần tính qua $R_E$, và kiểm chứng $\frac{\text{EBIT}(1 - T_C)}{\text{WACC}} = V_L$.`,
            whenToUse: String.raw`Dùng để tính $\text{WACC}$ khi có $E, D, V_L, R_E, R_D, T_C$, hoặc dùng công thức rút gọn $R_0\left(1 - \frac{T_C D}{V_L}\right)$ khi đề không cho trực tiếp $R_E$ và $R_D$.`
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 3: Điểm bàng quan EBIT–EPS",
        prompt: String.raw`Công ty có $100.000$ cổ phần giao dịch ở mức 25 USD/CP (tổng giá trị 2.500.000 USD). **Phương án A (100% Vốn CSH)**: $N_A = 100.000$ CP, $I_A = 0$. **Phương án B (Dùng đòn bẩy)**: Vay 1.000.000 USD lãi suất $8\%$ ($I_B = 80.000\text{ USD}$) để mua lại $1.000.000 \div 25 = 40.000$ CP, còn lại $N_B = 60.000$ CP. Thuế suất $T_C = 20\%$, $PD = 0$. Tìm $\text{EBIT}^*$.`,
        steps: [
          String.raw`Thiết lập phương trình cân bằng EPS: $\frac{(\text{EBIT}^* - 0)(1 - 0.20)}{100{,}000} = \frac{(\text{EBIT}^* - 80{,}000)(1 - 0.20)}{60{,}000}$.`,
          String.raw`Triệt tiêu $(1 - 0.20)$ ở cả hai vế và nhân chéo: $0.6\,\text{EBIT}^* = \text{EBIT}^* - 80{,}000 \implies 0.4\,\text{EBIT}^* = 80{,}000 \implies \text{EBIT}^* = 200{,}000$ (200.000 USD).`,
          String.raw`*Kiểm chứng tại $\text{EBIT}^* = 200.000\text{ USD}$*: $\text{EPS}_A = \frac{200{,}000 \times 0.80}{100{,}000} = 1{,}60\text{ USD}$ và $\text{EPS}_B = \frac{(200{,}000 - 80{,}000) \times 0.80}{60{,}000} = 1{,}60\text{ USD}$.`
        ],
        answer: String.raw`Điểm bàng quan là **$\text{EBIT}^* = 200.000\text{ USD}$** ($\text{EPS}^* = 1{,}60\text{ USD}$). Nếu $\text{EBIT}$ kỳ vọng $> 200.000\text{ USD}$, Phương án B cho EPS cao hơn.`
      },
      {
        title: "Ví dụ 4: Định đề MM Không thuế vs. Có thuế TNDN",
        prompt: String.raw`Một doanh nghiệp có $\text{EBIT}$ vĩnh viễn 240.000 USD/năm, chi phí vốn không vay nợ $R_0 = 12\%$, lãi suất nợ $R_D = 8\%$, nợ vay vĩnh viễn $D = 1.000.000\text{ USD}$. Hãy tính $V_U$, $V_L$, $E$, $R_E$ và $\text{WACC}$ trong hai trường hợp: (a) Không thuế $T_C = 0\%$ và (b) Có thuế TNDN $T_C = 20\%$.`,
        steps: [
          String.raw`**(a) Không thuế ($T_C = 0\%$)**: $V_U = \frac{240{,}000}{0.12} = 2{,}000{,}000$ (2.000.000 USD) $\implies V_L = V_U = 2.000.000\text{ USD}$, do đó $E = V_L - D = 1.000.000\text{ USD}$.`,
          String.raw`Áp dụng MM II: $R_E = 12\% + \frac{1{,}000{,}000}{1{,}000{,}000}(12\% - 8\%) = 16.00\%$; $\text{WACC} = \frac{1{,}000{,}000}{2{,}000{,}000}(16\%) + \frac{1{,}000{,}000}{2{,}000{,}000}(8\%) = 12.00\% = R_0$.`,
          String.raw`**(b) Có thuế TNDN ($T_C = 20\%$)**: $V_U = \frac{240{,}000(1 - 0.20)}{0.12} = \frac{192{,}000}{0.12} = 1{,}600{,}000$ (1.600.000 USD).`,
          String.raw`Hiện giá lá chắn thuế $= T_C D = 0.20 \times 1{,}000{,}000 = 200{,}000$ (200.000 USD) $\implies V_L = 1{,}600{,}000 + 200{,}000 = 1.800.000\text{ USD}$, và vốn CSH $E = V_L - D = 800.000\text{ USD}$.`,
          String.raw`Áp dụng MM II có thuế: $R_E = 12\% + \frac{1{,}000{,}000}{800{,}000}(1 - 0.20)(12\% - 8\%) = 12\% + 1.25(0.80)(4\%) = 16.00\%$.`,
          String.raw`Tính lại $\text{WACC} = \frac{800{,}000}{1{,}800{,}000}(16\%) + \frac{1{,}000{,}000}{1{,}800{,}000}(8\%)(0.80) = 7.11\% + 3.56\% = 10.67\% < 12\%$.`
        ],
        answer: String.raw`**Không thuế**: $V_L = 2.000.000\text{ USD}$, $E = 1.000.000\text{ USD}$, $R_E = 16,00\%$, $\text{WACC} = 12,00\%$. **Có thuế ($20\%$)**: $V_U = 1.600.000\text{ USD}$, $V_L = 1.800.000\text{ USD}$, $E = 800.000\text{ USD}$, $R_E = 16,00\%$, $\text{WACC} = 10,67\%$.`
      }
    ],
    examTraps: [
      String.raw`**Bẫy tính $V_U$ khi có thuế**: Bắt buộc phải lấy $\text{EBIT}(1 - T_C)$ chia cho $R_0$; nếu quên $(1 - T_C)$ thì toàn bộ $V_L$, $E$, $R_E$ và $\text{WACC}$ đều sai dây chuyền.`,
      String.raw`**Nhầm tỷ số $D/E$ và $D/V_L$**: MM II dùng tỷ số **Nợ/Vốn CSH ($D/E$)**, trong khi công thức WACC dùng **trọng số theo tổng giá trị ($D/V_L$ và $E/V_L$)**.`,
      String.raw`**Cực trị dưới MM có thuế thuần túy**: Nếu bỏ qua chi phí kiệt quệ tài chính, mô hình MM có thuế hàm ý **100% nợ** sẽ tối đa hóa $V_L$ và tối thiểu hóa $\text{WACC}$.`
    ],
    keyFormulas: [
      {
        name: "Điểm bàng quan EBIT–EPS",
        latex: String.raw`\frac{(\text{EBIT}^* - I_A)(1 - T_C) - PD_A}{N_A} = \frac{(\text{EBIT}^* - I_B)(1 - T_C) - PD_B}{N_B}`,
        tip: String.raw`Nếu $PD = 0$ và cùng thuế suất $T_C$ thì $(1 - T_C)$ rút gọn hết.`
      },
      {
        name: "MM I & II (Không thuế)",
        latex: String.raw`V_L = V_U = \frac{\text{EBIT}}{R_0}, \qquad R_E = R_0 + \frac{D}{E}(R_0 - R_D)`,
        tip: String.raw`WACC luôn không đổi và bằng $R_0$.`
      },
      {
        name: "MM I & II (Có thuế TNDN)",
        latex: String.raw`V_L = V_U + T_C D, \qquad R_E = R_0 + \frac{D}{E}(1 - T_C)(R_0 - R_D)`,
        tip: String.raw`Nhớ $V_U = \frac{\text{EBIT}(1 - T_C)}{R_0}$ và WACC giảm khi $D$ tăng.`
      },
      {
        name: "WACC có lá chắn thuế",
        latex: String.raw`\text{WACC} = \frac{E}{V_L}R_E + \frac{D}{V_L}R_D(1 - T_C) = R_0\left(1 - \frac{T_C D}{V_L}\right)`,
        tip: "Hai cách tính phải cho kết quả trùng khớp nhau."
      }
    ]
  },
  {
    id: "ross-ch19",
    order: 9,
    block: "Khối 3: Chính sách Cổ tức",
    book: "Ross",
    chapterLabel: "Ross — Chương 19",
    title: "Cổ tức và các hình thức chi trả khác",
    englishTitle: "Dividends and Other Payouts",
    readMinutes: 12,
    summary: String.raw`Chương 19 trình bày quy trình trả cổ tức tiền mặt với 4 mốc ngày quan trọng, mức điều chỉnh giá ngày không hưởng quyền, lý thuyết cổ tức không liên quan của MM, so sánh mua lại cổ phiếu quỹ với cổ tức tiền mặt, các yếu tố thực tế và cổ tức bằng cổ phiếu / chia tách cổ phiếu.`,
    sections: [
      {
        heading: "9.1 Cổ tức tiền mặt & 4 Mốc ngày quan trọng",
        intuition: String.raw`Doanh nghiệp chi trả tiền mặt thông qua cổ tức định kỳ (*regular cash dividends*), cổ tức đặc biệt (*extra/special dividends*) hoặc cổ tức thanh lý (*liquidating dividends* — hoàn trả vốn góp). Quy trình chi trả đi qua 4 mốc ngày cố định để xác định chính xác ai là người nhận cổ tức.`,
        table: {
          headers: ["Thứ tự", "Mốc ngày quan trọng", "Sự kiện diễn ra", "Ai được hưởng cổ tức?"],
          rows: [
            ["**1**", "**Ngày công bố** (*Declaration Date*)", "HĐQT thông qua mức cổ tức; trở thành nghĩa vụ nợ phải trả", "Chưa chốt"],
            ["**2**", "**Ngày giao dịch không hưởng quyền** (*Ex-Dividend Date*)", "Đặt trước Ngày chốt danh sách 1 ngày làm việc (giáo trình Ross cổ điển: 1–2 ngày)", String.raw`Mua **trước** ngày này $\rightarrow$ người mua hưởng $D$; mua **từ ngày này trở đi** $\rightarrow$ người bán giữ $D$`],
            ["**3**", "**Ngày chốt danh sách** (*Date of Record*)", "Công ty lập danh sách cổ đông sở hữu cổ phần trên sổ sách", "Cổ đông có tên trong danh sách tại ngày này"],
            ["**4**", "**Ngày thanh toán** (*Date of Payment*)", "Tiền cổ tức được chuyển khoản/chi trả cho cổ đông", "Các cổ đông đã chốt tại Bước 3"]
          ]
        }
      },
      {
        heading: "9.2 Giá điều chỉnh tại ngày không hưởng quyền (Ex-Dividend Price Drop)",
        intuition: String.raw`Vào ngày giao dịch không hưởng quyền, người mua mới không còn được nhận khoản cổ tức $D$ sắp trả, nên giá cổ phiếu lập tức giảm xuống đúng bằng giá trị sau thuế của cổ tức $D$ quy đổi tương đối so với thuế lãi vốn.`,
        formulas: [
          {
            label: "Mức giảm giá ngày không hưởng quyền",
            latex: String.raw`\Delta P = P_{\text{cum}} - P_{\text{ex}} = D \cdot \frac{1 - T_D}{1 - T_{CG}} \qquad \left(\text{Nếu không có thuế cá nhân: } P_{\text{ex}} = P_{\text{cum}} - D\right)`,
            note: String.raw`$T_D$ là thuế suất thuế cổ tức cá nhân, $T_{CG}$ là thuế suất lãi vốn. Nếu $T_D > T_{CG}$, giá giảm **ít hơn** $D$.`,
            variables: [
              { symbol: String.raw`\Delta P`, meaning: "Mức sụt giảm thị giá cổ phiếu ngay tại ngày giao dịch không hưởng quyền" },
              { symbol: String.raw`P_{\text{cum}}`, meaning: "Giá cổ phiếu ngay trước ngày không hưởng quyền (có hưởng cổ tức)" },
              { symbol: String.raw`P_{\text{ex}}`, meaning: "Giá cổ phiếu tại ngày giao dịch không hưởng quyền" },
              { symbol: String.raw`D`, meaning: "Cổ tức tiền mặt trên mỗi cổ phần" },
              { symbol: String.raw`T_D, T_{CG}`, meaning: "Thuế suất cá nhân đánh trên cổ tức và trên lãi vốn (capital gains)" }
            ],
            meaning: String.raw`Ở trạng thái cân bằng không có cơ hội kinh doanh chênh lệch giá, một nhà đầu tư biên phải bàng quan giữa việc (1) bán cổ phiếu trước ngày không hưởng quyền để nhận lãi vốn $(P_{\text{cum}} - P_{\text{ex}})(1 - T_{CG})$ hay (2) giữ qua ngày không hưởng quyền để hưởng cổ tức sau thuế $D(1 - T_D)$. Cân bằng hai mức thu nhập sau thuế này cho $\Delta P(1 - T_{CG}) = D(1 - T_D) \implies \Delta P = D\frac{1 - T_D}{1 - T_{CG}}$.`,
            whenToUse: String.raw`Dùng khi đề cho giá $P_{\text{cum}}$ (hoặc $P_0$), cổ tức $D$ và hỏi giá điều chỉnh $P_{\text{ex}}$ vào ngày không hưởng quyền. Nếu đề không nhắc tới thuế cá nhân (hoặc $T_D = T_{CG}$), giá giảm đúng bằng $D$.`
          }
        ]
      },
      {
        heading: "9.3 Lý thuyết MM Cổ tức không liên quan & Mua lại cổ phiếu quỹ",
        intuition: String.raw`Trong thị trường hoàn hảo (không thuế, không chi phí phát hành), chính sách cổ tức không ảnh hưởng đến giá trị công ty hay tài sản cổ đông: ai cần tiền mặt có thể bán bớt cổ phiếu, ai không cần có thể dùng cổ tức mua thêm cổ phiếu (**cổ tức tự tạo** — *homemade dividends*). Tương tự, **mua lại cổ phiếu quỹ** (*share repurchase*) và **chia cổ tức tiền mặt** tạo ra tổng tài sản cổ đông **giống hệt nhau** trong thị trường không ma sát.`,
        bullets: [
          String.raw`**Cổ tức tiền mặt**: Giá cổ phiếu giảm xuống $P_{\text{ex}} = P_0 - D$; số lượng cổ phiếu giữ nguyên.`,
          String.raw`**Mua lại cổ phiếu quỹ**: Công ty dùng tiền mặt dư thừa mua lại cổ phiếu tại giá $P_0$, làm số cổ phiếu lưu hành giảm đi nên giá cổ phiếu giữ nguyên ở $P_0$ còn **EPS tăng lên** (cùng lợi nhuận chia cho ít cổ phiếu hơn). Lưu ý: EPS tăng do mua lại cổ phiếu **không** tự tạo thêm tài sản trong thị trường hoàn hảo!`,
          String.raw`**Tác động lên Bảng cân đối & Các tỷ số tài chính (Dạng câu hỏi phổ biến tại UEH)**: Khi dùng tiền mặt mua lại cổ phiếu quỹ: **(1) Tổng tài sản giảm** (tiền mặt giảm), **(2) Vốn chủ sở hữu giảm** (cổ phiếu quỹ tăng), **(3) EPS tăng** (số lượng cổ phần lưu hành giảm), và **(4) Tỷ số $P/E = \frac{P}{\text{EPS}}$ có xu hướng giảm** nếu thị giá $P$ giữ nguyên không đổi (trong khi một số đáp án trắc nghiệm UEH kinh điển chỉ xét trực tiếp 3 tác động đầu lên tài sản, vốn CSH và EPS).`
        ]
      },
      {
        heading: "9.4 Các yếu tố thực tế, Cổ tức bằng cổ phiếu & Chia tách cổ phiếu",
        intuition: String.raw`Trong thực tế, thuế, chi phí phát hành, hiệu ứng tín hiệu và chi phí đại diện khiến chính sách cổ tức có tác động đến giá cổ phiếu. Riêng **cổ tức bằng cổ phiếu** và **chia tách cổ phiếu** không hề làm tiền ra hay vào công ty — giống như cắt cùng một chiếc bánh pizza thành nhiều miếng nhỏ hơn.`,
        bullets: [
          String.raw`**Thuế cá nhân (Taxes)**: Khi $T_D > T_{CG}$ (hoặc thuế lãi vốn được hoãn đến lúc bán), nhà đầu tư chuộng **mua lại cổ phiếu** hoặc chia cổ tức thấp.`,
          String.raw`**Chi phí phát hành (Flotation costs)**: Phải phát hành cổ phiếu mới để bù tiền trả cổ tức rất tốn kém, nên doanh nghiệp có nhiều dự án tốt thường giữ cổ tức thấp.`,
          String.raw`**Hiệu ứng tín hiệu (Signaling / Information content)**: Nhà quản trị rất ngại cắt giảm cổ tức; việc tăng cổ tức phát tín hiệu tự tin vào dòng tiền tương lai, giúp giá cổ phiếu tăng.`,
          String.raw`**Hiệu ứng nhóm khách hàng (Clientele effect)**: Nhà đầu tư chịu thuế cao chọn cổ phiếu tăng trưởng ít cổ tức; nhà đầu tư miễn thuế/cần thu nhập chọn cổ phiếu cổ tức cao.`,
          String.raw`**Chi phí đại diện / Dòng tiền tự do (Agency costs)**: Trả cổ tức rút bớt tiền mặt dư thừa để nhà quản trị không lãng phí vào các dự án kém hiệu quả.`,
          String.raw`**Khác biệt kế toán giữa Cổ tức cổ phiếu & Chia tách**: **Cổ tức cổ phiếu** chuyển giá trị từ *Lợi nhuận giữ lại* sang *Vốn cổ phần (mệnh giá) & Thặng dư vốn*; **Chia tách cổ phiếu** giảm mệnh giá trên mỗi cổ phần và giữ nguyên *Lợi nhuận giữ lại*. **Gộp cổ phiếu** (*reverse split*, ví dụ 1 đổi 4) làm giảm số cổ phiếu và tăng thị giá tương ứng (thường để tránh hủy niêm yết).`
        ],
        formulas: [
          {
            label: "Điều chỉnh số cổ phiếu, thị giá & EPS khi trả cổ tức CP / chia tách (tỷ lệ tăng thêm s)",
            latex: String.raw`N_{\text{new}} = N_{\text{old}}(1 + s), \qquad P_{\text{new}} = \frac{P_{\text{old}}}{1 + s}, \qquad \text{EPS}_{\text{new}} = \frac{\text{EPS}_{\text{old}}}{1 + s}`,
            note: String.raw`Ví dụ: cổ tức bằng cổ phiếu $20\%$ có $s = 0.20$ (hệ số $1.20$); chia tách 3-for-1 có $1 + s = 3$. Tổng giá trị vốn hóa và tỷ lệ P/E không đổi.`,
            variables: [
              { symbol: String.raw`N_{\text{old}}, N_{\text{new}}`, meaning: "Số cổ phần đang lưu hành trước và sau khi chia cổ tức cổ phiếu / chia tách" },
              { symbol: String.raw`P_{\text{old}}, P_{\text{new}}`, meaning: "Thị giá mỗi cổ phần trước và sau điều chỉnh" },
              { symbol: String.raw`\text{EPS}_{\text{old}}, \text{EPS}_{\text{new}}`, meaning: "Thu nhập trên mỗi cổ phần trước và sau điều chỉnh" },
              { symbol: String.raw`s`, meaning: "Tỷ lệ cổ phần tăng thêm (ví dụ cổ tức CP 20% thì s = 0,20; tách 2-for-1 thì 1 + s = 2)" }
            ],
            meaning: String.raw`Cả trả cổ tức bằng cổ phiếu lẫn chia tách cổ phiếu đều không làm thay đổi tài sản hay dòng tiền của doanh nghiệp, nên tổng vốn hóa thị trường $N_{\text{new}} \times P_{\text{new}} = N_{\text{old}} \times P_{\text{old}}$ và tổng lợi nhuận ròng giữ nguyên tuyệt đối. Khi số lượng cổ phần tăng thêm hệ số $(1 + s)$, cả giá cổ phiếu lẫn $\text{EPS}$ bắt buộc phải giảm tỷ lệ nghịch đúng bằng $\frac{1}{1 + s}$.`,
            whenToUse: String.raw`Dùng khi đề cho tỷ lệ cổ tức bằng cổ phiếu ($s\%$), chia tách cổ phiếu ($a\text{-for-}b \implies 1 + s = a/b$), hoặc gộp cổ phiếu ngược ($1\text{-for-}k \implies 1 + s = 1/k$).`
          }
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 5: Giá ngày không hưởng quyền & Mua lại cổ phiếu vs. Cổ tức tiền mặt",
        prompt: String.raw`**Phần A**: Cổ phiếu giao dịch có quyền hưởng cổ tức ở mức $P_{\text{cum}} = 50\text{ USD}$, công bố cổ tức $D = 1{,}70\text{ USD}$. Tính $P_{\text{ex}}$ khi (1) không có thuế và (2) thuế cổ tức $T_D = 25\%$, thuế lãi vốn $T_{CG} = 15\%$. **Phần B**: Doanh nghiệp có tổng giá trị 1.000.000 USD (gồm 200.000 USD tiền mặt dư thừa), $40.000$ CP ($P_0 = 25\text{ USD}$), lợi nhuận ròng 80.000 USD ($\text{EPS}_0 = 2{,}00\text{ USD}$). So sánh việc dùng 200.000 USD để trả cổ tức tiền mặt với mua lại cổ phiếu đối với cổ đông nắm $100$ CP.`,
        steps: [
          String.raw`**Phần A (1) Không thuế**: $P_{\text{ex}} = 50 - 1.70 = 48.30$ (48,30 USD).`,
          String.raw`**Phần A (2) Có thuế ($T_D = 25\%$, $T_{CG} = 15\%$)**: $P_{\text{ex}} = 50 - 1.70 \times \frac{1 - 0.25}{1 - 0.15} = 50 - 1.70 \times \frac{0.75}{0.85} = 50 - 1.50 = 48.50$ (48,50 USD).`,
          String.raw`**Phần B — Phương án 1 (Cổ tức tiền mặt)**: $D = \frac{200{,}000}{40{,}000} = 5.00\text{ USD/CP} \implies P_{\text{ex}} = 25 - 5 = 20\text{ USD}$. Cổ đông giữ $100$ CP có $2.000\text{ USD}$ cổ phiếu $+ 500\text{ USD}$ tiền mặt $= 2.500\text{ USD}$.`,
          String.raw`**Phần B — Phương án 2 (Mua lại cổ phiếu)**: Công ty mua lại $\frac{200{,}000}{25} = 8{,}000$ CP, còn $32{,}000$ CP và giá trị 800.000 USD $\implies P_{\text{new}} = \frac{800{,}000}{32{,}000} = 25\text{ USD}$ và $\text{EPS}_{\text{new}} = \frac{80{,}000}{32{,}000} = 2.50$ (2,50 USD). Cổ đông có $100 \times 25 = 2.500\text{ USD}$ cổ phiếu (hoặc tự bán 20 CP lấy 500 USD tiền mặt + giữ 80 CP trị giá 2.000 USD).`
        ],
        answer: String.raw`Phần A: $P_{\text{ex}} = 48,30\text{ USD}$ (không thuế) và $48,50\text{ USD}$ (có thuế). Phần B: Tổng tài sản cổ đông đều bằng **2.500 USD** ở cả hai phương án, dù EPS sau mua lại tăng lên **2,50 USD**.`
      },
      {
        title: "Ví dụ 6: Cổ tức bằng cổ phiếu, Chia tách & Gộp cổ phiếu",
        prompt: String.raw`Một công ty có $100.000$ cổ phần đang lưu hành, thị giá $P_0 = 60\text{ USD}$ và $\text{EPS}_0 = 6{,}00\text{ USD}$. Xác định số cổ phiếu, thị giá và EPS mới sau: (a) Cổ tức bằng cổ phiếu $20\%$; (b) Chia tách 3-for-1; (c) Gộp cổ phiếu 1-for-4.`,
        steps: [
          String.raw`**(a) Cổ tức cổ phiếu $20\%$ ($s = 0.20$)**: $N_{\text{new}} = 100{,}000 \times 1.20 = 120{,}000$ CP; $P_{\text{new}} = \frac{60}{1.20} = 50\text{ USD}$; $\text{EPS}_{\text{new}} = \frac{6.00}{1.20} = 5.00\text{ USD}$.`,
          String.raw`**(b) Chia tách 3-for-1 ($1 + s = 3$)**: $N_{\text{new}} = 100{,}000 \times 3 = 300{,}000$ CP; $P_{\text{new}} = \frac{60}{3} = 20\text{ USD}$; $\text{EPS}_{\text{new}} = \frac{6.00}{3} = 2.00\text{ USD}$.`,
          String.raw`**(c) Gộp cổ phiếu 1-for-4 (nhân giá & EPS cho 4, chia số CP cho 4)**: $N_{\text{new}} = \frac{100{,}000}{4} = 25{,}000$ CP; $P_{\text{new}} = 60 \times 4 = 240\text{ USD}$; $\text{EPS}_{\text{new}} = 6.00 \times 4 = 24.00\text{ USD}$.`
        ],
        answer: String.raw`(a) $120.000$ CP @ $50\text{ USD}$, $\text{EPS} = 5,00\text{ USD}$; (b) $300.000$ CP @ $20\text{ USD}$, $\text{EPS} = 2,00\text{ USD}$; (c) $25.000$ CP @ $240\text{ USD}$, $\text{EPS} = 24,00\text{ USD}$.`
      }
    ],
    examTraps: [
      String.raw`**Bẫy mua đúng Ngày giao dịch không hưởng quyền**: Mua cổ phiếu **vào đúng** ngày không hưởng quyền (*ex-dividend date*) sẽ **KHÔNG** được nhận cổ tức; phải mua *trước* ngày đó.`,
      String.raw`**Cổ tức bằng cổ phiếu vs. Cổ tức tiền mặt**: Cổ tức bằng cổ phiếu **không** làm giảm tiền mặt hay giá trị công ty, và **không** làm thay đổi tỷ lệ sở hữu hay tài sản của cổ đông.`,
      String.raw`**Phép tính gộp cổ phiếu (Reverse split 1-for-k)**: **Nhân** giá cũ và EPS cũ với $k$, đồng thời **chia** số lượng cổ phiếu cho $k$.`
    ],
    keyFormulas: [
      {
        name: "Giá điều chỉnh ngày không hưởng quyền",
        latex: String.raw`\Delta P = P_{\text{cum}} - P_{\text{ex}} = D \cdot \frac{1 - T_D}{1 - T_{CG}}`,
        tip: "Khi miễn thuế cá nhân, giá giảm đúng bằng D."
      },
      {
        name: "Điều chỉnh chia tách / cổ tức cổ phiếu",
        latex: String.raw`N_{\text{new}} = N_{\text{old}}(1 + s), \qquad P_{\text{new}} = \frac{P_{\text{old}}}{1 + s}, \qquad \text{EPS}_{\text{new}} = \frac{\text{EPS}_{\text{old}}}{1 + s}`,
        tip: String.raw`Với gộp cổ phiếu $1\text{-for-}k$ thì thay $(1+s)$ bằng $1/k$.`
      }
    ]
  }
);
