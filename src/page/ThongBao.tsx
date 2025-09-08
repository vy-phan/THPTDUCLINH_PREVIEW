import { Link } from 'react-router-dom';
import NewsCard from '../component/news/Card';


const postsData: PostType[] = [
    {
        id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
        title: 'Lễ khai giảng năm học mới 2024-2025: Không khí rộn ràng và đầy hy vọng',
        content: 'Sáng nay, trong không khí tưng bừng của mùa thu, trường THPT Đức Linh đã long trọng tổ chức lễ khai giảng, chào đón một năm học mới với nhiều mục tiêu và thách thức mới. Buổi lễ có sự tham dự của các cấp lãnh đạo, quý thầy cô, phụ huynh và toàn thể các em học sinh thân yêu.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'news',
        createdAt: '2024-08-15T08:00:00Z',
        updatedAt: '2024-08-15T09:30:00Z',
    },
    {
        id: 'b2c3d4e5-f6a7-8901-2345-67890abcdef1',
        title: 'Thông báo lịch tựu trường và kế hoạch tuần sinh hoạt đầu năm',
        content: 'Nhà trường xin thông báo đến toàn thể học sinh lịch tập trung và các nội dung quan trọng trong tuần sinh hoạt công dân đầu năm học.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'announcement',
        createdAt: '2024-08-10T14:00:00Z',
        updatedAt: '2024-08-10T14:00:00Z',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-3456-7890abcdef2',
        title: 'Chúc mừng các tân học sinh K25 đã trúng tuyển vào trường THPT Đức Linh',
        content: 'Hội đồng tuyển sinh công bố danh sách trúng tuyển chính thức và hướng dẫn thủ tục nhập học cho học sinh khối 10 năm học 2024-2025.',
        thumbnailImageId: './thanhTich.jpg',
        isPublished: true,
        type: 'news',
        createdAt: '2024-08-05T10:00:00Z',
        updatedAt: '2024-08-05T11:00:00Z',
    },
    {
        id: 'd4e5f6a7-b8c9-0123-4567-890abcdef3',
        title: 'Hội thảo "Định hướng nghề nghiệp tương lai" cho học sinh khối 12',
        content: 'Sự kiện quy tụ nhiều chuyên gia hàng đầu trong các lĩnh vực, mang đến những góc nhìn đa chiều và lời khuyên bổ ích cho các em học sinh.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'news',
        createdAt: '2024-07-28T09:00:00Z',
        updatedAt: '2024-07-28T09:00:00Z',
    },
        {
        id: 'c3d4e5f6-a7b8-9012-34534-7890abcdef2',
        title: 'Chúc mừng các tân học sinh K25 đã trúng tuyển vào trường THPT Đức Linh',
        content: 'Hội đồng tuyển sinh công bố danh sách trúng tuyển chính thức và hướng dẫn thủ tục nhập học cho học sinh khối 10 năm học 2024-2025.',
        thumbnailImageId: './thanhTich.jpg',
        isPublished: true,
        type: 'news',
        createdAt: '2024-08-05T10:00:00Z',
        updatedAt: '2024-08-05T11:00:00Z',
    },
        {
        id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
        title: 'Lễ khai giảng năm học mới 2024-2025: Không khí rộn ràng và đầy hy vọng',
        content: 'Sáng nay, trong không khí tưng bừng của mùa thu, trường THPT Đức Linh đã long trọng tổ chức lễ khai giảng, chào đón một năm học mới với nhiều mục tiêu và thách thức mới. Buổi lễ có sự tham dự của các cấp lãnh đạo, quý thầy cô, phụ huynh và toàn thể các em học sinh thân yêu.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'news',
        createdAt: '2024-08-15T08:00:00Z',
        updatedAt: '2024-08-15T09:30:00Z',
    },
    {
        id: 'b2c3d4e5-f6a7-8901-2345-67890abcdef1',
        title: 'Thông báo lịch tựu trường và kế hoạch tuần sinh hoạt đầu năm',
        content: 'Nhà trường xin thông báo đến toàn thể học sinh lịch tập trung và các nội dung quan trọng trong tuần sinh hoạt công dân đầu năm học.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'announcement',
        createdAt: '2024-08-10T14:00:00Z',
        updatedAt: '2024-08-10T14:00:00Z',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-3456-7890abcdef2',
        title: 'Chúc mừng các tân học sinh K25 đã trúng tuyển vào trường THPT Đức Linh',
        content: 'Hội đồng tuyển sinh công bố danh sách trúng tuyển chính thức và hướng dẫn thủ tục nhập học cho học sinh khối 10 năm học 2024-2025.',
        thumbnailImageId: './thanhTich.jpg',
        isPublished: true,
        type: 'news',
        createdAt: '2024-08-05T10:00:00Z',
        updatedAt: '2024-08-05T11:00:00Z',
    },
    {
        id: 'd4e5f6a7-b8c9-0123-4567-890abcdef3',
        title: 'Hội thảo "Định hướng nghề nghiệp tương lai" cho học sinh khối 12',
        content: 'Sự kiện quy tụ nhiều chuyên gia hàng đầu trong các lĩnh vực, mang đến những góc nhìn đa chiều và lời khuyên bổ ích cho các em học sinh.',
        thumbnailImageId: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop',
        isPublished: true,
        type: 'news',
        createdAt: '2024-07-28T09:00:00Z',
        updatedAt: '2024-07-28T09:00:00Z',
    },
 
];


const ThongBao = () => {

    const publishedPosts = postsData.filter(post => post.isPublished);

    if (publishedPosts.length === 0) {
        return (
            <div className="bg-gray-50 min-h-screen flex items-center justify-center">
                <p className="text-gray-500 text-lg">Chưa có bài viết nào được xuất bản.</p>
            </div>
        );
    }

    const featuredArticle = publishedPosts[0];
    const otherArticles = publishedPosts.slice(1);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* --- Hero Section - UI đơn sắc --- */}
            <section className="relative bg-blue-800 py-20 md:py-28 lg:py-32 overflow-hidden">
                {/* Lớp ảnh nền */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out hover:scale-105"
                    style={{ backgroundImage: "url('./tinTuc.jpg')" }}
                ></div>

                {/* Lớp phủ màu để làm tối nền, giúp chữ nổi bật */}
                <div className="absolute inset-0 bg-blue-900/70"></div>

                {/* Nội dung text */}
                <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
                        Thông báo
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        Cập nhật những hoạt động, thông báo và câu chuyện nổi bật từ
                        <span className="font-semibold text-white"> Trường THPT Đức Linh</span>.
                    </p>
                </div>
            </section>

            <main className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {featuredArticle && (
                        <div className="mb-12 md:mb-16">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                                Mới Nhất
                            </h2>
                            <NewsCard article={featuredArticle} featured={true} />
                        </div>
                    )}

                    {/* --- Các tin tức khác --- */}
                    {otherArticles.length > 0 && (
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                                Tin Tức Khác
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {otherArticles.map((article) => (
                                    <NewsCard key={article.id} article={article} />
                                ))}
                            </div>

                            <div className="text-center mt-12">
                                <Link to="/tin-tuc/trang/2" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                    Xem thêm các bài viết cũ hơn
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ThongBao;