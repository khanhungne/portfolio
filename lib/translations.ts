export type Locale = "en" | "vi";
export type SiteTheme = "dark" | "light";

const vi: Record<string, string> = {
  "Skip to content": "Bỏ qua để đến nội dung",
  "English": "Tiếng Anh",
  "Vietnamese": "Tiếng Việt",
  "Dark mode": "Giao diện tối",
  "Light mode": "Giao diện sáng",
  "Switch to dark mode": "Chuyển sang giao diện tối",
  "Switch to light mode": "Chuyển sang giao diện sáng",
  "Language and appearance": "Ngôn ngữ và giao diện",
  "Home": "Trang chủ",
  "Instagram": "Instagram",
  "TikTok": "TikTok",
  "Email": "Email",

  "Two worlds. One identity.": "Hai thế giới. Một bản sắc.",
  "Hi, I’m Hung.": "Xin chào, mình là Hưng.",
  "Hi, I’m": "Xin chào, mình là",
  "I build systems. I create images.": "Mình xây dựng hệ thống và sáng tạo hình ảnh.",
  "Systems, APIs, and business logic built to last.":
    "Hệ thống, API và logic nghiệp vụ được xây dựng bền vững.",
  "Presence, form, and stories made visible.":
    "Thần thái, hình thể và câu chuyện được thể hiện qua khung hình.",
  "Choose a portfolio": "Chọn hồ sơ năng lực",
  "Choose your side": "Chọn lĩnh vực bạn muốn xem",
  "Developer": "Lập trình viên",
  "Model": "Người mẫu",
  "Build": "Xây dựng",
  "Frame": "Khung hình",
  "Contact": "Liên hệ",
  "Developer × Model · Vietnam": "Lập trình viên × Người mẫu · Việt Nam",

  "About": "Giới thiệu",
  "Skills": "Kỹ năng",
  "Projects": "Dự án",
  "Experience": "Kinh nghiệm",
  "Portfolio": "Hồ sơ ảnh",
  "Stats": "Thông số",
  "Developer navigation": "Điều hướng trang lập trình viên",
  "Model navigation": "Điều hướng trang người mẫu",
  "Mobile developer navigation": "Điều hướng di động trang lập trình viên",
  "Mobile model navigation": "Điều hướng di động trang người mẫu",
  "Open menu": "Mở menu",
  "Close menu": "Đóng menu",
  "View model portfolio": "Xem hồ sơ người mẫu",
  "View developer portfolio": "Xem hồ sơ lập trình viên",

  "About / 01": "Giới thiệu / 01",
  "Backend developer building reliable systems.":
    "Lập trình viên backend xây dựng những hệ thống đáng tin cậy.",
  "Backend engineer building secure, maintainable business systems.":
    "Kỹ sư backend xây dựng hệ thống nghiệp vụ an toàn và dễ bảo trì.",
  "I’m a Backend / Full-stack Developer focused on C#, ASP.NET, SQL Server and Node.js. I build RESTful APIs, handle real-world business logic and create scalable, maintainable systems.":
    "Mình là lập trình viên Backend / Full-stack, tập trung vào C#, ASP.NET, SQL Server và Node.js. Mình xây dựng RESTful API, xử lý logic nghiệp vụ thực tế và phát triển các hệ thống dễ mở rộng, dễ bảo trì.",
  "Backend-focused software engineer with production experience in C#/.NET, SQL Server, banking integrations and full-stack delivery. I design robust APIs, translate complex workflows into maintainable services and optimize data access for reliable performance.":
    "Kỹ sư phần mềm định hướng backend, có kinh nghiệm thực tế với C#/.NET, SQL Server, tích hợp ngân hàng và phát triển full-stack. Mình thiết kế API vững chắc, chuyển hóa quy trình nghiệp vụ phức tạp thành dịch vụ dễ bảo trì và tối ưu truy cập dữ liệu để bảo đảm hiệu năng ổn định.",
  "Based in Vietnam": "Làm việc tại Việt Nam",
  "Available for opportunities": "Sẵn sàng cho cơ hội mới",
  "Backend focused": "Tập trung Backend",
  "View projects": "Xem dự án",
  "Download CV": "Tải CV",
  "Backend / Full-stack": "Backend / Full-stack",
  "Frame 01": "Khung 01",
  "Scroll to inspect": "Cuộn để khám phá",

  "Technical index / 02": "Năng lực kỹ thuật / 02",
  "Tools for dependable systems.": "Công cụ để xây dựng hệ thống bền vững.",
  "Software stack for dependable systems.": "Nền tảng phần mềm cho những hệ thống bền vững.",
  "Technical capabilities across the delivery lifecycle.":
    "Năng lực kỹ thuật xuyên suốt vòng đời phát triển sản phẩm.",
  "Engineering profile": "Hồ sơ kỹ thuật",
  "Core focus": "Trọng tâm",
  "Scalable systems": "Hệ thống có khả năng mở rộng",
  "Clean architecture": "Kiến trúc sạch",
  "Reliable software": "Phần mềm đáng tin cậy",
  "Software Engineer": "Kỹ sư phần mềm",
  "Backend Developer": "Lập trình viên Backend",
  "Languages": "Ngôn ngữ lập trình",
  "Programming Languages": "Ngôn ngữ lập trình",
  "Strong foundations for type-safe backend development and modern web delivery.":
    "Nền tảng vững chắc cho phát triển backend an toàn kiểu dữ liệu và ứng dụng web hiện đại.",
  "Backend": "Backend",
  "Backend Engineering": "Kỹ thuật Backend",
  "API and service development for business-critical workflows and integrations.":
    "Phát triển API và dịch vụ cho các quy trình nghiệp vụ và tích hợp quan trọng.",
  "Frontend": "Frontend",
  "Frontend Delivery": "Phát triển Frontend",
  "Responsive, maintainable interfaces that connect cleanly to backend services.":
    "Giao diện responsive, dễ bảo trì và kết nối mạch lạc với các dịch vụ backend.",
  "Database": "Cơ sở dữ liệu",
  "Data & Persistence": "Dữ liệu & Lưu trữ",
  "Relational data modeling, efficient access patterns and query optimization.":
    "Mô hình hóa dữ liệu quan hệ, tổ chức truy cập hiệu quả và tối ưu truy vấn.",
  "Architecture & Engineering": "Kiến trúc & Kỹ thuật phần mềm",
  "Architecture & Security": "Kiến trúc & Bảo mật",
  "Maintainable application structure with explicit boundaries and secure access.":
    "Cấu trúc ứng dụng dễ bảo trì với ranh giới rõ ràng và cơ chế truy cập an toàn.",
  "Open banking": "Ngân hàng mở",
  "Overview": "Tổng quan",
  "Transfers": "Chuyển tiền",
  "Payroll": "Bảng lương",
  "History": "Lịch sử",
  "Transaction flow": "Luồng giao dịch",
  "24/7 transfers": "Chuyển tiền 24/7",
  "Validated · realtime": "Đã xác thực · thời gian thực",
  "Work, made clear.": "Công việc, được trình bày rõ ràng.",
  "Stories in progress.": "Những câu chuyện đang được viết.",
  "Role based · API": "Phân quyền · API",
  "Recent posts": "Bài viết gần đây",
  "Clean systems": "Hệ thống tinh gọn",
  "API field notes": "Ghi chú thực tế về API",
  "Architecture log": "Nhật ký kiến trúc",
  "Published": "Đã đăng",
  "Draft": "Bản nháp",
  "Review": "Đang duyệt",

  "Selected work / 03": "Dự án tiêu biểu / 03",
  "Built around real constraints.": "Được xây dựng từ những yêu cầu thực tế.",
  "Engineering work shaped by real constraints.":
    "Sản phẩm kỹ thuật được định hình từ những ràng buộc thực tế.",
  "View case study": "Xem chi tiết dự án",
  "Private enterprise project": "Dự án doanh nghiệp bảo mật",
  "Enterprise Banking Integration": "Tích hợp ngân hàng doanh nghiệp",
  "Responsive Web Development": "Phát triển web responsive",
  "Full-stack Application": "Ứng dụng Full-stack",
  "Full-stack Developer": "Lập trình viên Full-stack",
  "Frontend Developer": "Lập trình viên Frontend",
  "Integrated BIDV Digital Banking services into the Tasken enterprise management platform. Developed APIs and backend services for real-time transactions, payroll processing, transaction history and 24/7 transfers.":
    "Tích hợp dịch vụ Ngân hàng số BIDV vào nền tảng quản trị doanh nghiệp Tasken. Phát triển API và dịch vụ backend cho giao dịch thời gian thực, xử lý lương, lịch sử giao dịch và chuyển tiền 24/7.",
  "Developed and optimized responsive landing pages from UI/UX designs, ensuring visual accuracy and cross-device compatibility.":
    "Phát triển và tối ưu landing page responsive từ thiết kế UI/UX, bảo đảm độ chính xác giao diện và khả năng tương thích đa thiết bị.",
  "A full-stack blog platform where users can create, manage and interact with posts.":
    "Nền tảng blog full-stack cho phép người dùng tạo, quản lý và tương tác với bài viết.",
  "Designed and integrated RESTful APIs.": "Thiết kế và tích hợp RESTful API.",
  "Handled banking workflows and transaction accuracy.":
    "Xử lý quy trình ngân hàng và bảo đảm độ chính xác giao dịch.",
  "Optimized SQL queries and API response time.":
    "Tối ưu truy vấn SQL và thời gian phản hồi API.",
  "Improved response performance by approximately 20–30%.":
    "Cải thiện hiệu năng phản hồi khoảng 20–30%.",
  "Tested and stabilized banking integrations.":
    "Kiểm thử và ổn định các tích hợp ngân hàng.",
  "Responsive desktop, tablet and mobile layouts.":
    "Giao diện responsive cho desktop, tablet và mobile.",
  "UI implementation based on design specifications.":
    "Hiện thực giao diện theo đúng đặc tả thiết kế.",
  "Improved usability and visual consistency.":
    "Cải thiện khả năng sử dụng và tính nhất quán hình ảnh.",
  "Role-based authorization.": "Phân quyền theo vai trò.",
  "CRUD features.": "Các chức năng CRUD.",
  "Clean Architecture.": "Kiến trúc Clean Architecture.",
  "LINQ database optimization.": "Tối ưu cơ sở dữ liệu bằng LINQ.",
  "Source code unavailable due to confidentiality.":
    "Mã nguồn không được công khai do yêu cầu bảo mật.",

  "Experience / 04": "Kinh nghiệm / 04",
  "Progress, measured in shipped work.": "Tiến bộ được đo bằng sản phẩm đã hoàn thành.",
  "Experience measured in production outcomes.":
    "Kinh nghiệm được chứng minh bằng kết quả trong môi trường production.",
  "work": "công việc",
  "education": "học vấn",
  "certificate": "chứng chỉ",
  "Integrated BIDV Digital Banking services into Tasken.":
    "Tích hợp dịch vụ Ngân hàng số BIDV vào Tasken.",
  "Developed backend services for transaction history, payroll and 24/7 transfers.":
    "Phát triển dịch vụ backend cho lịch sử giao dịch, bảng lương và chuyển tiền 24/7.",
  "Ensured data accuracy, security and banking workflow compliance.":
    "Bảo đảm độ chính xác dữ liệu, bảo mật và tuân thủ quy trình ngân hàng.",
  "Optimized SQL queries and APIs.": "Tối ưu truy vấn SQL và API.",
  "Reduced response time by approximately 20–30%.":
    "Giảm thời gian phản hồi khoảng 20–30%.",
  "Developed responsive Tasken landing pages.":
    "Phát triển các landing page responsive cho Tasken.",
  "Implemented UI based on design specifications.":
    "Hiện thực UI theo đặc tả thiết kế.",
  "Supported desktop, tablet and mobile devices.":
    "Hỗ trợ desktop, tablet và thiết bị di động.",
  "Used Next.js and Tailwind CSS.": "Sử dụng Next.js và Tailwind CSS.",
  "Bachelor of Software Engineering": "Cử nhân Kỹ thuật Phần mềm",
  "Aptis ESOL English Certificate": "Chứng chỉ tiếng Anh Aptis ESOL",

  "Contact / 05": "Liên hệ / 05",
  "Let’s build something reliable.": "Hãy cùng xây dựng điều gì đó đáng tin cậy.",
  "Let’s build dependable software.": "Hãy cùng xây dựng phần mềm đáng tin cậy.",
  "Send email": "Gửi email",
  "Model portfolio": "Hồ sơ người mẫu",
  "Backend Developer & Model": "Lập trình viên Backend & Người mẫu",

  "Model portfolio / 01": "Hồ sơ người mẫu / 01",
  "Presence beyond the frame.": "Thần thái vượt khỏi khung hình.",
  "Emerging model based in Vietnam, open to editorial, lifestyle, commercial and creative collaborations.":
    "Người mẫu trẻ tại Việt Nam, sẵn sàng hợp tác trong các dự án editorial, lifestyle, thương mại và sáng tạo.",
  "View portfolio": "Xem hồ sơ ảnh",
  "Booking contact": "Liên hệ booking",
  "Scroll to view": "Cuộn để xem",
  "Vietnam · Open for collaboration · 2026": "Việt Nam · Sẵn sàng hợp tác · 2026",

  "Selected frames / 02": "Khung hình chọn lọc / 02",
  "A study in presence.": "Nghiên cứu về thần thái.",
  "Editorial, lifestyle and portrait work in one visual story.":
    "Editorial, lifestyle và chân dung trong một câu chuyện hình ảnh thống nhất.",
  "Gallery filter": "Bộ lọc thư viện",
  "All": "Tất cả",
  "Editorial": "Biên tập",
  "Lifestyle": "Phong cách sống",
  "Commercial": "Thương mại",
  "Portrait": "Chân dung",
  "Digitals": "Ảnh số đo",
  "Open": "Mở",
  "image": "ảnh",
  "Close image": "Đóng ảnh",
  "Previous image": "Ảnh trước",
  "Next image": "Ảnh tiếp theo",
  "Denim study / 01": "Nghiên cứu denim / 01",
  "Record room / 02": "Phòng đĩa / 02",
  "Form and function / 03": "Hình thể và công năng / 03",
  "Profile study / 04": "Nghiên cứu góc nghiêng / 04",
  "Full-length digital / 05": "Ảnh toàn thân / 05",
  "After hours / 06": "Sau giờ / 06",
  "In reflection / 07": "Trong phản chiếu / 07",
  "Mirror composition / 08": "Bố cục gương / 08",
  "Back profile / 09": "Dáng lưng / 09",
  "Stair study / 10": "Nghiên cứu cầu thang / 10",

  "Collaboration / 03": "Hợp tác / 03",
  "Open for collaboration.": "Sẵn sàng hợp tác.",
  "Available for editorial, lookbook, lifestyle, commercial and creative test shoots.":
    "Nhận chụp editorial, lookbook, lifestyle, thương mại và các buổi test sáng tạo.",
  "Editorial shoots": "Chụp editorial",
  "Lookbooks": "Lookbook",
  "Fashion campaigns": "Chiến dịch thời trang",
  "Lifestyle content": "Nội dung lifestyle",
  "Creative test shoots": "Buổi chụp thử sáng tạo",
  "Photographer collaborations": "Hợp tác cùng nhiếp ảnh gia",
  "Propose a collaboration": "Đề xuất hợp tác",

  "Profile / 04": "Thông tin / 04",
  "Current model details.": "Thông tin người mẫu hiện tại.",
  "Height": "Chiều cao",
  "Weight": "Cân nặng",
  "Chest": "Vòng ngực",
  "Waist": "Vòng eo",
  "Hips": "Vòng hông",
  "Shoes": "Cỡ giày",
  "Hair": "Tóc",
  "Eyes": "Mắt",
  "Location": "Địa điểm",
  "Update soon": "Sắp cập nhật",
  "Vietnam": "Việt Nam",
  "Unconfirmed measurements remain intentionally unpublished and can be updated in the model data file.":
    "Các số đo chưa xác nhận tạm thời chưa được công bố và có thể cập nhật trong tệp dữ liệu người mẫu.",

  "Booking / 05": "Booking / 05",
  "Create the next frame.": "Cùng tạo nên khung hình tiếp theo.",
  "Book a collaboration": "Đặt lịch hợp tác",
  "View Instagram": "Xem Instagram",
  "View TikTok": "Xem TikTok",
  "View Developer Portfolio": "Xem hồ sơ lập trình viên",

  "Back to projects": "Quay lại danh sách dự án",
  "Case study": "Dự án",
  "Category / Role": "Danh mục / Vai trò",
  "Selected contribution": "Đóng góp tiêu biểu",
  "Stack": "Công nghệ",
  "Next case study": "Dự án tiếp theo",
  "Error / 404": "Lỗi / 404",
  "Frame missing.": "Không tìm thấy khung hình.",
  "The page you are looking for is outside this system.":
    "Trang bạn đang tìm không tồn tại trong hệ thống.",
  "Return home": "Về trang chủ",
};

export function translateText(locale: Locale, text: string): string {
  return locale === "vi" ? (vi[text] ?? text) : text;
}
