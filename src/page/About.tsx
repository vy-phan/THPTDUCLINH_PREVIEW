import { FaSchool, FaUsers, FaMedal } from 'react-icons/fa';
import ClubSection from '../component/about/ClubSection';
import FAQ from '../component/about/FAQ';
import { HistoryTimeline } from '../component/about/HistoryTimeline';
import AchievementsSection from '../component/about/AchievementsSection';
import ExtracurricularSection from '../component/about/ExtracurricularSection';

interface TimelineItem {
    year: string;
    title: string;
    description: string;
    icon: React.ElementType;
    imageUrl?: string;
}

const timelineData: TimelineItem[] = [
    {
        year: '1977',
        title: 'Thành lập trường',
        description: 'Tiền thân là Trường Trung học Vừa học Vừa làm của hai huyện Đức Linh và Tánh Linh.',
        icon: FaSchool,
    },
    {
        year: '1985',
        title: 'Chính thức trở thành trường công lập',
        description: 'Trường chính thức tách ra và mang tên Trường THPT Đức Linh, đánh dấu một cột mốc quan trọng.',
        icon: FaUsers,
        imageUrl: './lich-su/bandau.jpg',
    },
    {
        year: '2015',
        title: 'Đạt chuẩn Quốc gia',
        description: 'Nhà trường vinh dự được công nhận là trường đạt chuẩn quốc gia với quy mô ~1.200 học sinh trên diện tích 6 ha.',
        icon: FaMedal,
        imageUrl: './lich-su/bandau2.jpg',
    },
    {
        year: 'Hiện tại',
        title: 'Nâng cấp & Phát triển',
        description: 'Đầu tư gần 40 tỷ đồng để xây mới và sửa chữa cơ sở vật chất, đồng thời đổi mới địa giới hành chính.',
        icon: FaSchool,
        imageUrl: './lich-su/su2.webp',
    },
];

const About = () => {
    const timelineContent = timelineData.map(item => ({
        title: item.year, // 'title' của timeline là 'year' từ dữ liệu gốc
        content: ( // 'content' là một khối JSX được tạo ra từ các thông tin còn lại
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <item.icon className="h-8 w-8 text-blue-500 mb-4" />
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 mb-6 text-sm md:text-base">{item.description}</p>
                {item.imageUrl && (
                    <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-auto rounded-lg object-cover shadow-md"
                    />
                )}
            </div>
        )
    }));

    return (
        <div className="bg-gray-50">
            {/* --- Section 1: Hero Banner --- */}
            <section className="relative bg-cover bg-center h-[400px]" style={{ backgroundImage: "url('./about.jpg')" }}>
                <div className="absolute inset-0 bg-blue-900 bg-opacity-60"></div>
                <div className="relative z-10 mx-auto max-w-screen-xl px-4 py-32 text-center text-white">
                    <h1 className="text-4xl font-extrabold sm:text-6xl drop-shadow-lg">
                        Thông Tin Trường
                    </h1>
                    <p className="mt-4 text-lg sm:text-xl">
                        Lịch sử hình thành và phát triển Trường THPT Đức Linh
                    </p>
                </div>
            </section>

            {/* --- Section 2: Giới thiệu chung & Tầm nhìn --- */}
            <section className="bg-blue-50 py-16 sm:py-20">
                <div className="mx-auto max-w-screen-xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Sứ Mệnh & Tầm Nhìn
                        </h2>
                        <p className="mt-4 text-gray-600">
                            Trường THPT Đức Linh tự hào là nơi chắp cánh cho những ước mơ, cung cấp một môi trường giáo dục toàn diện, chất lượng và uy tín. Chúng tôi cam kết đào tạo những thế hệ học sinh không chỉ vững vàng về kiến thức mà còn giàu kỹ năng sống, sẵn sàng hội nhập và cống hiến.
                        </p>
                        <p className="mt-4 text-gray-600">
                            Với vị thế mới tại xã Đức Linh, tỉnh Lâm Đồng, nhà trường tiếp tục hành trình phát triển, không ngừng nâng cao chất lượng dạy và học, xứng đáng là niềm tự hào của giáo dục địa phương.
                        </p>
                    </div>
                    <div className="relative h-64 lg:h-80 rounded-lg overflow-hidden shadow-xl">
                        <img
                            alt="Học sinh trường Đức Linh"
                            src="./gioiThieu.jpg"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* --- Section 3: Lịch sử phát triển (Dạng Timeline) --- */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Hành trình Phát triển
                    </h2>
                    <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                        Theo dõi những cột mốc quan trọng đã định hình nên Trường THPT Đức Linh ngày hôm nay.
                    </p>
                </div>

                <HistoryTimeline data={timelineContent} />
            </section>

            {/* --- Section : thành tựu vinh danh uy tín trường  */}
            <AchievementsSection />

             <ExtracurricularSection />


            {/* --- Section 4: Hoạt động & Phong trào --- */}
            <ClubSection />

            {/* --- Section 5: FAQ về trường học --- */}
            <FAQ />
        </div>
    );
};

export default About;