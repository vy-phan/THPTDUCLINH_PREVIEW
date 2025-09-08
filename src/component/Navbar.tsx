import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";

const navLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/gioi-thieu', label: 'Giới thiệu' },
    { path: '/tin-tuc', label: 'Tin tức' },
    { path: '/thong-bao', label: 'Thông Báo' },
    { path: '/thu-vien', label: 'Thư viện' },
    { path: '/ai-chatbot', label: 'Gia sư toán' },
];

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Effect để theo dõi scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `relative px-1 py-2 text-sm font-medium transition-all duration-300 group ${
            isActive
                ? 'text-blue-600' 
                : 'text-slate-700 hover:text-blue-600'
        }`;

    const navLinkAfterClass = "absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300";

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-slate-200/50' 
                : 'bg-white shadow-md'
        }`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative flex h-20 items-center justify-between">
                    
                    {/* Logo Section */}
                    <div className="flex-shrink-0 transition-transform duration-300 hover:scale-105">
                        <Link 
                            to="/" 
                            className="flex items-center space-x-3" 
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <div className="relative">
                                <img 
                                    className="h-12 w-auto sm:h-14 transition-all duration-300" 
                                    src="/logo.png" 
                                    alt="School Logo" 
                                />
                                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
                            </div>
                            <div className="">
                                <h1 className="text-lg font-bold text-slate-800 leading-tight">
                                    Trường THPT Đức Linh
                                </h1>
                                <p className="text-xs text-slate-500 font-medium">
                                    Sở Giáo Dục & Đào Tạo Lâm Đồng
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <ul className="flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <NavLink to={link.path} className={navLinkClass}>
                                        {({ isActive }) => (
                                            <>
                                                <span className="relative z-10">{link.label}</span>
                                                <span className={`${navLinkAfterClass} ${
                                                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                                }`}></span>
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Right Section */}
                    <div className="flex items-center space-x-4">
                        {/* Desktop Hotline Button */}
                        <a 
                            href="tel:0933542245" 
                            className="hidden lg:flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                        >
                            <div className="p-1.5 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                                <FaPhoneAlt className="h-3.5 w-3.5" />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-xs font-medium text-blue-100 uppercase tracking-wide">
                                    Hotline
                                </span>
                                <span className="text-sm font-bold leading-none">
                                    093 354 22 45
                                </span>
                            </div>
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all duration-300 group"
                            aria-label="Toggle menu"
                        >
                            <div className="w-6 h-6 flex flex-col justify-center items-center">
                                <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 ${
                                    isMobileMenuOpen ? 'rotate-45 translate-y-0.5' : ''
                                }`}></span>
                                <span className={`block w-5 h-0.5 bg-slate-600 mt-1 transition-all duration-300 ${
                                    isMobileMenuOpen ? 'opacity-0' : ''
                                }`}></span>
                                <span className={`block w-5 h-0.5 bg-slate-600 mt-1 transition-all duration-300 ${
                                    isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                                }`}></span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            <div className={`lg:hidden transition-all duration-300 ease-in-out ${
                isMobileMenuOpen 
                    ? 'max-h-screen opacity-100' 
                    : 'max-h-0 opacity-0 overflow-hidden'
            }`}>
                <div className="border-t border-slate-200/50 bg-white/95 backdrop-blur-sm">
                    <nav className="px-4 py-6">
                        <ul className="space-y-2">
                            {navLinks.map((link, index) => (
                                <li key={link.path} style={{ animationDelay: `${index * 50}ms` }}>
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                                                isActive
                                                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600 shadow-sm' 
                                                    : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600 hover:translate-x-2'
                                            }`
                                        }
                                    >
                                        <span className="flex items-center justify-between">
                                            {link.label}
                                        </span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        
                        {/* Mobile Hotline */}
                        <div className="mt-8 pt-6 border-t border-slate-200">
                            <a 
                                href="tel:0933542245" 
                                className="flex items-center justify-center space-x-3 w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <div className="p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                                    <FaPhoneAlt className="h-4 w-4" />
                                </div>
                                <div className="flex flex-col text-center">
                                    <span className="text-sm font-medium text-blue-100 uppercase tracking-wide">
                                        Liên hệ ngay
                                    </span>
                                    <span className="text-lg font-bold">
                                        093 354 22 45
                                    </span>
                                </div>
                            </a>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar;