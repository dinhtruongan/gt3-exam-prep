window.GT3_DATA = {
  theoryCards: [
    {
      title: "1. Tích phân 2 lớp & Tọa độ cực (Câu 1)",
      tag: "Câu 1a & 1b",
      html: `
        <p><strong>Đổi thứ tự tích phân (Fubini):</strong> Phác họa miền $D$ từ các bất đẳng thức cận cũ, chiếu sang trục còn lại để viết cận mới.</p>
        <div class="formula-box">
          $$\\iint_D f(x,y)\\,dx\\,dy = \\int_a^b \\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx = \\int_c^d \\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\,dy$$
        </div>
        <p><strong>Đổi biến tọa độ cực:</strong> $x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; x^2+y^2=r^2$.</p>
        <div class="formula-box">
          $$dx\\,dy = r\\,dr\\,d\\theta, \\qquad V = \\iint_D \\big(z_{\\text{trên}} - z_{\\text{dưới}}\\big)\\,dx\\,dy$$
        </div>
        <p><em>Mẹo:</em> Nếu $D$ là đĩa $x^2+y^2 \\le R^2$, tích phân của $x$ hoặc $y$ bậc lẻ bằng $0$ do $\\int_0^{2\\pi} \\cos\\theta\\,d\\theta = \\int_0^{2\\pi}\\sin\\theta\\,d\\theta = 0$.</p>
      `
    },
    {
      title: "2. Tích phân đường loại II & Định lý Green (Câu 2)",
      tag: "Câu 2a & 2b",
      html: `
        <p><strong>Công của trường lực</strong> $\\mathbf{F} = P\\mathbf{i} + Q\\mathbf{j}$ dọc đường cong kín $C$:</p>
        <div class="formula-box">
          $$W = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\oint_C P(x,y)\\,dx + Q(x,y)\\,dy$$
        </div>
        <div class="exam-quote">
          <strong>Phát biểu chuẩn đi thi (Định lý Green):</strong> Cho $D \\subset \\mathbb{R}^2$ là miền đóng, bị chặn có biên $C = \\partial D$ là đường cong kín đơn, trơn từng khúc, định hướng dương (ngược chiều kim đồng hồ, miền $D$ nằm bên trái khi đi dọc $C$). Nếu $P, Q \\in C^1$ trên một miền mở chứa $D$, thì:
          $$\\oint_C P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dx\\,dy.$$
        </div>
        <p><em>Hệ quả:</em> Nếu $Q_x = P_y$ trên miền đơn liên chứa $D$ thì $\\mathbf{F}$ là trường bảo toàn và $W = 0$.</p>
      `
    },
    {
      title: "3. Thiết lập công thức Diện tích mặt cong (Câu 3)",
      tag: "Câu 3",
      html: `
        <div class="exam-quote">
          <strong>Khung chứng minh chuẩn (ăn trọn điểm Câu 3):</strong><br/>
          1. Chia $D$ thành lưới chữ nhật nhỏ $D_{ij}$ kích thước $\\Delta x_i \\times \\Delta y_j$ tại điểm $(x_i, y_j)$.<br/>
          2. Xấp xỉ mảnh mặt cong $S_{ij}$ bởi hình bình hành trên mặt phẳng tiếp xúc tại $P_{ij}(x_i, y_j, f(x_i,y_j))$ tạo bởi hai vector tiếp tuyến:
          $$\\mathbf{u} = (\\Delta x_i, 0, f_x \\Delta x_i), \\quad \\mathbf{v} = (0, \\Delta y_j, f_y \\Delta y_j).$$
          3. Tích có hướng: $\\mathbf{u}\\times\\mathbf{v} = (-f_x, -f_y, 1)\\Delta x_i\\Delta y_j$, suy ra diện tích mảnh:
          $$\\Delta S_{ij} \\approx |\\mathbf{u}\\times\\mathbf{v}| = \\sqrt{1 + f_x^2 + f_y^2}\\,\\Delta x_i\\Delta y_j.$$
          4. Lấy tổng Riemann và cho đường kính phân hoạch $\\to 0$:
          $$A(S) = \\iint_D \\sqrt{1 + \\left(\\frac{\\partial f}{\\partial x}\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\right)^2}\\,dx\\,dy.$$
        </div>
      `
    },
    {
      title: "4. Tích phân mặt loại II & Định lý Gauss (Câu 4)",
      tag: "Câu 4",
      html: `
        <div class="exam-quote">
          <strong>Phát biểu chuẩn đi thi (Định lý Gauss):</strong> Cho $V \\subset \\mathbb{R}^3$ là miền không gian đóng, bị chặn có biên $S = \\partial V$ là mặt cong kín, trơn từng khúc, định hướng dương (pháp tuyến đơn vị $\\mathbf{n}$ hướng ra ngoài $V$). Nếu $\\mathbf{F} = (P, Q, R)$ có các thành phần thuộc lớp $C^1$ trên một miền mở chứa $V$, thì:
          $$\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV = \\iiint_V \\left(\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}\\right) dV.$$
        </div>
        <p><strong>Kỹ thuật bổ sung mặt phụ (khi $S_1$ là mặt hở):</strong> Đóng kín bằng mặt đáy $S_2$ (hướng xuống dưới $\\mathbf{n}_2 = (0,0,-1)$) để được $S = S_1 \\cup S_2$:</p>
        <div class="formula-box">
          $$\\iint_{S_1} \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV - \\iint_{S_2} \\mathbf{F}\\cdot\\mathbf{n}_2\\,dS$$
        </div>
      `
    }
  ],

  traps: [
    "Quên nhân Jacobian $r$ khi đổi sang tọa độ cực ($dx\\,dy = r\\,dr\\,d\\theta$), hoặc $R^2\\sin\\phi$ trên mặt cầu.",
    "Nhầm chiều đường cong kín $C$ trong Định lý Green: ngược chiều kim đồng hồ là dương (+), cùng chiều kim đồng hồ phải thêm dấu trừ (-).",
    "Nhầm dấu pháp tuyến mặt $z = f(x,y)$: hướng lên trên dùng $(-f_x, -f_y, 1)$, hướng xuống dưới dùng $(f_x, f_y, -1)$. Đặc biệt: mặt nón $z = \\sqrt{x^2+y^2}$ hướng ra ngoài khối nón là hướng xuống dưới!",
    "Áp dụng Định lý Gauss cho bán cầu hở $S_1$ mà quên trừ tích phân trên mặt đáy phụ $S_2$ ($z=0, \\mathbf{n}_2=(0,0,-1)$).",
    "Ở Câu 3 với mặt bán cầu $z=\\sqrt{1-x^2-y^2}$, quên viết giới hạn tích phân suy rộng $\\lim_{a\\to 1^-}$ vì $z_x, z_y$ không xác định tại $r=1$.",
    "Phát biểu Định lý Green / Gauss thiếu giả thiết: miền đóng bị chặn, biên trơn từng khúc, định hướng dương, hàm thuộc lớp $C^1$."
  ],

  mockExams: {
    dm1: {
      title: "Đề thi mẫu 1 — Giải tích III (MAT2503) 2026–2027",
      questions: [
        {
          id: "dm1-q1",
          label: "Câu 1 (Tích phân 2 lớp)",
          prompt: `
            <p><strong>a)</strong> Tích phân 2 lớp có dạng cho bên dưới không thể tính trực tiếp. Hãy vẽ phác họa miền lấy tích phân, thực hiện đổi thứ tự tích phân và tính toán:</p>
            $$I = \\int_0^1 \\int_y^1 \\frac{\\sin x}{x}\\,dx\\,dy.$$
            <p><strong>b)</strong> Sử dụng tọa độ cực hoặc phương pháp khác để tính thể tích của hình khối bao bởi mặt phẳng $z = 0$ và mặt paraboloid $z = 1 - x^2 - y^2$.</p>
          `,
          diagram: "dm1_q1a",
          solution: `
            <p><strong>a) Đổi thứ tự tích phân:</strong></p>
            <ul>
              <li>Miền lấy tích phân ban đầu: $D = \\{(x,y) : 0 \\le y \\le 1,\\; y \\le x \\le 1\\}$ — là tam giác vuông có các đỉnh $(0,0), (1,0), (1,1)$ giới hạn bởi $y=0, x=1, y=x$.</li>
              <li>Đổi sang chiếu lên $Ox$: $0 \\le x \\le 1$ và $0 \\le y \\le x$.</li>
            </ul>
            $$I = \\int_0^1 \\int_0^x \\frac{\\sin x}{x}\\,dy\\,dx = \\int_0^1 \\frac{\\sin x}{x}\\cdot x\\,dx = \\int_0^1 \\sin x\\,dx = \\big[-\\cos x\\big]_0^1 = 1 - \\cos 1.$$
            <p><strong>b) Thể tích hình khối:</strong></p>
            <ul>
              <li>Giao tuyến của $z = 1 - x^2 - y^2$ với $z = 0$ là $x^2 + y^2 = 1$, nên hình chiếu là đĩa $D: x^2 + y^2 \\le 1$.</li>
              <li>Chuyển sang tọa độ cực ($0 \\le r \\le 1,\\; 0 \\le \\theta \\le 2\\pi$):</li>
            </ul>
            $$V = \\iint_D (1 - x^2 - y^2)\\,dx\\,dy = \\int_0^{2\\pi} d\\theta \\int_0^1 (1 - r^2)r\\,dr = 2\\pi \\left[\\frac{r^2}{2} - \\frac{r^4}{4}\\right]_0^1 = \\frac{\\pi}{2}.$$
          `
        },
        {
          id: "dm1-q2",
          label: "Câu 2 (Tích phân đường loại II & Định lý Green)",
          prompt: `
            <p>Một vật chuyển động trong mặt phẳng $Oxy$ theo đường cong $C$ kín hình tam giác theo chiều $A \\to B \\to C \\to A$, với $A(0,0), B(1,0), C(0,1)$, chịu tác dụng trường lực $\\mathbf{F} = x^4\\mathbf{i} + xy\\mathbf{j}$.</p>
            <p><strong>a)</strong> Viết biểu thức tính công của lực trên toàn bộ đường cong $C$ dưới dạng tích phân đường loại II theo $x$ và $y$.</p>
            <p><strong>b)</strong> Phát biểu Định lý Green và áp dụng để tính công thực hiện bởi lực ở câu (a).</p>
          `,
          diagram: "dm1_q2",
          solution: `
            <p><strong>a) Biểu thức công:</strong></p>
            $$W = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\oint_C x^4\\,dx + xy\\,dy.$$
            <p><strong>b) Phát biểu Định lý Green</strong> (xem mục Lý thuyết) và áp dụng:</p>
            <ul>
              <li>Chu trình $A(0,0) \\to B(1,0) \\to C(0,1) \\to A$ đi <strong>ngược chiều kim đồng hồ</strong> (định hướng dương), bao miền tam giác $D = \\{0 \\le x \\le 1,\\; 0 \\le y \\le 1 - x\\}$.</li>
              <li>Đặt $P = x^4,\\; Q = xy \\implies \\frac{\\partial Q}{\\partial x} = y,\\; \\frac{\\partial P}{\\partial y} = 0$.</li>
            </ul>
            $$W = \\iint_D (y - 0)\\,dx\\,dy = \\int_0^1 \\left(\\int_0^{1-x} y\\,dy\\right)dx = \\int_0^1 \\frac{(1-x)^2}{2}\\,dx = \\left[-\\frac{(1-x)^3}{6}\\right]_0^1 = \\frac{1}{6}.$$
          `
        },
        {
          id: "dm1-q3",
          label: "Câu 3 (Diện tích mặt cong)",
          prompt: `
            <p>Cho hàm số $z = f(x,y)$ xác định trong miền $D \\subset Oxy$, gọi $S$ là đồ thị hàm số. Hãy thiết lập công thức tính diện tích mặt cong $S$.</p>
            <p>Áp dụng cho trường hợp $D = \\{(x,y) : x^2 + y^2 \\le 1\\}$ <em>(đề in $x^2+y^2=1$, hiểu là đĩa đơn vị)</em> và $z = \\sqrt{1 - (x^2 + y^2)}$.</p>
          `,
          diagram: null,
          solution: `
            <p><strong>1. Thiết lập công thức:</strong> Xấp xỉ mảnh mặt cong bằng hình bình hành tiếp xúc tạo bởi $\\mathbf{u}=(\\Delta x, 0, f_x\\Delta x)$ và $\\mathbf{v}=(0, \\Delta y, f_y\\Delta y)$, lấy $|\\mathbf{u}\\times\\mathbf{v}| = \\sqrt{1+f_x^2+f_y^2}\\,\\Delta x\\Delta y$ rồi lấy giới hạn tổng Riemann:</p>
            $$A(S) = \\iint_D \\sqrt{1 + (f_x)^2 + (f_y)^2}\\,dx\\,dy.$$
            <p><strong>2. Áp dụng cho bán cầu đơn vị $z = \\sqrt{1 - x^2 - y^2}$:</strong></p>
            $$z_x = \\frac{-x}{\\sqrt{1-x^2-y^2}}, \\quad z_y = \\frac{-y}{\\sqrt{1-x^2-y^2}} \\implies \\sqrt{1 + z_x^2 + z_y^2} = \\frac{1}{\\sqrt{1 - x^2 - y^2}}.$$
            <p>Đổi sang tọa độ cực (lưu ý tích phân suy rộng tại biên $r = 1$):</p>
            $$A(S) = \\lim_{a\\to 1^-} \\int_0^{2\\pi} d\\theta \\int_0^a \\frac{r}{\\sqrt{1 - r^2}}\\,dr = 2\\pi \\lim_{a\\to 1^-} \\big[-\\sqrt{1-r^2}\\big]_0^a = 2\\pi.$$
          `
        },
        {
          id: "dm1-q4",
          label: "Câu 4 (Tích phân mặt loại II & Định lý Gauss)",
          prompt: `
            <p>Cho trường vector $\\mathbf{F}(x,y,z) = (x + e^{y^2}\\sin z)\\mathbf{i} + (y + \\cos(x^3 z))\\mathbf{j} + (z + x^2 + y^2)\\mathbf{k}$ và $S_1$ là mặt trên của hình cầu đơn vị tâm $O$, bán kính $1$ với $z \\ge 0$, pháp tuyến $\\mathbf{n}$ hướng ra ngoài.</p>
            <p>Phát biểu Định lý Gauss và áp dụng để tính thông lượng $\\iint_{S_1} \\mathbf{F}\\cdot d\\mathbf{S}$.</p>
          `,
          diagram: "gauss_hemi",
          solution: `
            <p><strong>1. Phát biểu Định lý Gauss</strong> (xem mục Lý thuyết).</p>
            <p><strong>2. Bổ sung mặt đáy phụ để đóng kín:</strong></p>
            <ul>
              <li>Xét mặt đáy $S_2: z = 0,\\; x^2 + y^2 \\le 1$ hướng xuống dưới ($\\mathbf{n}_2 = (0,0,-1)$). Khi đó $S = S_1 \\cup S_2$ là mặt kín định hướng dương bao khối bán cầu $V$.</li>
              <li>Tính $\\operatorname{div}\\mathbf{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z} = 1 + 1 + 1 = 3$.</li>
            </ul>
            $$\\iiint_V \\operatorname{div}\\mathbf{F}\\,dV = 3 \\cdot \\operatorname{Vol}(V) = 3 \\cdot \\frac{2\\pi}{3} = 2\\pi.$$
            <ul>
              <li>Tính thông lượng qua mặt đáy phụ $S_2$ ($z = 0, \\mathbf{n}_2 = (0,0,-1)$):</li>
            </ul>
            $$\\iint_{S_2} \\mathbf{F}\\cdot\\mathbf{n}_2\\,dS = \\iint_{x^2+y^2\\le 1} -(0 + x^2 + y^2)\\,dx\\,dy = -\\int_0^{2\\pi} d\\theta \\int_0^1 r^3\\,dr = -\\frac{\\pi}{2}.$$
            <ul>
              <li>Suy ra thông lượng qua mặt bán cầu hở $S_1$:</li>
            </ul>
            $$\\iint_{S_1} \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV - \\iint_{S_2} \\mathbf{F}\\cdot\\mathbf{n}_2\\,dS = 2\\pi - \\left(-\\frac{\\pi}{2}\\right) = \\frac{5\\pi}{2}.$$
          `
        }
      ]
    },

    dm2: {
      title: "Đề thi mẫu 2 — Giải tích III (MAT2503) 2026–2027",
      questions: [
        {
          id: "dm2-q1",
          label: "Câu 1 (Tích phân 2 lớp)",
          prompt: `
            <p><strong>a)</strong> Vẽ phác họa miền lấy tích phân, đổi thứ tự tích phân và tính:</p>
            $$I = \\int_0^1 \\int_{\\sqrt{y}}^1 \\cos(x^3)\\,dx\\,dy.$$
            <p><strong>b)</strong> Sử dụng tọa độ cực hoặc phương pháp khác để tính thể tích hình khối nằm dưới mặt phẳng $2x + y + z = 4$ và nằm trên đĩa $x^2 + y^2 \\le 1$.</p>
          `,
          diagram: "dm2_q1a",
          solution: `
            <p><strong>a) Đổi thứ tự tích phân:</strong></p>
            <ul>
              <li>Miền ban đầu: $0 \\le y \\le 1,\\; \\sqrt{y} \\le x \\le 1 \\iff 0 \\le x \\le 1,\\; 0 \\le y \\le x^2$ (miền dưới parabol $y = x^2$).</li>
            </ul>
            $$I = \\int_0^1 \\int_0^{x^2} \\cos(x^3)\\,dy\\,dx = \\int_0^1 x^2\\cos(x^3)\\,dx = \\frac{1}{3}\\big[\\sin(x^3)\\big]_0^1 = \\frac{\\sin 1}{3}.$$
            <p><strong>b) Thể tích hình khối:</strong></p>
            <ul>
              <li>Trên đĩa $D: x^2 + y^2 \\le 1$, ta có $z = 4 - 2x - y > 0$.</li>
            </ul>
            $$V = \\iint_D (4 - 2x - y)\\,dx\\,dy = \\int_0^{2\\pi}\\int_0^1 (4 - 2r\\cos\\theta - r\\sin\\theta)r\\,dr\\,d\\theta = 2\\pi\\int_0^1 4r\\,dr = 4\\pi.$$
          `
        },
        {
          id: "dm2-q2",
          label: "Câu 2 (Tích phân đường loại II & Định lý Green)",
          prompt: `
            <p>Một vật chuyển động trong mặt phẳng $Oxy$ theo đường cong kín hình tam giác $A \\to B \\to C \\to A$ với $A(0,0), B(1,1), C(0,1)$, chịu tác dụng trường lực $\\mathbf{F} = \\sqrt{x^2+1}\\,\\mathbf{i} + \\tan^{-1}y\\,\\mathbf{j}$.</p>
            <p><strong>a)</strong> Viết biểu thức tính công dưới dạng tích phân đường loại II theo $x, y$.</p>
            <p><strong>b)</strong> Phát biểu Định lý Green và áp dụng để tính công ở câu (a).</p>
          `,
          diagram: "dm2_q2",
          solution: `
            <p><strong>a) Biểu thức công:</strong></p>
            $$W = \\oint_C \\sqrt{x^2+1}\\,dx + \\tan^{-1}y\\,dy.$$
            <p><strong>b) Áp dụng Định lý Green:</strong></p>
            <ul>
              <li>Chu trình $A(0,0) \\to B(1,1) \\to C(0,1) \\to A$ định hướng dương (ngược chiều kim đồng hồ).</li>
              <li>$P(x,y) = \\sqrt{x^2+1},\\; Q(x,y) = \\tan^{-1}y$ đều khả vi liên tục trên $\\mathbb{R}^2$.</li>
              <li>$\\frac{\\partial Q}{\\partial x} = 0$ và $\\frac{\\partial P}{\\partial y} = 0$.</li>
            </ul>
            $$W = \\iint_D (0 - 0)\\,dx\\,dy = 0.$$
          `
        },
        {
          id: "dm2-q3",
          label: "Câu 3 (Diện tích mặt cong)",
          prompt: `
            <p>Cho $z = f(x,y)$ trên miền $D \\subset Oxy$, thiết lập công thức tính diện tích mặt cong $S$.</p>
            <p>Áp dụng cho trường hợp $D = \\{(x,y) : 1 \\le x^2 + y^2 \\le 4\\}$ và $z = y^2 - x^2$.</p>
          `,
          diagram: null,
          solution: `
            <p><strong>1. Thiết lập công thức:</strong> $A(S) = \\iint_D \\sqrt{1 + (f_x)^2 + (f_y)^2}\\,dx\\,dy$ (trình bày như mục Lý thuyết).</p>
            <p><strong>2. Áp dụng cho $z = y^2 - x^2$ trên vành khăn $1 \\le r \\le 2$:</strong></p>
            $$z_x = -2x,\\; z_y = 2y \\implies \\sqrt{1 + z_x^2 + z_y^2} = \\sqrt{1 + 4(x^2+y^2)} = \\sqrt{1 + 4r^2}.$$
            <p>Đặt $u = 1 + 4r^2 \\implies du = 8r\\,dr$ ($r=1 \\Rightarrow u=5,\\; r=2 \\Rightarrow u=17$):</p>
            $$A(S) = \\int_0^{2\\pi} d\\theta \\int_1^2 r\\sqrt{1 + 4r^2}\\,dr = 2\\pi \\cdot \\frac{1}{8}\\left[\\frac{2}{3}u^{3/2}\\right]_5^{17} = \\frac{\\pi(17\\sqrt{17} - 5\\sqrt{5})}{6}.$$
          `
        },
        {
          id: "dm2-q4",
          label: "Câu 4 (Tích phân mặt loại II & Định lý Gauss)",
          prompt: `
            <p>Cho $\\mathbf{F}(x,y,z) = (e^{y^2}\\cos z)\\mathbf{i} + \\sin(x^2 z)\\mathbf{j} + (1 - x^2 - y^2)\\mathbf{k}$ và $S_1$ là mặt trên bán cầu đơn vị $x^2+y^2+z^2=1, z \\ge 0$, hướng ra ngoài.</p>
            <p>Phát biểu Định lý Gauss và tính thông lượng $\\iint_{S_1} \\mathbf{F}\\cdot d\\mathbf{S}$.</p>
          `,
          diagram: "gauss_hemi",
          solution: `
            <p><strong>1. Phát biểu Định lý Gauss</strong> (xem mục Lý thuyết).</p>
            <p><strong>2. Bổ sung đĩa đáy $S_2: z=0, x^2+y^2 \\le 1$ hướng xuống $\\mathbf{n}_2 = (0,0,-1)$:</strong></p>
            <ul>
              <li>$\\operatorname{div}\\mathbf{F} = 0 + 0 + 0 = 0 \\implies \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV = 0$.</li>
              <li>Thông lượng qua đáy $S_2$:</li>
            </ul>
            $$\\iint_{S_2} \\mathbf{F}\\cdot\\mathbf{n}_2\\,dS = \\iint_{x^2+y^2\\le 1} -(1 - x^2 - y^2)\\,dx\\,dy = -\\int_0^{2\\pi}d\\theta\\int_0^1 (1-r^2)r\\,dr = -\\frac{\\pi}{2}.$$
            <ul>
              <li>Suy ra thông lượng qua $S_1$:</li>
            </ul>
            $$\\iint_{S_1} \\mathbf{F}\\cdot d\\mathbf{S} = 0 - \\left(-\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}.$$
          `
        }
      ]
    }
  },

  exercises: [
    // ===== 15 BÀI GREEN =====
    { id: "g1", cat: "green", num: "Green – Bài 1", title: "Đường tròn bán kính 2",
      prompt: "Tính $I = \\oint_C (x^2 - y)\\,dx + (x + y^2)\\,dy$, với $C$ là đường tròn $x^2 + y^2 = 4$.",
      hint: "Tính $Q_x - P_y = 2$, đưa về $2 \\cdot \\text{Area}(D)$.",
      steps: "$Q_x - P_y = 1 - (-1) = 2$. $I = \\iint_{x^2+y^2\\le 4} 2\\,dx\\,dy = 2 \\cdot \\pi(2^2) = 8\\pi$.",
      answer: "$8\\pi$" },
    { id: "g2", cat: "green", num: "Green – Bài 2", title: "Hình chữ nhật [0,2]×[0,1]",
      prompt: "Tính $I = \\oint_C (x^2y - y)\\,dx + (xy^2 + x)\\,dy$, với $C$ là biên hình chữ nhật $D = [0,2]\\times[0,1]$.",
      hint: "$Q_x - P_y = y^2 - x^2 + 2$.",
      steps: "$I = \\int_0^2\\int_0^1 (y^2 - x^2 + 2)\\,dy\\,dx = \\int_0^2 \\left(\\frac{1}{3} - x^2 + 2\\right)dx = \\frac{14}{3} - \\frac{8}{3} = 2$.",
      answer: "$2$" },
    { id: "g3", cat: "green", num: "Green – Bài 3", title: "Tam giác (0,0), (2,0), (0,3)",
      prompt: "Tính $I = \\oint_C (x^2 - y^2)\\,dx + 2xy\\,dy$, với $C$ là biên tam giác có các đỉnh $(0,0), (2,0)$ và $(0,3)$.",
      hint: "$Q_x - P_y = 2y - (-2y) = 4y$. Cạnh huyền: $y = 3 - \\frac{3}{2}x$.",
      steps: "$I = \\int_0^2 \\int_0^{3-\\frac{3}{2}x} 4y\\,dy\\,dx = \\int_0^2 2\\left(3 - \\frac{3}{2}x\\right)^2 dx = 12$.",
      answer: "$12$" },
    { id: "g4", cat: "green", num: "Green – Bài 4", title: "Elip x²/4 + y²/9 = 1",
      prompt: "Tính $I = \\oint_C (x^2y - 3y)\\,dx + (xy^2 + 2x)\\,dy$, với $C$ là elip $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$.",
      hint: "$Q_x - P_y = y^2 - x^2 + 5$. Đổi biến tọa độ cực suy rộng $x = 2r\\cos t,\\; y = 3r\\sin t,\\; J = 6r$.",
      steps: "$I = \\int_0^{2\\pi}\\int_0^1 (9r^2\\sin^2 t - 4r^2\\cos^2 t + 5)\\cdot 6r\\,dr\\,dt = 12\\pi\\left(\\frac{5}{8} + \\frac{5}{2}\\right) = \\frac{75\\pi}{2}$.",
      answer: "$\\dfrac{75\\pi}{2}$" },
    { id: "g5", cat: "green", num: "Green – Bài 5", title: "Parabol y = x² và đường thẳng y = 2x",
      prompt: "Tính $I = \\oint_C (x^2 - y^3)\\,dx + (x^3 + y^2)\\,dy$, với $C$ là biên miền giới hạn bởi $y = x^2$ và $y = 2x$.",
      hint: "$Q_x - P_y = 3(x^2 + y^2)$. Giao điểm tại $x = 0$ và $x = 2$.",
      steps: "$I = \\int_0^2\\int_{x^2}^{2x} 3(x^2+y^2)\\,dy\\,dx = \\int_0^2 \\big(3x^2(2x-x^2) + 8x^3 - x^6\\big)dx = \\frac{648}{35}$.",
      answer: "$\\dfrac{648}{35}$" },
    { id: "g6", cat: "green", num: "Green – Bài 6", title: "Đường tròn đơn vị",
      prompt: "Tính $I = \\oint_C (x^2y + y^3)\\,dx + (x^3 - xy^2)\\,dy$, với $C$ là đường tròn $x^2 + y^2 = 1$.",
      hint: "$Q_x - P_y = (3x^2 - y^2) - (x^2 + 3y^2) = 2x^2 - 4y^2$. Dùng tọa độ cực.",
      steps: "$I = \\int_0^{2\\pi}\\int_0^1 (2\\cos^2 t - 4\\sin^2 t)r^3\\,dr\\,dt = \\frac{1}{4}(2\\pi - 4\\pi) = -\\frac{\\pi}{2}$.",
      answer: "$-\\dfrac{\\pi}{2}$" },
    { id: "g7", cat: "green", num: "Green – Bài 7", title: "Hình quạt phần tư thứ nhất",
      prompt: "Tính $I = \\oint_C (e^x - y^2)\\,dx + (e^y + x^2)\\,dy$, với $C$ là biên miền $D = \\{(x,y): x^2+y^2 \\le 4, x \\ge 0, y \\ge 0\\}$.",
      hint: "$Q_x - P_y = 2x + 2y$. Dùng tọa độ cực $r \\in [0,2], t \\in [0, \\pi/2]$.",
      steps: "$I = \\int_0^{\\pi/2} 2(\\cos t + \\sin t)\\,dt \\int_0^2 r^2\\,dr = 2(1+1)\\cdot \\frac{8}{3} = \\frac{32}{3}$.",
      answer: "$\\dfrac{32}{3}$" },
    { id: "g8", cat: "green", num: "Green – Bài 8", title: "Hai parabol y = x² và x = y²",
      prompt: "Tính $I = \\oint_C (x^2y - y^3)\\,dx + (x^3 + xy^2)\\,dy$, với $C$ là biên miền giới hạn bởi $y = x^2$ và $x = y^2$.",
      hint: "$Q_x - P_y = 2x^2 + 4y^2$. Miền $0 \\le x \\le 1,\\; x^2 \\le y \\le \\sqrt{x}$.",
      steps: "$I = \\int_0^1 \\int_{x^2}^{\\sqrt{x}} (2x^2+4y^2)\\,dy\\,dx = \\int_0^1 \\left(2x^{5/2} - 2x^4 + \\frac{4}{3}x^{3/2} - \\frac{4}{3}x^6\\right)dx = \\frac{18}{35}$.",
      answer: "$\\dfrac{18}{35}$" },
    { id: "g9", cat: "green", num: "Green – Bài 9", title: "Miền vành khăn 1 ≤ x²+y² ≤ 4",
      prompt: "Tính $I = \\oint_C (x^2y + 2y)\\,dx + (xy^2 - 3x)\\,dy$, với $C$ là biên miền vành khăn $D = \\{1 \\le x^2 + y^2 \\le 4\\}$.",
      hint: "$Q_x - P_y = y^2 - x^2 - 5$. Trên hình vành khăn đối xứng, $\\iint (y^2 - x^2) = 0$.",
      steps: "$I = \\iint_D (y^2 - x^2 - 5)\\,dx\\,dy = -5 \\cdot \\text{Area}(D) = -5(4\\pi - \\pi) = -15\\pi$.",
      answer: "$-15\\pi$" },
    { id: "g10", cat: "green", num: "Green – Bài 10", title: "Parabol y = x² và y = 4",
      prompt: "Tính $I = \\oint_C (x^2y - y)\\,dx + (xy^2 + x)\\,dy$, với $C$ là biên miền giới hạn bởi $y = x^2$ và $y = 4$.",
      hint: "$Q_x - P_y = y^2 - x^2 + 2$, miền $-2 \\le x \\le 2,\\; x^2 \\le y \\le 4$.",
      steps: "$I = 2\\int_0^2 \\left[\\frac{y^3}{3} + (2-x^2)y\\right]_{x^2}^4 dx = \\frac{3008}{35}$.",
      answer: "$\\dfrac{3008}{35}$" },
    { id: "g11", cat: "green", num: "Green – Bài 11", title: "Nửa đĩa x²+y² ≤ 4, y ≥ x",
      prompt: "Tính $I = \\oint_C (x^3y - y^3)\\,dx + (x^2y^2 + x^3)\\,dy$, với $C$ là biên miền $D = \\{x^2 + y^2 \\le 4,\\; y \\ge x\\}$.",
      hint: "$Q_x - P_y = 3(x^2+y^2) + 2xy^2 - x^3$. Tọa độ cực $r \\in [0,2],\\; t \\in [\\frac{\\pi}{4}, \\frac{5\\pi}{4}]$.",
      steps: "$I = \\int_{\\pi/4}^{5\\pi/4}\\int_0^2 \\big(3r^2 + r^3(2\\cos t\\sin^2 t - \\cos^3 t)\\big)r\\,dr\\,dt = 12\\pi + \\frac{16\\sqrt{2}}{5}$.",
      answer: "$12\\pi + \\dfrac{16\\sqrt{2}}{5}$" },
    { id: "g12", cat: "green", num: "Green – Bài 12", title: "Hai parabol y = x² và y = 2 - x²",
      prompt: "Tính $I = \\oint_C (x^2y - y^2)\\,dx + (xy^2 + x^2)\\,dy$, với $C$ là biên miền giới hạn bởi $y = x^2$ và $y = 2 - x^2$.",
      hint: "$Q_x - P_y = y^2 - x^2 + 2x + 2y$, miền $-1 \\le x \\le 1$. Số hạng $2x$ lẻ theo $x$ nên triệt tiêu.",
      steps: "$I = \\int_{-1}^1 \\int_{x^2}^{2-x^2} (y^2 - x^2 + 2y)\\,dy\\,dx = \\frac{848}{105}$.",
      answer: "$\\dfrac{848}{105}$" },
    { id: "g13", cat: "green", num: "Green – Bài 13", title: "Nửa elip x ≥ 0",
      prompt: "Tính $I = \\oint_C (x^2y + y)\\,dx + (xy^2 - x)\\,dy$, với $C$ là biên miền $D = \\{\\frac{x^2}{9}+\\frac{y^2}{4} \\le 1, x \\ge 0\\}$.",
      hint: "$Q_x - P_y = y^2 - x^2 - 2$. Đặt $x = 3r\\cos t, y = 2r\\sin t, t \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}], J = 6r$.",
      steps: "$I = \\int_{-\\pi/2}^{\\pi/2}\\int_0^1 (4r^2\\sin^2 t - 9r^2\\cos^2 t - 2)\\cdot 6r\\,dr\\,dt = -\\frac{39\\pi}{4}$.",
      answer: "$-\\dfrac{39\\pi}{4}$" },
    { id: "g14", cat: "green", num: "Green – Bài 14", title: "Miền vành khăn 1 ≤ x²+y² ≤ 9",
      prompt: "Tính $I = \\oint_C (x^2y - y^3)\\,dx + (x^3 + xy^2)\\,dy$, với $C$ là biên miền $D = \\{1 \\le x^2 + y^2 \\le 9\\}$.",
      hint: "$Q_x - P_y = 2x^2 + 4y^2$. Trong tọa độ cực: $\\int_0^{2\\pi} (2\\cos^2 t + 4\\sin^2 t)\\,dt = 6\\pi$.",
      steps: "$I = 6\\pi \\int_1^3 r^3\\,dr = 6\\pi \\cdot \\frac{81 - 1}{4} = 120\\pi$.",
      answer: "$120\\pi$" },
    { id: "g15", cat: "green", num: "Green – Bài 15", title: "Parabol y = x² và y = 2 - x",
      prompt: "Tính $I = \\oint_C (x^3 - y^3)\\,dx + (x^2y + xy^2)\\,dy$, với $C$ là biên miền giới hạn bởi $y = x^2$ và $y = 2 - x$.",
      hint: "$Q_x - P_y = 2xy + 4y^2$. Giao điểm: $x^2 = 2 - x \\iff x = -2$ hoặc $x = 1$.",
      steps: "$I = \\int_{-2}^1 \\int_{x^2}^{2-x} (2xy + 4y^2)\\,dy\\,dx = \\frac{1377}{28}$.",
      answer: "$\\dfrac{1377}{28}$" },

    // ===== 15 BÀI MẶT LOẠI I =====
    { id: "m1_1", cat: "surf1", num: "Mặt I – Bài 1", title: "Mặt phẳng x+y+z=3 góc phần tám I",
      prompt: "Tính $\\iint_S (x+y+z)\\,dS$, với $S$ là phần mặt phẳng $x+y+z=3$ trong góc phần tám thứ nhất.",
      hint: "$z = 3-x-y \\implies dS = \\sqrt{3}\\,dx\\,dy$, và trên $S$ thì $x+y+z = 3$.",
      steps: "$I = 3\\sqrt{3}\\iint_{x+y\\le 3, x,y\\ge 0} dx\\,dy = 3\\sqrt{3} \\cdot \\frac{9}{2} = \\frac{27\\sqrt{3}}{2}$.",
      answer: "$\\dfrac{27\\sqrt{3}}{2}$" },
    { id: "m1_2", cat: "surf1", num: "Mặt I – Bài 2", title: "Mặt phẳng 2x+y+z=4 góc phần tám I",
      prompt: "Tính $\\iint_S xy\\,dS$, với $S$ là phần mặt phẳng $2x+y+z=4$ trong góc phần tám thứ nhất.",
      hint: "$z = 4-2x-y \\implies dS = \\sqrt{1+4+1}\\,dx\\,dy = \\sqrt{6}\\,dx\\,dy$.",
      steps: "$I = \\sqrt{6}\\int_0^2 \\int_0^{4-2x} xy\\,dy\\,dx = \\frac{\\sqrt{6}}{2}\\int_0^2 x(4-2x)^2\\,dx = \\frac{8\\sqrt{6}}{3}$.",
      answer: "$\\dfrac{8\\sqrt{6}}{3}$" },
    { id: "m1_3", cat: "surf1", num: "Mặt I – Bài 3", title: "Mặt phẳng z = x + y trên đĩa đơn vị",
      prompt: "Tính $\\iint_S (x^2+y^2)\\,dS$, với $S$ là phần mặt phẳng $z = x+y$ có hình chiếu xuống $Oxy$ là $x^2+y^2 \\le 1$.",
      hint: "$dS = \\sqrt{3}\\,dx\\,dy$. Dùng tọa độ cực $0 \\le r \\le 1$.",
      steps: "$I = \\sqrt{3}\\int_0^{2\\pi}d\\theta\\int_0^1 r^3\\,dr = 2\\pi\\sqrt{3}\\cdot\\frac{1}{4} = \\frac{\\sqrt{3}\\pi}{2}$.",
      answer: "$\\dfrac{\\sqrt{3}\\pi}{2}$" },
    { id: "m1_4", cat: "surf1", num: "Mặt I – Bài 4", title: "Bán cầu trên R = 2",
      prompt: "Tính $\\iint_S z\\,dS$, với $S$ là bán cầu trên $x^2+y^2+z^2 = 4$.",
      hint: "Tọa độ cầu $R = 2$: $z = 2\\cos\\phi,\\; dS = 4\\sin\\phi\\,d\\phi\\,d\\theta,\\; \\phi \\in [0,\\frac{\\pi}{2}]$.",
      steps: "$I = \\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2} 8\\cos\\phi\\sin\\phi\\,d\\phi = 2\\pi \\cdot 4 = 8\\pi$.",
      answer: "$8\\pi$" },
    { id: "m1_5", cat: "surf1", num: "Mặt I – Bài 5", title: "Mặt cầu R = 3",
      prompt: "Tính $\\iint_S (x^2+y^2)\\,dS$, với $S$ là mặt cầu $x^2+y^2+z^2 = 9$.",
      hint: "Tính đối xứng: $\\iint x^2 = \\iint y^2 = \\iint z^2 = \\frac{1}{3}\\iint 9\\,dS = 3\\cdot 4\\pi(9) = 108\\pi$.",
      steps: "$\\iint_S (x^2+y^2)\\,dS = \\frac{2}{3}\\iint_S (x^2+y^2+z^2)\\,dS = \\frac{2}{3}\\cdot 9 \\cdot 4\\pi(9) = 216\\pi$.",
      answer: "$216\\pi$" },
    { id: "m1_6", cat: "surf1", num: "Mặt I – Bài 6", title: "Mặt cầu đơn vị góc phần tám I",
      prompt: "Tính $\\iint_S xyz\\,dS$, với $S$ là phần mặt cầu đơn vị trong góc phần tám thứ nhất.",
      hint: "Tọa độ cầu $R=1, \\phi,\\theta \\in [0,\\frac{\\pi}{2}]$: $xyz\\,dS = \\sin^3\\phi\\cos\\phi\\cos\\theta\\sin\\theta\\,d\\phi\\,d\\theta$.",
      steps: "$I = \\left(\\int_0^{\\pi/2}\\sin^3\\phi\\cos\\phi\\,d\\phi\\right)\\left(\\int_0^{\\pi/2}\\sin\\theta\\cos\\theta\\,d\\theta\\right) = \\frac{1}{4}\\cdot\\frac{1}{2} = \\frac{1}{8}$.",
      answer: "$\\dfrac{1}{8}$" },
    { id: "m1_7", cat: "surf1", num: "Mặt I – Bài 7", title: "Mặt trụ x²+y²=4, 0 ≤ z ≤ 3",
      prompt: "Tính $\\iint_S (x^2+z^2)\\,dS$, với $S: x^2+y^2=4,\\; 0 \\le z \\le 3$.",
      hint: "Tham số trụ: $x=2\\cos t, y=2\\sin t, z=z,\\; dS = 2\\,dt\\,dz$.",
      steps: "$I = \\int_0^{2\\pi}\\int_0^3 (4\\cos^2 t + z^2)\\cdot 2\\,dz\\,dt = 2(12\\pi + 18\\pi) = 60\\pi$.",
      answer: "$60\\pi$" },
    { id: "m1_8", cat: "surf1", num: "Mặt I – Bài 8", title: "Mặt trụ y²+z²=4, y,z ≥ 0",
      prompt: "Tính $\\iint_S yz\\,dS$, với $S: y^2+z^2=4,\\; 0 \\le x \\le 2,\\; y,z \\ge 0$.",
      hint: "$y = 2\\cos t, z = 2\\sin t, t \\in [0,\\frac{\\pi}{2}], x \\in [0,2], dS = 2\\,dt\\,dx$.",
      steps: "$I = \\int_0^2 dx \\int_0^{\\pi/2} 4\\cos t\\sin t \\cdot 2\\,dt = 2 \\cdot 4 = 8$.",
      answer: "$8$" },
    { id: "m1_9", cat: "surf1", num: "Mặt I – Bài 9", title: "Mặt nón z = √(x²+y²)",
      prompt: "Tính $\\iint_S z^2\\,dS$, với $S: z = \\sqrt{x^2+y^2},\\; 0 \\le z \\le 2$.",
      hint: "$dS = \\sqrt{1 + \\frac{x^2+y^2}{x^2+y^2}}\\,dx\\,dy = \\sqrt{2}\\,r\\,dr\\,d\\theta$.",
      steps: "$I = \\sqrt{2}\\int_0^{2\\pi}d\\theta\\int_0^2 r^3\\,dr = 2\\pi\\sqrt{2}\\cdot 4 = 8\\sqrt{2}\\pi$.",
      answer: "$8\\sqrt{2}\\pi$" },
    { id: "m1_10", cat: "surf1", num: "Mặt I – Bài 10", title: "Mặt nón cụt z = 2√(x²+y²)",
      prompt: "Tính $\\iint_S (x^2+y^2+z^2)\\,dS$, với $S: z = 2\\sqrt{x^2+y^2},\\; 1 \\le z \\le 4$.",
      hint: "$1 \\le 2r \\le 4 \\implies \\frac{1}{2} \\le r \\le 2$; $dS = \\sqrt{5}\\,r\\,dr\\,d\\theta$; $x^2+y^2+z^2 = 5r^2$.",
      steps: "$I = 5\\sqrt{5}\\cdot 2\\pi \\int_{1/2}^2 r^3\\,dr = 10\\sqrt{5}\\pi\\cdot\\frac{16 - 1/16}{4} = \\frac{1275\\sqrt{5}\\pi}{32}$.",
      answer: "$\\dfrac{1275\\sqrt{5}\\pi}{32}$" },
    { id: "m1_11", cat: "surf1", num: "Mặt I – Bài 11", title: "Paraboloid z = x²+y²",
      prompt: "Tính $\\iint_S z\\,dS$, với $S: z = x^2+y^2,\\; 0 \\le z \\le 1$.",
      hint: "$dS = \\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta$. Đặt $u = 1+4r^2 \\implies r^2 = \\frac{u-1}{4}, r\\,dr = \\frac{du}{8}$.",
      steps: "$I = 2\\pi\\int_1^5 \\frac{u-1}{4}\\sqrt{u}\\frac{du}{8} = \\frac{\\pi}{16}\\left[\\frac{2}{5}u^{5/2} - \\frac{2}{3}u^{3/2}\\right]_1^5 = \\frac{\\pi(25\\sqrt{5}+1)}{60}$.",
      answer: "$\\dfrac{\\pi(25\\sqrt{5}+1)}{60}$" },
    { id: "m1_12", cat: "surf1", num: "Mặt I – Bài 12", title: "Diện tích paraboloid z = 4 - x² - y²",
      prompt: "Tính diện tích phần mặt paraboloid $z = 4 - x^2 - y^2$ nằm phía trên mặt phẳng $Oxy$.",
      hint: "Hình chiếu là $r \\in [0,2]$; $dS = \\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta$.",
      steps: "$A = 2\\pi\\int_0^2 r\\sqrt{1+4r^2}\\,dr = \\frac{\\pi}{4}\\left[\\frac{2}{3}(1+4r^2)^{3/2}\\right]_0^2 = \\frac{\\pi(17\\sqrt{17}-1)}{6}$.",
      answer: "$\\dfrac{\\pi(17\\sqrt{17}-1)}{6}$" },
    { id: "m1_13", cat: "surf1", num: "Mặt I – Bài 13", title: "Triệt tiêu căn thức trên paraboloid",
      prompt: "Tính $\\iint_S \\frac{1}{\\sqrt{1+4x^2+4y^2}}\\,dS$, với $S: z = x^2+y^2,\\; x^2+y^2 \\le 4$.",
      hint: "$dS = \\sqrt{1+4x^2+4y^2}\\,dx\\,dy$ triệt tiêu hoàn toàn mẫu số!",
      steps: "$I = \\iint_{x^2+y^2\\le 4} 1\\,dx\\,dy = \\pi(2^2) = 4\\pi$.",
      answer: "$4\\pi$" },
    { id: "m1_14", cat: "surf1", num: "Mặt I – Bài 14", title: "Khối lượng mặt trụ R = 3",
      prompt: "Tính khối lượng mặt trụ $S: x^2+y^2=9,\\; 0 \\le z \\le 2$, biết mật độ mặt $\\rho = 1 + x^2 + y^2 + z^2$.",
      hint: "Trên $S$, $x^2+y^2 = 9 \\implies \\rho = 10 + z^2$, và $dS = 3\\,dt\\,dz$.",
      steps: "$M = \\int_0^{2\\pi}dt\\int_0^2 (10+z^2)\\cdot 3\\,dz = 6\\pi\\left(20 + \\frac{8}{3}\\right) = 136\\pi$.",
      answer: "$136\\pi$" },
    { id: "m1_15", cat: "surf1", num: "Mặt I – Bài 15", title: "Khối lượng & trọng tâm bán cầu",
      prompt: "Tính khối lượng và tọa độ trọng tâm của bán cầu trên $x^2+y^2+z^2=R^2$ ($R>0$), biết mật độ mặt $\\rho = z$.",
      hint: "Do đối xứng $\\bar{x} = \\bar{y} = 0$. Dùng tọa độ cầu tính $M = \\iint z\\,dS$ và $M_z = \\iint z^2\\,dS$.",
      steps: "$M = 2\\pi R^3\\int_0^{\\pi/2}\\cos\\phi\\sin\\phi\\,d\\phi = \\pi R^3$; $M_z = 2\\pi R^4\\int_0^{\\pi/2}\\cos^2\\phi\\sin\\phi\\,d\\phi = \\frac{2}{3}\\pi R^4 \\implies \\bar{z} = \\frac{M_z}{M} = \\frac{2R}{3}$.",
      answer: "$M = \\pi R^3,\\; G\\left(0, 0, \\dfrac{2R}{3}\\right)$" },

    // ===== 15 BÀI MẶT LOẠI II & GAUSS (FILE 1) =====
    { id: "m2_1", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 1", title: "Mặt phẳng x+y+z=2, hướng lên",
      prompt: "Tính $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$, với $S: x+y+z=2$ góc phần tám I, hướng lên trên.",
      hint: "$z=2-x-y \\implies (-z_x, -z_y, 1) = (1,1,1)$. Biểu thức dưới dấu tích phân là $x+y+z = 2$.",
      steps: "$I = \\iint_{x+y\\le 2, x,y\\ge 0} 2\\,dx\\,dy = 2 \\cdot 2 = 4$.",
      answer: "$4$" },
    { id: "m2_2", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 2", title: "Mặt phẳng x+2y+3z=6, hướng xuống",
      prompt: "Tính $\\iint_S x^2\\,dy\\,dz + y^2\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: x+2y+3z=6$ góc phần tám I, hướng xuống dưới.",
      hint: "Hướng xuống dưới nên dùng dấu trừ: $-\\iint_D (\\frac{1}{3}x^2 + \\frac{2}{3}y^2 + z^2)\\,dx\\,dy$.",
      steps: "Đổi $z = \\frac{6-x-2y}{3}$ trên $0\\le x\\le 6,\\; 0\\le y\\le \\frac{6-x}{2}$, tính trực tiếp được $-33$.",
      answer: "$-33$" },
    { id: "m2_3", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 3", title: "Trường (yz, zx, xy) trên mặt phẳng",
      prompt: "Tính $\\iint_S yz\\,dy\\,dz + zx\\,dz\\,dx + xy\\,dx\\,dy$, với $S: z=2-x-y$ góc phần tám I, hướng lên trên.",
      hint: "Biểu thức rút gọn thành $\\iint_D (yz + zx + xy)\\,dx\\,dy$ với $z = 2-x-y$.",
      steps: "$I = \\int_0^2\\int_0^{2-x} \\big((x+y)(2-x-y) + xy\\big)\\,dy\\,dx = 2$.",
      answer: "$2$" },
    { id: "m2_4", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 4", title: "Mặt phẳng song song Oyz (x = 2)",
      prompt: "Tính $\\iint_S x\\,dy\\,dz + 2y\\,dz\\,dx + 3z\\,dx\\,dy$, với $S: x=2,\\; 0\\le y\\le 1,\\; 0\\le z\\le 3$, hướng $+Ox$.",
      hint: "Trên $x=2$, $dx = 0$ nên hai số hạng sau bằng $0$, chỉ còn $\\iint P\\,dy\\,dz$.",
      steps: "$I = \\int_0^3\\int_0^1 2\\,dy\\,dz = 6$.",
      answer: "$6$" },
    { id: "m2_5", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 5", title: "Bán cầu trên R = 2, hướng ra ngoài",
      prompt: "Tính $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$, với $S$ là bán cầu trên $x^2+y^2+z^2=4$, hướng ra ngoài.",
      hint: "Pháp tuyến đơn vị mặt cầu: $\\mathbf{n} = \\frac{1}{2}(x,y,z) \\implies \\mathbf{F}\\cdot\\mathbf{n} = \\frac{x^2+y^2+z^2}{2} = 2$.",
      steps: "$I = 2 \\cdot \\text{Area}(S) = 2 \\cdot 2\\pi(2^2) = 16\\pi$.",
      answer: "$16\\pi$" },
    { id: "m2_6", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 6", title: "Bán cầu dưới R = 3, hướng ra ngoài",
      prompt: "Tính $\\iint_S z^2\\,dx\\,dy$, với $S$ là bán cầu dưới $x^2+y^2+z^2=9$, hướng ra ngoài.",
      hint: "Bán cầu dưới hướng ra ngoài tức là hướng xuống dưới ($n_z < 0$) $\\implies$ thêm dấu trừ!",
      steps: "$I = -\\iint_{x^2+y^2\\le 9} (9 - x^2 - y^2)\\,dx\\,dy = -2\\pi\\int_0^3 (9-r^2)r\\,dr = -\\frac{81\\pi}{2}$.",
      answer: "$-\\dfrac{81\\pi}{2}$" },
    { id: "m2_7", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 7", title: "Mặt trụ đứng R = 2, hướng ra ngoài",
      prompt: "Tính $\\iint_S xz\\,dy\\,dz + yz\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: x^2+y^2=4,\\; 0\\le z\\le 3$, hướng ra ngoài trụ.",
      hint: "Pháp tuyến ngoài mặt trụ: $\\mathbf{n} = (\\frac{x}{2}, \\frac{y}{2}, 0) \\implies \\mathbf{F}\\cdot\\mathbf{n} = 2z$, $dS = 2\\,dt\\,dz$.",
      steps: "$I = \\int_0^{2\\pi}\\int_0^3 2z \\cdot 2\\,dz\\,dt = 2\\pi \\cdot 18 = 36\\pi$.",
      answer: "$36\\pi$" },
    { id: "m2_8", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 8", title: "Mặt trụ nằm ngang y²+z²=1",
      prompt: "Tính $\\iint_S y\\,dy\\,dz + z\\,dz\\,dx + x\\,dx\\,dy$, với $S: y^2+z^2=1,\\; 0\\le x\\le 2$, hướng ra ngoài trụ.",
      hint: "$\\mathbf{n} = (0, y, z) \\implies \\mathbf{F}\\cdot\\mathbf{n} = yz + xz$. Đặt $y=\\cos t, z=\\sin t$.",
      steps: "$I = \\int_0^2\\int_0^{2\\pi} (\\cos t\\sin t + x\\sin t)\\,dt\\,dx = 0$.",
      answer: "$0$" },
    { id: "m2_9", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 9", title: "Mặt nón z = √(x²+y²), hướng lên trên",
      prompt: "Tính $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + 2z\\,dx\\,dy$, với $S: z=\\sqrt{x^2+y^2},\\; 0\\le z\\le 2$, hướng lên trên.",
      hint: "Hướng lên trên: $(-z_x, -z_y, 1) = (-\\frac{x}{r}, -\\frac{y}{r}, 1) \\implies$ tích phân thành $(-r + 2r)\\,dx\\,dy = r\\,dx\\,dy$.",
      steps: "$I = \\int_0^{2\\pi}d\\theta\\int_0^2 r\\cdot r\\,dr = 2\\pi\\cdot\\frac{8}{3} = \\frac{16\\pi}{3}$.",
      answer: "$\\dfrac{16\\pi}{3}$" },
    { id: "m2_10", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 10", title: "Paraboloid z = 4 - x² - y², hướng lên",
      prompt: "Tính $\\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: z=4-x^2-y^2,\\; z\\ge 0$, hướng lên trên.",
      hint: "Hướng lên: $(-z_x, -z_y, 1) = (2x, 2y, 1) \\implies (2r^2 + (4-r^2)^2)\\,dx\\,dy$.",
      steps: "$I = 2\\pi\\int_0^2 (2r^2 + 16 - 8r^2 + r^4)r\\,dr = 2\\pi\\left[8r^2 - \\frac{3}{2}r^4 + \\frac{r^6}{6}\\right]_0^2 = \\frac{112\\pi}{3}$.",
      answer: "$\\dfrac{112\\pi}{3}$" },
    { id: "m2_11", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 11", title: "Paraboloid z = x²+y², hướng xuống",
      prompt: "Tính $\\iint_S xz\\,dy\\,dz + yz\\,dz\\,dx + z\\,dx\\,dy$, với $S: z=x^2+y^2,\\; 0\\le z\\le 4$, hướng xuống dưới.",
      hint: "Hướng xuống: $(z_x, z_y, -1) = (2x, 2y, -1) \\implies (2(x^2+y^2)z - z)\\,dx\\,dy = (2r^4 - r^2)\\,dx\\,dy$.",
      steps: "$I = 2\\pi\\int_0^2 (2r^5 - r^3)\\,dr = 2\\pi\\left(\\frac{64}{3} - 4\\right) = \\frac{104\\pi}{3}$.",
      answer: "$\\dfrac{104\\pi}{3}$" },
    { id: "m2_12", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 12", title: "Gauss trên mặt cầu R = 2",
      prompt: "Dùng công thức Gauss tính $\\iint_S x^3\\,dy\\,dz + y^3\\,dz\\,dx + z^3\\,dx\\,dy$, với $S$ là mặt cầu $x^2+y^2+z^2=4$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 3(x^2+y^2+z^2) = 3\\rho^2$. Dùng tọa độ cầu.",
      steps: "$I = \\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\phi\\,d\\phi\\int_0^2 3\\rho^4\\,d\\rho = 4\\pi\\cdot\\frac{96}{5} = \\frac{384\\pi}{5}$.",
      answer: "$\\dfrac{384\\pi}{5}$" },
    { id: "m2_13", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 13", title: "Gauss trên hình lập phương [0,2]³",
      prompt: "Dùng công thức Gauss tính $\\iint_S x^2\\,dy\\,dz + y^2\\,dz\\,dx + z^2\\,dx\\,dy$, với $S$ là biên hình lập phương $[0,2]^3$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 2(x+y+z)$.",
      steps: "$I = \\int_0^2\\int_0^2\\int_0^2 2(x+y+z)\\,dx\\,dy\\,dz = 2(1 + 1 + 1)\\cdot 8 = 48$.",
      answer: "$48$" },
    { id: "m2_14", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 14", title: "Gauss trên khối trụ kín",
      prompt: "Tính thông lượng của $\\mathbf{F} = (x^3, y^3, z)$ qua toàn bộ mặt biên miền $x^2+y^2 \\le 4,\\; 0 \\le z \\le 3$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 3(x^2+y^2) + 1 = 3r^2 + 1$. Dùng tọa độ trụ.",
      steps: "$I = \\int_0^{2\\pi}d\\theta\\int_0^3 dz\\int_0^2 (3r^2+1)r\\,dr = 6\\pi(12 + 2) = 84\\pi$.",
      answer: "$84\\pi$" },
    { id: "m2_15", cat: "surf2_a", num: "Mặt II (Bộ 1) – Bài 15", title: "Gauss + bổ sung mặt phụ (paraboloid z ≥ 1)",
      prompt: "Dùng công thức Gauss và bổ sung mặt phụ để tính $\\iint_S x^3\\,dy\\,dz + y^3\\,dz\\,dx + z^3\\,dx\\,dy$, với $S: z=4-x^2-y^2,\\; z\\ge 1$, hướng lên trên.",
      hint: "Bổ sung đĩa đáy $S_2: z=1, r \\le \\sqrt{3}, \\mathbf{n}_2 = (0,0,-1)$. Tính $\\iiint_V 3(r^2+z^2)\\,dV - \\iint_{S_2} (-1)\\,dS$.",
      steps: "$\\iiint_V 3(r^2+z^2)\\,dV = 2\\pi\\int_0^{\\sqrt{3}} r\\left[3r^2 z + z^3\\right]_1^{4-r^2}dr = \\frac{297\\pi}{4}$. $\\iint_{S_2} = -3\\pi$. Suy ra $I = \\frac{297\\pi}{4} - (-3\\pi) = \\frac{309\\pi}{4}$.",
      answer: "$\\dfrac{309\\pi}{4}$" },

    // ===== 11 BÀI MẶT LOẠI II & GAUSS (FILE 2) =====
    { id: "f2_1", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 1", title: "Mặt phẳng x+y+z=1, hướng lên",
      prompt: "Tính $I = \\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$, với $S: x+y+z=1$ góc phần tám I, hướng lên trên.",
      hint: "Trên $S$, $x+y+z=1$; diện tích tam giác chiếu là $\\frac{1}{2}$.",
      steps: "$I = \\iint_{x+y\\le 1, x,y\\ge 0} 1\\,dx\\,dy = \\frac{1}{2}$.",
      answer: "$\\dfrac{1}{2}$" },
    { id: "f2_2", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 2", title: "Mặt phẳng x+2y+3z=6, hướng LÊN",
      prompt: "Tính $I = \\iint_S x^2\\,dy\\,dz + y^2\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: x+2y+3z=6$ góc phần tám I, hướng lên trên.",
      hint: "Ngược dấu với Bộ 1 – Bài 2 (hướng lên trên thay vì xuống dưới).",
      steps: "$I = \\iint_D \\left(\\frac{1}{3}x^2 + \\frac{2}{3}y^2 + \\frac{(6-x-2y)^2}{9}\\right)dx\\,dy = 33$.",
      answer: "$33$" },
    { id: "f2_3", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 3", title: "Paraboloid z = x²+y², hướng lên",
      prompt: "Tính $I = \\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z\\,dx\\,dy$, với $S: z=x^2+y^2,\\; 0\\le z\\le 4$, hướng lên trên.",
      hint: "Hướng lên trên: $(-2x, -2y, 1) \\implies (-2r^2 + r^2)\\,dx\\,dy = -r^2\\,dx\\,dy$.",
      steps: "$I = -2\\pi\\int_0^2 r^3\\,dr = -2\\pi \\cdot 4 = -8\\pi$.",
      answer: "$-8\\pi$" },
    { id: "f2_4", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 4", title: "Bán cầu trên R = 2, trường (x², y², z)",
      prompt: "Tính $I = \\iint_S x^2\\,dy\\,dz + y^2\\,dz\\,dx + z\\,dx\\,dy$, với $S$ là bán cầu $x^2+y^2+z^2=4, z\\ge 0$, hướng ra ngoài.",
      hint: "$\\mathbf{n} = \\frac{1}{2}(x,y,z) \\implies \\mathbf{F}\\cdot\\mathbf{n} = \\frac{x^3+y^3+z^2}{2}$. Do đối xứng, tích phân của $x^3, y^3$ bằng $0$.",
      steps: "$I = \\iint_S \\frac{z^2}{2}\\,dS = \\frac{1}{2}\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2} 4\\cos^2\\phi \\cdot 4\\sin\\phi\\,d\\phi = \\frac{16\\pi}{3}$.",
      answer: "$\\dfrac{16\\pi}{3}$" },
    { id: "f2_5", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 5", title: "Mặt nón hướng RA NGOÀI khối nón (bẫy dấu!)",
      prompt: "Tính $I = \\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: z=\\sqrt{x^2+y^2},\\; 0\\le z\\le 2$, hướng ra ngoài khối nón.",
      hint: "Chú ý bẫy dấu: khối nón nằm phía trên mặt nón, nên hướng ra ngoài khối nón là hướng XUỐNG DƯỚI ($n_z < 0$): $(z_x, z_y, -1) = (\\frac{x}{r}, \\frac{y}{r}, -1)$.",
      steps: "$I = \\iint_{r\\le 2} (r - r^2)\\,dx\\,dy = 2\\pi\\int_0^2 (r^2 - r^3)\\,dr = 2\\pi\\left(\\frac{8}{3} - 4\\right) = -\\frac{8\\pi}{3}$.",
      answer: "$-\\dfrac{8\\pi}{3}$" },
    { id: "f2_6", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 6", title: "Gauss trên mặt cầu R = 2",
      prompt: "Dùng Định lý Gauss tính $I = \\iint_S x^3\\,dy\\,dz + y^3\\,dz\\,dx + z^3\\,dx\\,dy$, với $S: x^2+y^2+z^2=4$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 3\\rho^2$ (trùng Bộ 1 – Bài 12).",
      steps: "$I = 4\\pi\\int_0^2 3\\rho^4\\,d\\rho = \\frac{384\\pi}{5}$.",
      answer: "$\\dfrac{384\\pi}{5}$" },
    { id: "f2_7", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 7", title: "Gauss trên hình hộp [0,1]×[0,2]×[0,3]",
      prompt: "Tính $I = \\iint_S xy\\,dy\\,dz + yz\\,dz\\,dx + zx\\,dx\\,dy$, với $S$ là mặt biên hình hộp $[0,1]\\times[0,2]\\times[0,3]$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = y + z + x$.",
      steps: "$I = \\int_0^1\\int_0^2\\int_0^3 (x+y+z)\\,dz\\,dy\\,dx = \\left(\\frac{1}{2} + 1 + \\frac{3}{2}\\right)\\cdot 6 = 18$.",
      answer: "$18$" },
    { id: "f2_8", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 8", title: "Gauss trên tứ diện x+y+z ≤ 2",
      prompt: "Tính $I = \\iint_S x^2\\,dy\\,dz + y^2\\,dz\\,dx + z^2\\,dx\\,dy$, với $S$ là mặt kín giới hạn bởi $x=0, y=0, z=0, x+y+z=2$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 2(x+y+z)$ trên tứ diện $V$.",
      steps: "$I = 2\\int_0^2\\int_0^{2-x}\\int_0^{2-x-y} (x+y+z)\\,dz\\,dy\\,dx = 4$.",
      answer: "$4$" },
    { id: "f2_9", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 9", title: "Gauss trên khối trụ x²+y² ≤ 4, 0 ≤ z ≤ 3",
      prompt: "Tính $I = \\iint_S x^3\\,dy\\,dz + y^3\\,dz\\,dx + z^2\\,dx\\,dy$, với $S$ là toàn bộ mặt biên khối trụ $x^2+y^2\\le 4, 0\\le z\\le 3$, hướng ra ngoài.",
      hint: "$\\operatorname{div}\\mathbf{F} = 3(x^2+y^2) + 2z = 3r^2 + 2z$.",
      steps: "$I = 2\\pi\\int_0^3\\int_0^2 (3r^3 + 2zr)\\,dr\\,dz = 2\\pi\\int_0^3 (12 + 4z)\\,dz = 2\\pi(36 + 18) = 108\\pi$.",
      answer: "$108\\pi$" },
    { id: "f2_10", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 10", title: "Gauss + đáy phụ trên bán cầu R = 3",
      prompt: "Tính $I = \\iint_S x\\,dy\\,dz + y\\,dz\\,dx + (z+1)\\,dx\\,dy$, với $S$ là mặt bán cầu $x^2+y^2+z^2=9, z\\ge 0$, hướng ra ngoài.",
      hint: "Bổ sung đáy $S_2: z=0, r\\le 3, \\mathbf{n}_2=(0,0,-1)$. $\\operatorname{div}\\mathbf{F} = 3$.",
      steps: "$\\iiint_V 3\\,dV = 3\\cdot\\frac{2}{3}\\pi(3^3) = 54\\pi$; $\\iint_{S_2} -(0+1)\\,dx\\,dy = -9\\pi \\implies I = 54\\pi - (-9\\pi) = 63\\pi$.",
      answer: "$63\\pi$" },
    { id: "f2_11", cat: "surf2_b", num: "Mặt II (Bộ 2) – Bài 11", title: "Gauss trên paraboloid z = 4 - x² - y² (z ≥ 0)",
      prompt: "Tính $I = \\iint_S x\\,dy\\,dz + y\\,dz\\,dx + z^2\\,dx\\,dy$, với $S: z=4-x^2-y^2, z\\ge 0$, hướng lên trên.",
      hint: "Bổ sung đáy $S_2: z=0, r\\le 2$. Trên $S_2$, $R = z^2 = 0$ nên thông lượng qua đáy bằng $0$!",
      steps: "$\\operatorname{div}\\mathbf{F} = 2 + 2z$. $I = \\iiint_V (2+2z)\\,dV = 2\\pi\\int_0^2 r\\big[2z+z^2\\big]_0^{4-r^2}dr = \\frac{112\\pi}{3}$.",
      answer: "$\\dfrac{112\\pi}{3}$" }
  ],

  flashcards: [
    { q: "Công thức đổi biến tọa độ cực cho tích phân 2 lớp?",
      a: "$x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; dx\\,dy = r\\,dr\\,d\\theta$." },
    { q: "Công thức Định lý Green và quy ước chiều của biên $C$?",
      a: "$\\oint_C P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy$. Chiều dương là ngược chiều kim đồng hồ (miền $D$ nằm bên trái)." },
    { q: "Khi nào công của trường lực $\\mathbf{F}=(P,Q)$ trên mọi đường cong kín bằng $0$?",
      a: "Khi $P, Q \\in C^1$ trên miền đơn liên chứa $D$ và $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$ (trường bảo toàn)." },
    { q: "Công thức diện tích mặt cong $S: z = f(x,y)$ trên miền $D$?",
      a: "$A(S) = \\iint_D \\sqrt{1 + (f_x)^2 + (f_y)^2}\\,dx\\,dy$." },
    { q: "Hai vector tiếp tuyến dùng để thiết lập công thức diện tích mặt $z = f(x,y)$ (Câu 3)?",
      a: "$\\mathbf{u} = (\\Delta x, 0, f_x\\Delta x)$ và $\\mathbf{v} = (0, \\Delta y, f_y\\Delta y) \\implies |\\mathbf{u}\\times\\mathbf{v}| = \\sqrt{1+f_x^2+f_y^2}\\,\\Delta x\\Delta y$." },
    { q: "Yếu tố diện tích $dS$ của mặt cầu bán kính $R$ và mặt trụ bán kính $R$?",
      a: "Mặt cầu: $dS = R^2\\sin\\phi\\,d\\phi\\,d\\theta$. Mặt trụ $x^2+y^2=R^2$: $dS = R\\,d\\theta\\,dz$." },
    { q: "Yếu tố diện tích $dS$ của mặt nón $z = k\\sqrt{x^2+y^2}$?",
      a: "$z_x = \\frac{kx}{r}, z_y = \\frac{ky}{r} \\implies dS = \\sqrt{1 + k^2}\\,dx\\,dy = \\sqrt{1+k^2}\\,r\\,dr\\,d\\theta$." },
    { q: "Công thức tính tích phân mặt loại II cho đồ thị $z = f(x,y)$?",
      a: "$\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\pm \\iint_D (-P f_x - Q f_y + R)\\,dx\\,dy$ (dấu $+$ nếu hướng lên trên, dấu $-$ nếu hướng xuống dưới)." },
    { q: "Bẫy dấu mặt nón $z = \\sqrt{x^2+y^2}$: hướng RA NGOÀI khối nón là lên trên hay xuống dưới?",
      a: "Hướng <strong>XUỐNG DƯỚI</strong> ($n_z < 0$), vì khối nón nằm phía trên mặt nón $z \\ge \\sqrt{x^2+y^2}$." },
    { q: "Công thức Định lý Gauss–Ostrogradsky?",
      a: "$\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V \\left(\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}\\right) dV$ ($S$ kín, $\\mathbf{n}$ hướng ra ngoài)." },
    { q: "Cách xử lý khi dùng Định lý Gauss cho mặt bán cầu hở $S_1$ ($z \\ge 0$, hướng ra ngoài)?",
      a: "Bổ sung đĩa đáy $S_2: z=0, x^2+y^2\\le R^2$ với $\\mathbf{n}_2 = (0,0,-1)$, rồi tính $\\iint_{S_1} = \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV - \\iint_{S_2} \\mathbf{F}\\cdot\\mathbf{n}_2\\,dS$." },
    { q: "Đổi biến tọa độ cực suy rộng cho hình elip $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} \\le 1$?",
      a: "$x = a r\\cos\\theta,\\; y = b r\\sin\\theta$ ($0\\le r\\le 1,\\; 0\\le\\theta\\le 2\\pi$), Jacobian $J = abr$." }
  ]
};
