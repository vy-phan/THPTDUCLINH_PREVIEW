import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaFacebook } from 'react-icons/fa';

// --- Dữ liệu cho các liên kết nhanh (giống Navbar để dễ quản lý) ---
const quickLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/gioi-thieu', label: 'Giới thiệu' },
    { path: '/tin-tuc', label: 'Tin tức' },
    { path: '/thong-bao', label: 'Thông Báo' },
    { path: '/ai-chatbot', label: 'Gia sư toán' },
];

const Footer = () => {
    return (
        // Sử dụng nền xanh dương nhạt để tạo sự khác biệt
        <footer className="bg-blue-50">
            <div className="mx-auto max-w-screen-xl px-4 pt-8 pb-6 sm:px-6 lg:px-8 sm:pt-16">
                {/* Mobile: Stack vertically with tighter spacing */}
                <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {/* --- Cột 1: Logo và Giới thiệu ngắn --- */}
                    <div className="text-center sm:text-left">
                        <Link to="/" className="inline-block">
                            <img className="h-12 w-auto mx-auto sm:mx-0 sm:h-16" src="./logo.png" alt="Logo Trường THPT Đức Linh" />
                        </Link>
                        <p className="mt-2 text-base font-bold text-gray-900 sm:mt-4 sm:text-lg">
                            Trường THPT Đức Linh
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:mt-2 sm:text-sm sm:max-w-md">
                            Nơi chắp cánh những ước mơ bay cao. Môi trường giáo dục uy tín, chất lượng tại tỉnh Lâm Đồng.
                        </p>
                    </div>

                    {/* --- Cột 2: Thông tin liên hệ --- */}
                    <div className="text-center sm:text-left">
                        <p className="text-base font-semibold text-gray-900 sm:text-lg">Thông tin liên hệ</p>
                        <ul className="mt-3 space-y-2 text-xs sm:mt-6 sm:space-y-4 sm:text-sm">
                            <li className="flex items-start justify-center gap-2 sm:justify-start sm:gap-3">
                                <FaMapMarkerAlt className="h-4 w-4 flex-shrink-0 text-blue-600 mt-0.5 sm:h-5 sm:w-5" />
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Trường+THPT+Đức+Linh+Lâm+Đồng"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-gray-700 transition hover:text-blue-600 text-left"
                                >
                                    Số 06 - Nguyễn Khuyến - Xã Đức Linh - Tỉnh Lâm Đồng
                                </a>
                            </li>
                            <li className="flex items-center justify-center gap-2 sm:justify-start sm:gap-3">
                                <FaPhoneAlt className="h-4 w-4 flex-shrink-0 text-blue-600 sm:h-5 sm:w-5" />
                                <a href="tel:0933542245" className="text-gray-700 transition hover:text-blue-600">
                                    093 354 22 45
                                </a>
                            </li>
                            {/* <li className="flex items-center justify-center gap-3 sm:justify-start">
                            <FaEnvelope className="h-5 w-5 flex-shrink-0 text-blue-600" />
                            <a href="mailto:thptduclinh@lamdong.edu.vn" className="text-gray-700 transition hover:text-blue-600">
                                thptduclinh@lamdong.edu.vn
                            </a>
                        </li> */}
                        </ul>
                    </div>

                    {/* --- Cột 3: Liên kết nhanh --- */}
                    <div className="text-center sm:text-left">
                        <p className="text-base font-semibold text-gray-900 sm:text-lg">Liên kết nhanh</p>
                        {/* Mobile: Horizontal layout with flex wrap for compact display */}
                        <div className="mt-3 sm:mt-6">
                            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs sm:block sm:space-y-3 sm:text-sm">
                                {quickLinks.map((link, index) => (
                                    <li key={link.path} className="sm:block">
                                        <Link to={link.path} className="text-gray-700 transition hover:text-blue-600">
                                            {link.label}
                                            {/* Add separator for mobile horizontal layout */}
                                            {index < quickLinks.length - 1 && <span className="ml-1 text-gray-400 sm:hidden">•</span>}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* --- Cột 4: Kết nối mạng xã hội --- */}
                    <div className="text-center sm:text-left">
                        <p className="text-base font-semibold text-gray-900 sm:text-lg">Kết nối với chúng tôi</p>
                        <ul className="mt-3 space-y-2 text-xs sm:mt-6 sm:space-y-4 sm:text-sm">
                            <li>
                                <a
                                    href="https://www.facebook.com/share/g/17LcirXChm/"
                                    rel="noreferrer"
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 sm:justify-start sm:gap-3 text-gray-700 transition hover:text-blue-600"
                                >
                                    <FaFacebook className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
                                    <span className="truncate">Group : Trường THPT Đức Linh</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.facebook.com/doantruongthptduclinh/"
                                    rel="noreferrer"
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 sm:justify-start sm:gap-3 text-gray-700 transition hover:text-blue-600"
                                >
                                    <FaFacebook className="h-5 w-5 text-blue-700 sm:h-6 sm:w-6" />
                                    <span className="truncate">Đoàn Trường THPT Đức Linh</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* --- Thanh Copyright ở dưới cùng --- */}
                <div className="mt-8 border-t border-blue-100 pt-4 sm:mt-12 sm:pt-6">
                    <div className="text-center sm:flex sm:justify-between sm:text-left">
                        <p className="text-xs text-gray-600 sm:text-sm">
                            Bản quyền thuộc về Trường THPT Đức Linh.
                        </p>
                        <p className="mt-2 text-xs text-gray-600 sm:order-first sm:mt-0 sm:text-sm">
                            &copy; {new Date().getFullYear()} THPT Đức Linh
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );

};

export default Footer;