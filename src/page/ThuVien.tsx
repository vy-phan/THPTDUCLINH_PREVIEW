import { useState } from 'react';

// --- Import Lightbox và các plugin cần thiết ---
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

// --- Import CSS cho Lightbox ---
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

// --- Dữ liệu ảnh ---
// Chỉ cần liệt kê tên file. Đường dẫn sẽ được thêm vào tự động.
const imageFiles = [
    '515440854_1327758826022457_8675760758029742324_n.jpg',
    '519978580_1359533519511654_3815669874537380825_n.jpg',
    '520243564_1318641060267567_162245822294255828_n.jpg',
    '520382447_1318641003600906_7169483641944709292_n.jpg',
    '520866379_1318641410267532_1505493957300848051_n.jpg',
    '523245135_1323407606457579_3562883270414477454_n.jpg',
    '525956568_1327758919355781_8727139835488286477_n.jpg',
    '530824899_1338214108310262_3360435255130590807_n.jpg',
    '531101254_1338214258310247_8376630570928698150_n.jpg',
    '531208003_1338213928310280_5210059635521552768_n.jpg',
    '531299814_1338214244976915_6527280508565642012_n.jpg',
    '542250948_1359533046178368_6186103057754812597_n.jpg',
    '542387399_1359533392845000_2619099117827200009_n.jpg',
    '543412918_1359532522845087_1560273464862517680_n.jpg',
];

// Tạo mảng đối tượng hoàn chỉnh cho gallery và lightbox
const galleryImages = imageFiles.map((file, index) => ({
    src: `./assets/${file}`,
    alt: `Hoạt động ngoại khóa - Ảnh ${index + 1}`,
    width: 800, // Chiều rộng và cao giả định để lightbox tính toán layout
    height: 600,
}));

const ThuVien = () => {
    const [index, setIndex] = useState(-1);

    return (
        <div className="bg-gray-50 min-h-screen">
            <section className="relative bg-blue-800 py-20 md:py-28 lg:py-32 overflow-hidden">
                {/* Lớp ảnh nền */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out hover:scale-105"
                    style={{ backgroundImage: "url('./hoatDong.jpg')" }}
                ></div>

                {/* Lớp phủ màu để làm tối nền, giúp chữ nổi bật */}
                <div className="absolute inset-0 bg-blue-900/70"></div>

                {/* Nội dung text */}
                <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
                        Thư viện
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        Khoảnh khắc đáng nhớ và hoạt động nổi bật từ
                        <span className="font-semibold text-white"> Trường THPT Đức Linh</span>.
                    </p>
                </div>
            </section>

            {/* --- Main Gallery --- */}
            <main className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Grid layout cho ảnh */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {galleryImages.map((image, i) => (
                            <div
                                key={i}
                                className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg aspect-w-1 aspect-h-1"
                                onClick={() => setIndex(i)}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                                {/* Lớp phủ nhẹ khi hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* --- Lightbox Component --- */}
            <Lightbox
                open={index >= 0}
                close={() => setIndex(-1)}
                index={index}
                slides={galleryImages}
                plugins={[Thumbnails, Zoom]} // Kích hoạt plugin
                thumbnails={{
                    position: 'bottom',
                    width: 100,
                    height: 80,
                    border: 1,
                    borderRadius: 4,
                    padding: 4,
                    gap: 8,
                }}
            />
        </div>
    );
};

export default ThuVien;