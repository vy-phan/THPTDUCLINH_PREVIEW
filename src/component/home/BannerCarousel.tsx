import { useState, useEffect, ReactNode } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Định nghĩa kiểu dữ liệu cho props của component
interface BannerCarouselProps {
    slides: ReactNode[]; // Nhận vào một mảng các React Nodes (ví dụ: các thẻ <img>)
    autoSlide?: boolean;
    autoSlideInterval?: number;
}

const BannerCarousel = ({ 
    slides, 
    autoSlide = false, 
    autoSlideInterval = 5000 
}: BannerCarouselProps) => {
    
    const [curr, setCurr] = useState(0);

    const prev = () => setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
    const next = () => setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

    useEffect(() => {
        if (!autoSlide) return;
        const slideInterval = setInterval(next, autoSlideInterval);
        return () => clearInterval(slideInterval);
    }, [slides.length]); // Thêm slides.length vào dependency array để reset interval khi slide thay đổi

    return (
        // Container chính, định nghĩa chiều cao responsive cho banner
        <div className='relative h-[300px] sm:h-[450px] md:h-[550px] lg:h-[600px] w-full overflow-hidden'>
            {/* Wrapper cho các slide, sử dụng transform để trượt */}
            <div 
                className='flex h-full transition-transform ease-out duration-700' 
                style={{ transform: `translateX(-${curr * 100}%)` }}
            >
                {/* 
                  Mỗi slide sẽ tự động co dãn 100% chiều rộng của container.
                  Thẻ <img> bên trong sẽ dùng object-cover để lấp đầy mà không bị méo.
                */}
                {slides.map((slide, index) => (
                    <div key={index} className="h-full w-full flex-shrink-0">
                        {slide}
                    </div>
                ))}
            </div>

            {/* Các nút điều hướng (Next/Prev) */}
            <div className="absolute inset-0 flex items-center justify-between p-4">
                <button 
                    onClick={prev} 
                    className='rounded-full bg-black/30 p-3 text-white transition hover:bg-black/50'
                    aria-label="Previous slide"
                >
                    <FaChevronLeft size={24} />
                </button>
                <button 
                    onClick={next} 
                    className='rounded-full bg-black/30 p-3 text-white transition hover:bg-black/50'
                    aria-label="Next slide"
                >
                    <FaChevronRight size={24} />
                </button>
            </div>

            {/* Các dấu chấm báo hiệu slide (Pagination) */}
            <div className='absolute bottom-5 right-0 left-0'>
                <div className='flex items-center justify-center gap-3'>
                    {slides.map((_, i) => (
                        <div 
                            key={i}
                            onClick={() => setCurr(i)}
                            className={`
                                transition-all w-3 h-3 bg-white rounded-full cursor-pointer
                                ${curr === i ? "p-1.5" : "bg-opacity-50"}
                            `} 
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default BannerCarousel;