import { Link } from 'react-router-dom';
import { FaHome } from "react-icons/fa";


const Illustration404 = () => (
    <svg width="180" height="180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto text-blue-200">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.08984 8.99999C9.32498 8.33332 9.93984 7.33332 11.9998 7.33332C13.5638 7.33332 14.4538 7.91232 14.8238 8.49999C15.4538 9.49999 14.5298 11.0833 13.4998 12C12.4698 12.9167 11.4198 13.5 11.1498 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11.9941 17.5H12.0031" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const NotFound = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-50 p-4">
            <div className="w-full max-w-lg text-center bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl shadow-blue-200/50 p-8 sm:p-12 transition-all duration-300">
                
                {/* --- Hình minh họa SVG --- */}
                <div className="mb-6">
                    <Illustration404 />
                </div>

                {/* --- Phần nội dung văn bản --- */}
                <h1 className="text-7xl md:text-9xl font-black text-blue-600 tracking-tighter drop-shadow-lg">
                    404
                </h1>
                <p className="mt-4 text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
                    Không tìm thấy trang
                </p>
                <p className="mt-4 text-base text-gray-600 max-w-sm mx-auto">
                    Có vẻ như bạn đã đi lạc. Đừng lo, chúng tôi sẽ giúp bạn tìm lại đường về nhà.
                </p>

                {/* --- Phần hành động (Call to Action) --- */}
                <div className="mt-10">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 ease-in-out hover:bg-blue-700 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/50 focus:outline-none focus:ring-4 focus:ring-blue-300"
                    >
                        <FaHome className="h-5 w-5" />
                        <span>Về Trang Chủ</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;