import ActivitySection from "../component/home/ActivitySection";
import BannerCarousel from "../component/home/BannerCarousel";
import FacebookFanpage from "../component/home/FacebookFanpage";
import SchoolHighlights from "../component/home/SchoolHighlights";
import SchoolYearMarquee from "../component/home/SchoolYearMarquee";

interface LinkItem {
  id: number;
  imgSrc: string;
  href: string;
  alt: string;
}

const HomePage = () => {
  const bannerImages = [
    "./banner1.png",
    "./banner2.png",
    "./banner3.png",
  ];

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
      id: 'e5f6a7b8-c9d0-1234-5678-90abcdef4',
      title: 'Kế hoạch tổ chức giải bóng đá nam toàn trường chào mừng 20/11',
      content: 'Đoàn trường phát động giải đấu thường niên nhằm nâng cao tinh thần thể thao và đoàn kết cho học sinh.',
      thumbnailImageId: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop',
      isPublished: true,
      type: 'news',
      createdAt: '2024-10-15T11:00:00Z',
      updatedAt: '2024-10-15T11:00:00Z',
    },
    // Thêm các bài viết khác cho sidebar
    {
      id: 'f6a7b8c9-d0e1-2345-6789-0abcdef5',
      title: 'CLB Âm nhạc tuyển thành viên mới cho năm học 2024-2025',
      content: 'Cơ hội cho các bạn học sinh có đam mê ca hát, chơi nhạc cụ thể hiện tài năng.',
      thumbnailImageId: './thanhTich.jpg',
      isPublished: true,
      type: 'announcement',
      createdAt: '2024-09-20T16:00:00Z',
      updatedAt: '2024-09-20T16:00:00Z',
    },
    {
      id: 'a7b8c9d0-e1f2-3456-7890-bcdef6a1',
      title: 'Cuộc thi "Sáng tạo Khoa học Kỹ thuật" cấp trường chính thức khởi động',
      content: 'Nơi ươm mầm những ý tưởng sáng tạo, đột phá của học sinh THPT Đức Linh.',
      thumbnailImageId: 'image-url-7',
      isPublished: true,
      type: 'news',
      createdAt: '2024-09-18T09:00:00Z',
      updatedAt: '2024-09-18T09:00:00Z',
    },
  ];

  const relatedLinksData: LinkItem[] = [
    {
      id: 1,
      imgSrc: './others/logobo.png',
      href: 'https://moet.gov.vn/',
      alt: 'Bộ Giáo dục và Đào tạo',
    },
    {
      id: 2,
      imgSrc: './others/giaoduc.jpg',
      href: 'https://giaoducthoidai.vn/',
      alt: 'Báo Giáo dục và Thời đại',
    },
    {
      id: 3,
      imgSrc: './others/lamDong.png',
      href: 'https://lamdong.edu.vn/',
      alt: 'Bộ giáo dục và đào tạo tỉnh Lâm Đồng',
    },
    {
      id: 4,
      imgSrc: './others/thongTin.png',
      href: 'https://lamdong.gov.vn/SitePages/Home.aspx',
      alt: 'Cổng thông tin điện tử tỉnh Lâm Đồng',
    },
    {
      id: 5,
      imgSrc: './others/traCuu.png',
      href: 'https://docs.google.com/spreadsheets/d/1eeTPy1ryiUa6nvZh2QRByn7BZkEB5ljX/edit?gid=1486879093#gid=1486879093',
      alt: 'Tra Cứu Văn Bản',
    },
  ];

  return (
    <div className="w-full">
      <BannerCarousel
        autoSlide={true}
        slides={bannerImages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Banner ${index + 1}`}
            className="h-full w-full "
          />
        ))}
      />
      <SchoolYearMarquee />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12">

          {/* Cột chính (7 phần) */}
          <main className="lg:col-span-7 flex flex-col gap-16">
            <ActivitySection
              title="Tin tức"
              posts={postsData}
              linkHref="/tin-tuc"
            />
            <ActivitySection
              title="Thông báo"
              posts={postsData}
              linkHref="/thong-bao"
            />
          </main>

          {/* Cột phụ (3 phần) */}
          <div className="lg:col-span-3 hidden lg:block">
            <div className="flex flex-col">
              {relatedLinksData.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden aspect-[3/1]"
                >
                  <img
                    src={link.imgSrc}
                    alt={link.alt}
                    className="w-full h-full" // Giữ nguyên theo yêu cầu của bạn
                    loading="lazy"
                  />
                </a>
              ))}
            </div>

            <FacebookFanpage pageUrl="https://www.facebook.com/doantruongthptduclinh" />
          </div>

        </div>
      </div>

      <SchoolHighlights />
    </div>
  )
}

export default HomePage;