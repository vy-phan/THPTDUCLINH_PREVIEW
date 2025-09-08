import { FaGraduationCap, FaCheckCircle, FaStar } from "react-icons/fa";

// --- Dữ liệu điểm chuẩn ---
const admissionScores = [
    { year: '2022 - 2023', score: '18,50 điểm' },
    { year: '2023 - 2024', score: '22,00 điểm' },
    { year: '2024 - 2025', score: '22,25 điểm' },
];

const SchoolHighlights = () => {
    return (
        <section className="bg-gray-50 py-16 sm:py-24"> {/* Thay đổi nền để các card trắng nổi bật hơn */}
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* --- Cột Trái: Nội dung chính & Hình ảnh mới --- */}
                    <div className="flex flex-col gap-8">
                        <div>
                            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">Giới thiệu chung</span>
                            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                                Vài nét về Trường THPT Đức Linh
                            </h2>
                            <p className="mt-4 text-lg text-gray-600 leading-relaxed"> {/* Tăng cỡ chữ và giãn dòng */}
                                Tọa lạc tại số 6 Nguyễn Khuyến, thị trấn Võ Xu, Trường THPT Đức Linh có tiền thân là Trường Trung học Vừa học Vừa làm, được thành lập từ năm 1977. Với phương châm coi trọng giáo dục toàn diện, nhà trường luôn khuyến khích học sinh tự tin, sáng tạo, phát triển tư duy và kỹ năng mềm thông qua các hoạt động ngoại khóa đa dạng.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-gray-800">Thành tích nổi bật</h3>
                            <ul className="mt-4 space-y-3 text-gray-600">
                                <li className="flex items-start gap-3"> {/* items-start để icon và text canh đều đẹp hơn khi text có 2 dòng */}
                                    <FaStar className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                                    <span>Đạt nhiều thành tích cao trong các kỳ thi học sinh giỏi cấp tỉnh và quốc gia.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <FaStar className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                                    <span>Luôn dẫn đầu trong các phong trào văn nghệ, thể thao như Hội khỏe Phù Đổng, Giai điệu tuổi hồng...</span>
                                </li>
                            </ul>
                        </div>

                     <div className="overflow-hidden rounded-2xl shadow-lg">
                            <img src="./thanhTich.jpg" alt="Đồng phục học sinh Trường THPT Đức Linh" className="w-full h-full object-cover" />
                            <div className="bg-white p-4 text-center text-sm text-gray-600">
                                <em>Thành tích của các học sinh đạt điểm cao trong kỳ thi TN THPT 2025</em>
                            </div>
                        </div>

                    </div>

                    {/* --- Cột Phải: Điểm nhấn & Dữ liệu --- */}
                    <div className="space-y-8">
                        {/* Card Tỷ lệ tốt nghiệp */}
                        <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"> {/* Thêm hiệu ứng hover */}
                            <FaGraduationCap className="h-12 w-12 text-white/80 mb-4" />
                            <p className="text-5xl font-extrabold tracking-tight">100%</p> {/* Thêm tracking-tight */}
                            <p className="mt-2 text-lg font-semibold">Tỷ lệ học sinh đỗ tốt nghiệp năm 2024</p>
                            <p className="mt-1 text-blue-200 text-sm">Cao hơn bình quân chung của tỉnh.</p>
                        </div>

                        {/* Ảnh đồng phục */}
                        <div className="overflow-hidden rounded-2xl shadow-lg">
                            <img src="./dongPhuc.webp" alt="Đồng phục học sinh Trường THPT Đức Linh" className="w-full h-full object-cover" />
                            <div className="bg-white p-4 text-center text-sm text-gray-600">
                                <em>Đồng phục với thiết kế đơn giản, hiện đại, mang đậm dấu ấn nhà trường.</em>
                            </div>
                        </div>

                        {/* Bảng điểm chuẩn */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Điểm chuẩn Lớp 10</h3>
                            <ul className="space-y-3">
                                {admissionScores.map((item) => (
                                    <li key={item.year} className="flex justify-between items-center text-gray-700 text-base p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                        <span className="flex items-center gap-2">
                                            <FaCheckCircle className="text-blue-500" /> {/* Đổi màu icon cho hợp theme */}
                                            Năm học {item.year}
                                        </span>
                                        <span className="font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-full text-sm">{item.score}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SchoolHighlights;