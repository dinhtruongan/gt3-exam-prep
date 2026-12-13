# TÀI LIỆU ÔN THI CUỐI KỲ GIẢI TÍCH III (MAT2503)

**Đơn vị:** Trường Đại học Khoa học Tự nhiên – ĐHQGHN (Hệ KHMT & KHDL – 2 tín chỉ)  
**Thời gian thi:** 90 phút (tự luận, không sử dụng tài liệu)  
**Nguồn tổng hợp:** Đề mẫu 1, Đề mẫu 2 (`Finalexam_GT3_2026_2027`) và 3 bộ bài tập (56 bài: Định lý Green, Tích phân mặt loại I, Tích phân mặt loại II & Định lý Gauss).  
*Toàn bộ đáp số đã được kiểm chứng bằng tính toán ký hiệu (SymPy).*

---

## PHẦN 1. CẤU TRÚC ĐỀ THI & CHIẾN LƯỢC LÀM BÀI (90 PHÚT)

Qua phân tích 2 đề mẫu chuẩn của khoa, đề thi cuối kỳ gồm **4 câu tự luận** cố định cấu trúc:

| Câu | Nội dung trọng tâm | Kỹ năng bắt buộc | Thời gian gợi ý |
| :--- | :--- | :--- | :---: |
| **Câu 1** | **a)** Đổi thứ tự tích phân 2 lớp (vẽ miền + đổi cận + tính)<br>**b)** Tính thể tích khối bằng tích phân 2 lớp (tọa độ cực) | Vẽ đúng miền phẳng $D$, đảo cận không nhầm, đổi sang tọa độ cực nhớ Jacobian $r$ | 20 phút |
| **Câu 2** | **a)** Viết công lực dưới dạng tích phân đường loại II<br>**b)** Phát biểu Định lý Green + Áp dụng tính công trên tam giác kín | Nhớ chiều dương (ngược chiều kim đồng hồ), phát biểu đủ giả thiết Định lý Green | 20 phút |
| **Câu 3** | Thiết lập công thức diện tích mặt cong $z = f(x,y)$ + Áp dụng tính diện tích mặt cụ thể | Trình bày ngắn gọn cách xấp xỉ mặt phẳng tiếp xúc để rút ra $\sqrt{1+f_x^2+f_y^2}$, tính tích phân tọa độ cực | 20 phút |
| **Câu 4** | Phát biểu Định lý Gauss + Áp dụng tính thông lượng qua mặt bán cầu hở $S_1$ | **Bổ sung mặt đáy phụ $S_2$** ($z=0$, hướng xuống dưới $\mathbf{n}_2 = (0,0,-1)$), lấy $\iiint_V \operatorname{div}\mathbf{F}\,dV - \iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS$ | 25 phút |

### 6 Lỗi hay mất điểm nhất cần tránh
1. **Quên Jacobian $r$** khi đổi sang tọa độ cực ($dx\,dy = r\,dr\,d\theta$), hoặc $r^2\sin\phi$ trong tọa độ cầu.
2. **Nhầm chiều đường cong trong Định lý Green:** Chiều dương là ngược chiều kim đồng hồ (đi dọc biên, miền $D$ nằm bên trái). Nếu đi ngược lại phải thêm dấu trừ.
3. **Nhầm hướng pháp tuyến trong Tích phân mặt loại II:**
   - Mặt $z = f(x,y)$ hướng **lên trên** ($n_z > 0$): $\mathbf{n}\,dS = (-f_x, -f_y, 1)\,dx\,dy$.
   - Mặt $z = f(x,y)$ hướng **xuống dưới** ($n_z < 0$): $\mathbf{n}\,dS = (f_x, f_y, -1)\,dx\,dy$.
   - Đặc biệt: Mặt nón $z = \sqrt{x^2+y^2}$ hướng **ra ngoài khối nón** là hướng **xuống dưới** ($n_z < 0$)!
4. **Dùng Định lý Gauss cho mặt hở mà quên trừ mặt đáy phụ:** Nếu $S_1$ là bán cầu trên ($z \ge 0$), phải đóng kín bằng đĩa đáy $S_2: z=0, x^2+y^2 \le R^2$ với pháp tuyến ngoài là $\mathbf{n}_2 = (0,0,-1)$, rồi tính:
   $$\iint_{S_1} \mathbf{F}\cdot d\mathbf{S} = \iiint_V \operatorname{div}\mathbf{F}\,dV - \iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS.$$
5. **Quên xét tính suy rộng** ở Câu 3 Đề 1 khi $z = \sqrt{1-x^2-y^2}$ có đạo hàm không xác định trên biên $r = 1$ (cần viết giới hạn $\lim_{\varepsilon \to 0^+} \int_0^{1-\varepsilon}$).
6. **Phát biểu định lý thiếu giả thiết:** Luôn nêu đủ điều kiện khả vi liên tục ($C^1$), biên trơn từng khúc, định hướng dương.

---

## PHẦN 2. HỆ THỐNG LÝ THUYẾT & PHÁT BIỂU CHUẨN ĐI THI

### 1. Tích phân 2 lớp & Đổi biến tọa độ cực
- **Định lý Fubini (Đổi thứ tự tích phân):** Nếu $f(x,y)$ liên tục trên miền đóng, bị chặn $D$:
  $$D = \{a \le x \le b,\, g_1(x) \le y \le g_2(x)\} = \{c \le y \le d,\, h_1(y) \le x \le h_2(y)\}$$
  thì
  $$\iint_D f(x,y)\,dx\,dy = \int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\right)dx = \int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\right)dy.$$
- **Tọa độ cực:** $x = r\cos\theta,\; y = r\sin\theta,\; x^2+y^2 = r^2,\; dx\,dy = r\,dr\,d\theta$.
- **Thể tích hình khối** nằm giữa $z = g_1(x,y)$ và $z = g_2(x,y)$ ($g_2 \ge g_1$) trên miền $D \subset Oxy$:
  $$V = \iint_D \big(g_2(x,y) - g_1(x,y)\big)\,dx\,dy.$$

### 2. Tích phân đường loại II & Định lý Green (Chuẩn Câu 2)
- **Công của trường lực** $\mathbf{F}(x,y) = P(x,y)\mathbf{i} + Q(x,y)\mathbf{j}$ dịch chuyển chất điểm dọc đường cong $C$:
  $$W = \int_C \mathbf{F}\cdot d\mathbf{r} = \int_C P(x,y)\,dx + Q(x,y)\,dy.$$
- **Phát biểu chuẩn Định lý Green:**
  > Cho $D \subset \mathbb{R}^2$ là miền phẳng đóng, bị chặn, có biên $C = \partial D$ là đường cong kín đơn, trơn từng khúc, được định hướng dương (ngược chiều kim đồng hồ, sao cho khi đi dọc theo $C$ thì miền $D$ luôn nằm bên trái). Nếu các hàm $P(x,y), Q(x,y)$ có các đạo hàm riêng cấp một liên tục trên một miền mở chứa $D$, thì:
  > $$\oint_C P(x,y)\,dx + Q(x,y)\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dx\,dy.$$
- **Hệ quả (Trường bảo toàn):** Nếu $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ trên miền đơn liên chứa $D$ thì $\oint_C P\,dx + Q\,dy = 0$.

### 3. Thiết lập công thức diện tích mặt cong $S: z = f(x,y)$ (Chuẩn Câu 3)
> **Cách trình bày thiết lập công thức để đạt điểm tối đa:**
> 1. Giả sử $z = f(x,y)$ có các đạo hàm riêng $f_x, f_y$ liên tục trên miền đóng, bị chặn $D \subset Oxy$.
> 2. Chia miền $D$ thành lưới các hình chữ nhật nhỏ $D_{ij}$ kích thước $\Delta x_i \times \Delta y_j$ với điểm chọn $(x_i, y_j) \in D_{ij}$, tương ứng với điểm $P_{ij}(x_i, y_j, f(x_i, y_j)) \in S$.
> 3. Xấp xỉ mảnh mặt cong $S_{ij}$ phía trên $D_{ij}$ bởi hình bình hành nằm trên mặt phẳng tiếp xúc với $S$ tại $P_{ij}$, tạo bởi hai vector tiếp tuyến dọc theo phương $Ox$ và $Oy$:
>    $$\mathbf{u} = \Delta x_i\,\mathbf{i} + f_x(x_i, y_j)\Delta x_i\,\mathbf{k}, \qquad \mathbf{v} = \Delta y_j\,\mathbf{j} + f_y(x_i, y_j)\Delta y_j\,\mathbf{k}.$$
> 4. Diện tích hình bình hành tiếp xúc là độ dài tích có hướng $|\mathbf{u} \times \mathbf{v}|$:
>    $$\mathbf{u} \times \mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \Delta x_i & 0 & f_x\Delta x_i \\ 0 & \Delta y_j & f_y\Delta y_j \end{vmatrix} = \big(-f_x\,\mathbf{i} - f_y\,\mathbf{j} + \mathbf{k}\big)\Delta x_i\Delta y_j,$$
>    $$\Delta S_{ij} \approx |\mathbf{u} \times \mathbf{v}| = \sqrt{1 + \big(f_x(x_i, y_j)\big)^2 + \big(f_y(x_i, y_j)\big)^2}\,\Delta x_i\Delta y_j.$$
> 5. Lấy tổng trên toàn miền và cho đường kính phân hoạch $\to 0$, ta thu được công thức diện tích mặt cong $S$:
>    $$A(S) = \iint_D \sqrt{1 + \left(\frac{\partial f}{\partial x}\right)^2 + \left(\frac{\partial f}{\partial y}\right)^2}\,dx\,dy.$$

### 4. Tích phân mặt loại I & Loại II
- **Tích phân mặt loại I:**
  - Nếu $S: z = f(x,y)$ trên $D$: $dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$.
  - Nếu $S$ là mặt cầu bán kính $R$: $dS = R^2 \sin\phi\,d\phi\,d\theta$ ($\phi \in [0,\pi], \theta \in [0,2\pi]$).
  - Nếu $S$ là mặt trụ $x^2+y^2 = R^2$: $dS = R\,d\theta\,dz$.
  - Ứng dụng: Khối lượng $M = \iint_S \rho\,dS$; tọa độ trọng tâm $\bar{z} = \frac{1}{M}\iint_S z\rho\,dS$.
- **Tích phân mặt loại II (Thông lượng):**
  $$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy.$$
  - Với mặt $S: z = f(x,y)$:
    $$\iint_S \mathbf{F}\cdot d\mathbf{S} = \pm \iint_D \big(-P f_x - Q f_y + R\big)\,dx\,dy$$
    (dấu $+$ nếu $\mathbf{n}$ hướng lên trên, dấu $-$ nếu $\mathbf{n}$ hướng xuống dưới).
- **Phát biểu chuẩn Định lý Gauss (Gauss–Ostrogradsky) (Chuẩn Câu 4):**
  > Cho $V \subset \mathbb{R}^3$ là một miền không gian đóng, bị chặn có biên $S = \partial V$ là mặt cong kín, trơn từng khúc, được định hướng dương (vector pháp tuyến đơn vị $\mathbf{n}$ hướng ra phía ngoài miền $V$). Nếu trường vector $\mathbf{F}(x,y,z) = P\mathbf{i} + Q\mathbf{j} + R\mathbf{k}$ có các thành phần $P, Q, R$ khả vi liên tục cấp một trên một miền mở chứa $V$, thì:
  > $$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_V \operatorname{div}\mathbf{F}\,dV = \iiint_V \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right) dx\,dy\,dz.$$

---

## PHẦN 3. GIẢI CHI TIẾT 2 ĐỀ THI MẪU (MAT2503)

### ĐỀ MẪU 1

#### Câu 1 (Đề mẫu 1)
**a) Đổi thứ tự và tính $I = \int_0^1 \int_y^1 \frac{\sin x}{x}\,dx\,dy$.**
- **Miền lấy tích phân:** $D = \{(x,y) : 0 \le y \le 1,\; y \le x \le 1\}$.
  Đây là hình tam giác vuông tạo bởi các đường $y = 0$, $x = 1$ và $y = x$ (các đỉnh $(0,0), (1,0), (1,1)$).
- **Đổi thứ tự tích phân:** Chiếu lên trục $Ox$: $0 \le x \le 1$; với mỗi $x$, $y$ chạy từ $0$ đến $x$.
  $$I = \int_0^1 \int_0^x \frac{\sin x}{x}\,dy\,dx = \int_0^1 \frac{\sin x}{x} \cdot x\,dx = \int_0^1 \sin x\,dx = \big[-\cos x\big]_0^1 = 1 - \cos 1.$$

**b) Thể tích hình khối bao bởi $z = 0$ và $z = 1 - x^2 - y^2$.**
- Giao tuyến của mặt paraboloid $z = 1 - x^2 - y^2$ và mặt phẳng $z = 0$ là đường tròn $x^2 + y^2 = 1$.
- Hình chiếu xuống $Oxy$ là đĩa $D = \{x^2 + y^2 \le 1\}$.
- Trong tọa độ cực ($0 \le r \le 1,\; 0 \le \theta \le 2\pi$):
  $$V = \iint_D (1 - x^2 - y^2)\,dx\,dy = \int_0^{2\pi} d\theta \int_0^1 (1 - r^2)r\,dr = 2\pi \left[\frac{r^2}{2} - \frac{r^4}{4}\right]_0^1 = 2\pi \cdot \frac{1}{4} = \frac{\pi}{2}.$$

#### Câu 2 (Đề mẫu 1)
Tam giác $A(0,0) \to B(1,0) \to C(0,1) \to A$, trường lực $\mathbf{F} = x^4\mathbf{i} + xy\mathbf{j}$.
- **a) Biểu thức công:**
  $$W = \oint_C \mathbf{F}\cdot d\mathbf{r} = \oint_C x^4\,dx + xy\,dy.$$
- **b) Phát biểu Định lý Green** (như Phần 2) và áp dụng:
  - Đường gấp khúc $A(0,0) \to B(1,0) \to C(0,1) \to A$ đi **ngược chiều kim đồng hồ** (định hướng dương), bao miền tam giác $D = \{0 \le x \le 1,\; 0 \le y \le 1 - x\}$.
  - Đặt $P(x,y) = x^4$, $Q(x,y) = xy \implies \frac{\partial Q}{\partial x} = y$, $\frac{\partial P}{\partial y} = 0$.
  - Theo Định lý Green:
    $$W = \iint_D (y - 0)\,dx\,dy = \int_0^1 \left(\int_0^{1-x} y\,dy\right)dx = \int_0^1 \frac{(1-x)^2}{2}\,dx = \left[-\frac{(1-x)^3}{6}\right]_0^1 = \frac{1}{6}.$$

#### Câu 3 (Đề mẫu 1)
- **Thiết lập công thức:** Trình bày theo Phần 2 mục 3 để được $A(S) = \iint_D \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$.
- **Áp dụng:** $z = \sqrt{1 - x^2 - y^2}$ trên đĩa $D = \{x^2 + y^2 \le 1\}$ *(lưu ý đề in $x^2+y^2=1$ là lỗi đánh máy, hiểu là hình tròn đóng $x^2+y^2 \le 1$)*.
  - Ta có $z_x = \frac{-x}{\sqrt{1-x^2-y^2}}$, $z_y = \frac{-y}{\sqrt{1-x^2-y^2}}$.
  - Suy ra $\sqrt{1 + z_x^2 + z_y^2} = \sqrt{1 + \frac{x^2+y^2}{1-x^2-y^2}} = \frac{1}{\sqrt{1 - x^2 - y^2}}$.
  - Đổi sang tọa độ cực (tích phân suy rộng tại $r = 1$):
    $$A(S) = \lim_{a \to 1^-} \int_0^{2\pi} d\theta \int_0^a \frac{r}{\sqrt{1 - r^2}}\,dr = 2\pi \lim_{a \to 1^-} \big[-\sqrt{1-r^2}\big]_0^a = 2\pi(1 - 0) = 2\pi.$$

#### Câu 4 (Đề mẫu 1)
$\mathbf{F}(x,y,z) = (x + e^{y^2}\sin z)\mathbf{i} + (y + \cos(x^3 z))\mathbf{j} + (z + x^2 + y^2)\mathbf{k}$, $S_1$: bán cầu trên $x^2+y^2+z^2=1, z \ge 0$, hướng ra ngoài.
- **Phát biểu Định lý Gauss** (như Phần 2 mục 4).
- **Áp dụng:**
  - Vì $S_1$ là mặt hở, bổ sung mặt đáy phụ $S_2: z = 0,\; x^2+y^2 \le 1$ định hướng xuống dưới ($\mathbf{n}_2 = (0,0,-1)$) để $S = S_1 \cup S_2$ là mặt kín bao khối bán cầu $V = \{x^2+y^2+z^2 \le 1,\; z \ge 0\}$.
  - Tính divergence:
    $$\operatorname{div}\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} = 1 + 1 + 1 = 3.$$
  - Tích phân trên khối $V$:
    $$\iiint_V \operatorname{div}\mathbf{F}\,dV = 3 \cdot \operatorname{Vol}(V) = 3 \cdot \left(\frac{1}{2} \cdot \frac{4}{3}\pi \cdot 1^3\right) = 2\pi.$$
  - Tích phân trên mặt đáy phụ $S_2$ ($z = 0$, $\mathbf{n}_2 = (0,0,-1)$):
    $$\iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS = \iint_{x^2+y^2 \le 1} -(0 + x^2 + y^2)\,dx\,dy = -\int_0^{2\pi} d\theta \int_0^1 r^2 \cdot r\,dr = -2\pi \cdot \frac{1}{4} = -\frac{\pi}{2}.$$
  - Suy ra thông lượng qua $S_1$:
    $$\iint_{S_1} \mathbf{F}\cdot d\mathbf{S} = \iiint_V \operatorname{div}\mathbf{F}\,dV - \iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS = 2\pi - \left(-\frac{\pi}{2}\right) = \frac{5\pi}{2}.$$

---

### ĐỀ MẪU 2

#### Câu 1 (Đề mẫu 2)
**a) Đổi thứ tự và tính $I = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$.**
- **Miền lấy tích phân:** $D = \{(x,y) : 0 \le y \le 1,\; \sqrt{y} \le x \le 1\} = \{(x,y) : 0 \le x \le 1,\; 0 \le y \le x^2\}$ (miền nằm dưới parabol $y = x^2$, trên $y = 0$, từ $x = 0$ đến $x = 1$).
- **Đổi thứ tự tích phân:**
  $$I = \int_0^1 \int_0^{x^2} \cos(x^3)\,dy\,dx = \int_0^1 x^2 \cos(x^3)\,dx.$$
- Đặt $u = x^3 \implies du = 3x^2\,dx$:
  $$I = \frac{1}{3}\int_0^1 \cos u\,du = \frac{\sin 1}{3}.$$

**b) Thể tích khối nằm dưới mặt phẳng $2x + y + z = 4$ và trên đĩa $D: x^2 + y^2 \le 1$.**
- Trên $D$, ta có $z = 4 - 2x - y \ge 4 - 2(1) - 1 = 1 > 0$.
- Trong tọa độ cực ($0 \le r \le 1,\; 0 \le \theta \le 2\pi$):
  $$V = \iint_D (4 - 2x - y)\,dx\,dy = \int_0^{2\pi}\int_0^1 (4 - 2r\cos\theta - r\sin\theta)r\,dr\,d\theta.$$
- Vì $\int_0^{2\pi} \cos\theta\,d\theta = \int_0^{2\pi} \sin\theta\,d\theta = 0$, ta chỉ còn:
  $$V = \int_0^{2\pi} d\theta \int_0^1 4r\,dr = 2\pi \cdot \big[2r^2\big]_0^1 = 4\pi.$$

#### Câu 2 (Đề mẫu 2)
Tam giác $A(0,0) \to B(1,1) \to C(0,1) \to A$, trường lực $\mathbf{F} = \sqrt{x^2+1}\,\mathbf{i} + \tan^{-1}y\,\mathbf{j}$.
- **a) Biểu thức công:**
  $$W = \oint_C \sqrt{x^2+1}\,dx + \tan^{-1}y\,dy.$$
- **b) Phát biểu Định lý Green** và áp dụng:
  - Tam giác $A(0,0) \to B(1,1) \to C(0,1) \to A$ đi **ngược chiều kim đồng hồ** (định hướng dương).
  - Đặt $P(x,y) = \sqrt{x^2+1}$, $Q(x,y) = \tan^{-1}y$. Cả $P, Q$ đều thuộc lớp $C^1(\mathbb{R}^2)$.
  - Ta có $\frac{\partial Q}{\partial x} = 0$ và $\frac{\partial P}{\partial y} = 0$.
  - Theo Định lý Green:
    $$W = \iint_D (0 - 0)\,dx\,dy = 0.$$
  *(Nhận xét: $\mathbf{F}$ là trường lực bảo toàn nên công trên mọi đường cong kín đều bằng $0$.)*

#### Câu 3 (Đề mẫu 2)
- **Thiết lập công thức:** $A(S) = \iint_D \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$ (như Phần 2 mục 3).
- **Áp dụng:** $z = y^2 - x^2$ trên hình vành khăn $D = \{1 \le x^2 + y^2 \le 4\}$.
  - $z_x = -2x,\; z_y = 2y \implies \sqrt{1 + z_x^2 + z_y^2} = \sqrt{1 + 4x^2 + 4y^2} = \sqrt{1 + 4r^2}$.
  - Đổi sang tọa độ cực ($1 \le r \le 2,\; 0 \le \theta \le 2\pi$):
    $$A(S) = \int_0^{2\pi} d\theta \int_1^2 r\sqrt{1 + 4r^2}\,dr.$$
  - Đặt $u = 1 + 4r^2 \implies du = 8r\,dr$, $r = 1 \Rightarrow u = 5$, $r = 2 \Rightarrow u = 17$:
    $$A(S) = 2\pi \cdot \frac{1}{8} \int_5^{17} \sqrt{u}\,du = \frac{\pi}{4} \cdot \left[\frac{2}{3}u^{3/2}\right]_5^{17} = \frac{\pi(17\sqrt{17} - 5\sqrt{5})}{6}.$$

#### Câu 4 (Đề mẫu 2)
$\mathbf{F}(x,y,z) = (e^{y^2}\cos z)\mathbf{i} + \sin(x^2 z)\mathbf{j} + (1 - x^2 - y^2)\mathbf{k}$, $S_1$: bán cầu trên $x^2+y^2+z^2=1, z \ge 0$, hướng ra ngoài.
- **Phát biểu Định lý Gauss** (như Phần 2 mục 4).
- **Áp dụng:**
  - Bổ sung đĩa đáy $S_2: z = 0,\; x^2+y^2 \le 1$, pháp tuyến hướng xuống $\mathbf{n}_2 = (0,0,-1)$, tạo mặt kín $S = S_1 \cup S_2$ bao miền bán cầu $V$.
  - Tính divergence:
    $$\operatorname{div}\mathbf{F} = 0 + 0 + 0 = 0 \implies \iiint_V \operatorname{div}\mathbf{F}\,dV = 0.$$
  - Tính thông lượng qua mặt đáy phụ $S_2$:
    $$\iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS = \iint_{x^2+y^2 \le 1} -(1 - x^2 - y^2)\,dx\,dy = -\int_0^{2\pi} d\theta \int_0^1 (1 - r^2)r\,dr = -2\pi\left(\frac{1}{2} - \frac{1}{4}\right) = -\frac{\pi}{2}.$$
  - Suy ra thông lượng qua $S_1$:
    $$\iint_{S_1} \mathbf{F}\cdot d\mathbf{S} = 0 - \left(-\frac{\pi}{2}\right) = \frac{\pi}{2}.$$

---

## PHẦN 4. ĐÁP ÁN & HƯỚNG DẪN TOÀN BỘ 56 BÀI TẬP (3 FILE PDF)

### A. BÀI TẬP ĐỊNH LÝ GREEN (`BT công thức Green.pdf` – 15 bài)
*Quy ước: Các đường cong kín $C$ được định hướng dương (ngược chiều kim đồng hồ).*

| Bài | Biểu thức $Q_x - P_y$ | Thiết lập tích phân trên $D$ | Đáp số chính xác |
| :---: | :--- | :--- | :---: |
| **1** | $1 - (-1) = 2$ | $2 \cdot \text{Area}(x^2+y^2 \le 4) = 2 \cdot 4\pi$ | $8\pi$ |
| **2** | $(y^2+1) - (x^2-1) = y^2 - x^2 + 2$ | $\int_0^2 \int_0^1 (y^2 - x^2 + 2)\,dy\,dx$ | $2$ |
| **3** | $2y - (-2y) = 4y$ | $\int_0^2 \int_0^{3 - \frac{3}{2}x} 4y\,dy\,dx$ | $12$ |
| **4** | $(y^2+2) - (x^2-3) = y^2 - x^2 + 5$ | $x=2r\cos t,\, y=3r\sin t,\, J=6r$ | $\dfrac{75\pi}{2}$ |
| **5** | $3x^2 + 3y^2$ | $\int_0^2 \int_{x^2}^{2x} 3(x^2+y^2)\,dy\,dx$ | $\dfrac{648}{35}$ |
| **6** | $(3x^2-y^2)-(x^2+3y^2) = 2x^2 - 4y^2$ | $\int_0^{2\pi}\int_0^1 (2\cos^2 t - 4\sin^2 t)r^3\,dr\,dt$ | $-\dfrac{\pi}{2}$ |
| **7** | $2x + 2y$ | $\int_0^{\pi/2}\int_0^2 2r(\cos t + \sin t)r\,dr\,dt$ | $\dfrac{32}{3}$ |
| **8** | $(3x^2+y^2)-(x^2-3y^2) = 2x^2 + 4y^2$ | $\int_0^1 \int_{x^2}^{\sqrt{x}} (2x^2+4y^2)\,dy\,dx$ | $\dfrac{18}{35}$ |
| **9** | $(y^2-3)-(x^2+2) = y^2 - x^2 - 5$ | $\int_0^{2\pi}\int_1^2 (r^2(\sin^2 t - \cos^2 t) - 5)r\,dr\,dt$ | $-15\pi$ |
| **10** | $y^2 - x^2 + 2$ | $\int_{-2}^2 \int_{x^2}^4 (y^2 - x^2 + 2)\,dy\,dx$ | $\dfrac{3008}{35}$ |
| **11** | $(2xy^2+3x^2)-(x^3-3y^2) = 3(x^2+y^2) + 2xy^2 - x^3$ | Tọa độ cực $r \in [0,2],\; t \in [\frac{\pi}{4}, \frac{5\pi}{4}]$ | $12\pi + \dfrac{16\sqrt{2}}{5}$ |
| **12** | $y^2 - x^2 + 2x + 2y$ | $\int_{-1}^1 \int_{x^2}^{2-x^2} (y^2 - x^2 + 2x + 2y)\,dy\,dx$ | $\dfrac{848}{105}$ |
| **13** | $y^2 - x^2 - 2$ | $x=3r\cos t,\, y=2r\sin t,\, t \in [-\frac{\pi}{2},\frac{\pi}{2}],\, J=6r$ | $-\dfrac{39\pi}{4}$ |
| **14** | $2x^2 + 4y^2$ | $\int_0^{2\pi}\int_1^3 (2\cos^2 t + 4\sin^2 t)r^3\,dr\,dt$ | $120\pi$ |
| **15** | $2xy + 4y^2$ | $\int_{-2}^1 \int_{x^2}^{2-x} (2xy + 4y^2)\,dy\,dx$ | $\dfrac{1377}{28}$ |

---

### B. BÀI TẬP TÍCH PHÂN MẶT LOẠI I (`BT tích phân mặt.pdf` – Phần 1, 15 bài)

| Bài | Yếu tố diện tích $dS$ & Biến đổi chính | Đáp số chính xác |
| :---: | :--- | :---: |
| **1** | $z = 3-x-y \implies dS = \sqrt{3}\,dx\,dy$; trên $S$, $x+y+z=3$; diện tích tam giác đáy $= \frac{9}{2}$ | $\dfrac{27\sqrt{3}}{2}$ |
| **2** | $z = 4-2x-y \implies dS = \sqrt{6}\,dx\,dy$; $\sqrt{6}\int_0^2 \int_0^{4-2x} xy\,dy\,dx$ | $\dfrac{8\sqrt{6}}{3}$ |
| **3** | $z = x+y \implies dS = \sqrt{3}\,dx\,dy$; $\sqrt{3}\int_0^{2\pi}\int_0^1 r^3\,dr\,d\theta$ | $\dfrac{\sqrt{3}\pi}{2}$ |
| **4** | Tọa độ cầu $R=2$: $z=2\cos\phi,\; dS=4\sin\phi\,d\phi\,d\theta$, $\phi \in [0,\frac{\pi}{2}]$ | $8\pi$ |
| **5** | Tọa độ cầu $R=3$: $x^2+y^2=9\sin^2\phi,\; dS=9\sin\phi\,d\phi\,d\theta$, $\phi \in [0,\pi]$ | $216\pi$ |
| **6** | Tọa độ cầu $R=1$, $\phi,\theta \in [0,\frac{\pi}{2}]$: $\int_0^{\pi/2}\sin^3\phi\cos\phi\,d\phi \int_0^{\pi/2}\sin\theta\cos\theta\,d\theta$ | $\dfrac{1}{8}$ |
| **7** | Mặt trụ $R=2$: $x=2\cos t,\; dS = 2\,dt\,dz$, $t\in[0,2\pi], z\in[0,3]$ | $60\pi$ |
| **8** | Mặt trụ $y^2+z^2=4$: $y=2\cos t, z=2\sin t, t\in[0,\frac{\pi}{2}], x\in[0,2], dS=2\,dt\,dx$ | $8$ |
| **9** | Mặt nón $z=r \implies dS = \sqrt{2}\,r\,dr\,dt$, $r \in [0,2]$ | $8\sqrt{2}\pi$ |
| **10** | Mặt nón $z=2r \implies dS = \sqrt{5}\,r\,dr\,dt$, $x^2+y^2+z^2=5r^2$, $r \in [\frac{1}{2}, 2]$ | $\dfrac{1275\sqrt{5}\pi}{32}$ |
| **11** | Paraboloid $z=r^2 \implies dS = \sqrt{1+4r^2}\,r\,dr\,dt$, $r\in[0,1]$; đặt $u=1+4r^2$ | $\dfrac{\pi(25\sqrt{5}+1)}{60}$ |
| **12** | $z=4-r^2, r\in[0,2]$: $2\pi\int_0^2 r\sqrt{1+4r^2}\,dr$ | $\dfrac{\pi(17\sqrt{17}-1)}{6}$ |
| **13** | $dS = \sqrt{1+4x^2+4y^2}\,dx\,dy$ triệt tiêu mẫu $\implies \iint_{x^2+y^2\le 4} 1\,dx\,dy$ | $4\pi$ |
| **14** | Mặt trụ $R=3$: $\rho = 10 + z^2$, $dS = 3\,dt\,dz$, $z\in[0,2], t\in[0,2\pi]$ | $136\pi$ |
| **15** | $M = \iint_S z\,dS = \pi R^3$; $M_z = \iint_S z^2\,dS = \frac{2}{3}\pi R^4$; đối xứng $\bar{x}=\bar{y}=0$ | $M = \pi R^3,\; G\left(0,0,\dfrac{2R}{3}\right)$ |

---

### C. BÀI TẬP TÍCH PHÂN MẶT LOẠI II & GAUSS – BỘ 1 (`BT tích phân mặt.pdf` – Phần 2, 15 bài)

| Bài | Hướng pháp tuyến & Công thức rút gọn | Đáp số chính xác |
| :---: | :--- | :---: |
| **1** | $z=2-x-y$, lên trên: $(x+y+z)\,dx\,dy = 2\,dx\,dy$ trên tam giác diện tích $2$ | $4$ |
| **2** | $z=\frac{6-x-2y}{3}$, **xuống dưới**: $-\left(\frac{1}{3}x^2 + \frac{2}{3}y^2 + z^2\right)dx\,dy$ | $-33$ |
| **3** | $z=2-x-y$, lên trên: $(yz+zx+xy)\,dx\,dy$ trên $x+y \le 2, x,y\ge 0$ | $2$ |
| **4** | Mặt phẳng $x=2$, hướng $+Ox$: $\iint_{[0,1]\times[0,3]} 2\,dy\,dz$ | $6$ |
| **5** | Bán cầu trên $R=2$, ra ngoài: $\mathbf{n} = \frac{1}{2}(x,y,z) \implies \mathbf{F}\cdot\mathbf{n} = 2 \implies 2 \cdot 2\pi(2^2)$ | $16\pi$ |
| **6** | Bán cầu dưới $R=3$, ra ngoài (**xuống dưới**): $-\iint_{r\le 3} (9-r^2)\,dx\,dy$ | $-\dfrac{81\pi}{2}$ |
| **7** | Mặt trụ $R=2$, ra ngoài $\mathbf{n}=(\frac{x}{2},\frac{y}{2},0) \implies \mathbf{F}\cdot\mathbf{n} = 2z$, $dS=2\,dt\,dz$ | $36\pi$ |
| **8** | Mặt trụ $y^2+z^2=1$, $\mathbf{n}=(0,y,z) \implies \mathbf{F}\cdot\mathbf{n} = yz + xz$, tích phân theo $t\in[0,2\pi]$ triệt tiêu | $0$ |
| **9** | Mặt nón $z=r$, lên trên: $(-x\frac{x}{r} - y\frac{y}{r} + 2r)\,dx\,dy = r\,dx\,dy$, $r\in[0,2]$ | $\dfrac{16\pi}{3}$ |
| **10** | $z=4-r^2$, lên trên: $(2r^2 + (4-r^2)^2)\,dx\,dy$, $r\in[0,2]$ | $\dfrac{112\pi}{3}$ |
| **11** | $z=r^2$, **xuống dưới**: $(2r^4 - r^2)\,dx\,dy$, $r\in[0,2]$ | $\dfrac{104\pi}{3}$ |
| **12** | Gauss trên cầu $R=2$: $\operatorname{div}\mathbf{F} = 3(x^2+y^2+z^2) = 3\rho^2$; $4\pi\int_0^2 3\rho^4\,d\rho$ | $\dfrac{384\pi}{5}$ |
| **13** | Gauss trên $[0,2]^3$: $\iiint_{[0,2]^3} 2(x+y+z)\,dx\,dy\,dz$ | $48$ |
| **14** | Gauss trên trụ $r\le 2, z\in[0,3]$: $\operatorname{div}\mathbf{F} = 3r^2 + 1$ | $84\pi$ |
| **15** | Gauss + đáy phụ $S_2: z=1, r\le\sqrt{3}, \mathbf{n}_2=(0,0,-1)$: $\iiint_V 3(r^2+z^2)\,dV = \frac{297\pi}{4}$, $\iint_{S_2} = -3\pi$ | $\dfrac{309\pi}{4}$ |

---

### D. BÀI TẬP TÍCH PHÂN MẶT LOẠI II & GAUSS – BỘ 2 (`BT tich phan mat loai II.pdf` – 11 bài)

| Bài | Phương pháp & Biến đổi chính | Đáp số chính xác |
| :---: | :--- | :---: |
| **1** | $z=1-x-y$, lên trên: $\iint_{x+y\le 1} 1\,dx\,dy$ | $\dfrac{1}{2}$ |
| **2** | $z=\frac{6-x-2y}{3}$, **lên trên** (ngược dấu với Bộ 1 Bài 2) | $33$ |
| **3** | $z=r^2$, lên trên: $(-2r^2 + r^2)\,dx\,dy = -r^2\,dx\,dy$, $r\in[0,2]$ | $-8\pi$ |
| **4** | Bán cầu trên $R=2$, $\mathbf{n}=\frac{1}{2}(x,y,z)$: $\iint \frac{x^3+y^3+z^2}{2}\,dS$ ($x^3, y^3$ triệt tiêu do đối xứng) | $\dfrac{16\pi}{3}$ |
| **5** | Mặt nón $z=r$, **ra ngoài khối nón = xuống dưới**: $(r - r^2)\,dx\,dy$, $r\in[0,2]$ | $-\dfrac{8\pi}{3}$ |
| **6** | Gauss trên cầu $R=2$ (trùng Bộ 1 Bài 12) | $\dfrac{384\pi}{5}$ |
| **7** | Gauss trên hộp $[0,1]\times[0,2]\times[0,3]$: $\operatorname{div}\mathbf{F} = x + y + z$ | $18$ |
| **8** | Gauss trên tứ diện $x,y,z \ge 0, x+y+z \le 2$: $\operatorname{div}\mathbf{F} = 2(x+y+z)$ | $4$ |
| **9** | Gauss trên trụ $r\le 2, z\in[0,3]$: $\operatorname{div}\mathbf{F} = 3r^2 + 2z$ | $108\pi$ |
| **10** | Gauss + đáy phụ $S_2: z=0, r\le 3, \mathbf{n}_2=(0,0,-1)$: $\iiint_V 3\,dV = 54\pi$, $\iint_{S_2} (-1)\,dS = -9\pi$ | $63\pi$ |
| **11** | Gauss + đáy $z=0$ (đáy có $R=z^2=0$ nên tích phân đáy $=0$): $\iiint_V (2+2z)\,dV$ | $\dfrac{112\pi}{3}$ |
