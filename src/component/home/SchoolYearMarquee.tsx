import { FaFacebook } from "react-icons/fa";

const SchoolYearMarquee = () => {
    const year = new Date().getFullYear();
    const nextYear = year + 1;

    return (
        <div className="bg-blue-600 text-white py-2 px-6 flex items-center gap-6 overflow-hidden">
            {/* Icons */}
            <div className="flex items-center gap-4 shrink-0 md:ml-40">
                <a
                    href="https://www.facebook.com/share/g/17LcirXChm/"
                    rel="noreferrer"
                    target="_blank"
                    className="relative group"
                    title="Group : Trường THPT Đức Linh"
                >
                    <FaFacebook className="h-7 w-7 text-white hover:text-blue-300 transition" />
                </a>

                <a
                    href="https://www.facebook.com/doantruongthptduclinh/"
                    rel="noreferrer"
                    target="_blank"
                    className="relative group"
                    title="Fanpage Đoàn Trường THPT Đức Linh"
                >
                    <FaFacebook className="h-7 w-7 text-white hover:text-blue-300 transition" />
                </a>
            </div>

            {/* Marquee text */}
            <div className="flex-1 whitespace-nowrap overflow-hidden relative">
                <p className="inline-block animate-marquee text-sm sm:text-base font-medium">
                    🎉 Chào mừng năm học mới {year} - {nextYear} của Trường THPT Đức Linh 🎉
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Nơi gìn giữ truyền thống, vươn mình trong đổi mới 🌟
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Học tập – Rèn luyện – Sáng tạo để khẳng định bản thân và viết tiếp hành trình {year - 1985}+ năm phát triển ✨
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Chúc thầy trò một năm học thành công, gặt hái nhiều thành tích vẻ vang 🏆

                </p>

                <p className="inline-block animate-marquee text-sm sm:text-base font-medium">
                    🎉 Chào mừng năm học mới {year} - {nextYear} của Trường THPT Đức Linh 🎉
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Nơi gìn giữ truyền thống, vươn mình trong đổi mới 🌟
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Học tập – Rèn luyện – Sáng tạo để khẳng định bản thân và viết tiếp hành trình {year - 1985}+ năm phát triển ✨
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    Chúc thầy trò một năm học thành công, gặt hái nhiều thành tích vẻ vang 🏆

                </p>
            </div>
        </div>
    );
};

export default SchoolYearMarquee;
