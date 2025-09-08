import React, { useState, useEffect } from 'react';
import { FaArrowUp, FaPlus, FaTimes } from 'react-icons/fa'; // Thêm icon Plus và Times (X)

// Type ActionLink không thay đổi
interface ActionLink {
    id: string;
    href: string;
    imgSrc: string;
    alt: string;
    title: string;
}

const FloatingButtons: React.FC = () => {
    const [isScrollVisible, setIsScrollVisible] = useState<boolean>(false);
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(true);

    const actionLinks: ActionLink[] = [
        {
            id: 'chatbot',
            href: '#',
            imgSrc: '/icon/chatbot.webp',
            alt: 'Hỗ trợ Chatbot',
            title: 'Gia sư toán AI Chatbot',
        },
        {
            id: 'face',
            href: 'https://www.facebook.com/share/g/17LcirXChm/',
            imgSrc: '/icon/fb.webp',
            alt: 'Liên kết Facebook',
            title: 'Group THPT Đức Linh',
        },
        {
            id: 'facebook',
            href: 'https://www.facebook.com/doantruongthptduclinh/',
            imgSrc: '/icon/fb.webp',
            alt: 'Liên kết Facebook',
            title: 'Đoàn Trường THPT Đức Linh',
        },
    ];

    const toggleScrollVisibility = () => {
        if (window.scrollY > 300) {
            setIsScrollVisible(true);
        } else {
            setIsScrollVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleScrollVisibility);
        return () => {
            window.removeEventListener('scroll', toggleScrollVisibility);
        };
    }, []);

    // Hàm MỚI: để đóng/mở menu
    const toggleMenu = () => {
        setIsMenuOpen(prevState => !prevState);
    };

    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-4">
            <div
                className={`flex flex-col items-center gap-4 transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}
            >
                {actionLinks.map((link) => (
                    <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-12 h-12 md:w-14 md:h-14"
                    >
                        <img
                            src={link.imgSrc}
                            alt={link.alt}
                            title={link.title}
                            className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
                        />
                    </a>
                ))}
            </div>

            {/* Nút MỚI: Dùng để đóng/mở menu */}
            <button
                onClick={toggleMenu}
                title={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
                className="w-10 h-10 md:w-14 md:h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-blue-700 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                aria-label="Toggle action menu"
            >
                {isMenuOpen ? <FaTimes size={20} /> : <FaPlus size={20} />}
            </button>

            {/* Nút "Lên đầu trang" */}
            {isScrollVisible && (
                <button
                    onClick={scrollToTop}
                    title="Cuộn lên đầu trang"
                    className="w-10 h-10 md:w-14 md:h-14 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-gray-900 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50"
                    aria-label="Cuộn lên đầu trang"
                >
                    <FaArrowUp />
                </button>
            )}
        </div>
    );
};

export default FloatingButtons;