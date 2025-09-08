import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const ExtracurricularSection: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* === Phần Tiêu đề chính === */}
        <div className="text-center">
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-1.5 rounded-full">
            Hoạt động ngoại khóa
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
            Sôi Nổi Hoạt Động, Bồi Đắp Kỹ Năng
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-600">
            Từ các giải đấu thể thao truyền thống đến những chiến dịch tình nguyện ý nghĩa, hoạt động ngoại khóa là một phần không thể thiếu, giúp học sinh THPT Đức Linh phát triển toàn diện.
          </p>
        </div>

        {/* === Phần Nội dung chi tiết (Layout 2 cột) === */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Cột trái: Hình ảnh */}
          <div className="w-full">
            <img
              src="./hoatDong.jpg" // <-- THAY BẰNG HÌNH ẢNH ĐẸP NHẤT VỀ HOẠT ĐỘNG
              alt="Học sinh tham gia hoạt động tình nguyện Hoa Phượng Đỏ"
              className="w-full aspect-square sm:aspect-[4/3] object-cover rounded-2xl shadow-2xl"
              loading="lazy"
            />
          </div>

          {/* Cột phải: Nội dung */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">
              TRẢI NGHIỆM THỰC TẾ & GẮN KẾT CỘNG ĐỒNG
            </h3>
            <div className="mt-6 text-gray-700 leading-relaxed space-y-5">
              <p>
                Hằng năm, Đoàn Trường sôi nổi tổ chức các giải đấu truyền thống như bóng chuyền nam và bóng đá nữ, khuấy động tinh thần thể thao trong toàn trường. Bên cạnh đó, các chiến dịch như "Xuân Tình Nguyện" hay "Tiếp Sức Mùa Thi" đã trở thành nét đẹp, thể hiện tinh thần tương thân tương ái của học sinh.
              </p>
              <p>
                Đặc biệt, chiến dịch "Hoa Phượng Đỏ" mỗi dịp hè về đã trở thành bản sắc riêng. Các chiến sĩ được trải nghiệm thực tế các công việc như làm nông dân, làm bánh tráng truyền thống, chăm sóc người già và trẻ em. Những hoạt động này không chỉ rèn luyện kỹ năng mà còn giúp các em biết trân trọng giá trị lao động và yêu quý hơn những người xung quanh.
              </p>
              <p>
                Đây chính là môi trường lý tưởng để mỗi học sinh được khám phá bản thân, học hỏi kỹ năng và tạo nên những kỷ niệm đáng nhớ thời áo trắng.
              </p>
            </div>
            <Link
              to="/tin-tuc/thu-vien" 
              className="mt-8 inline-flex items-center gap-3 bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:bg-blue-700 hover:-translate-y-1"
            >
              Xem thêm các hoạt động
              <FaArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtracurricularSection;