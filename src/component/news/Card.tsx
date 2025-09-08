import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarDay, FaArrowRight} from "react-icons/fa";
import { formatDate } from '../../utils/fomatDate';


// --- Các hàm helper và định nghĩa có thể chuyển ra file riêng ---
interface CategoryInfo {
    name: string;
    bgColor: string;
    textColor: string;
}

const getCategoryInfo = (type: PostType['type']): CategoryInfo => {
    switch (type) {
        case 'news':
            return { 
                name: 'Tin tức', 
                bgColor: 'bg-blue-100',
                textColor: 'text-blue-800',
            };
        case 'announcement':
            return { 
                name: 'Thông báo', 
                bgColor: 'bg-red-100',
                textColor: 'text-red-800',
            };
        default:
            return { 
                name: 'Chưa phân loại', 
                bgColor: 'bg-gray-100',
                textColor: 'text-gray-800',
            };
    }
};

const createExcerpt = (content: string, maxLength: number = 100): string => {
    // Tạm thời loại bỏ các thẻ HTML để tính độ dài cho chính xác
    const plainText = content.replace(/<[^>]+>/g, '');
    if (plainText.length <= maxLength) return plainText;
    return plainText.substring(0, maxLength) + '...';
};

// --- Props của component ---
interface CardProps {
    article: PostType;
    featured?: boolean;
}

// ===================================================================
// CARD COMPONENT
// ===================================================================
const NewsCard: React.FC<CardProps> = ({ article, featured = false }) => {
    const category = getCategoryInfo(article.type);
    
    // --- Giao diện cho Card Nổi Bật ---
    if (featured) {
        return (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative overflow-hidden">
                        <Link to={`/tin-tuc/${article.id}`}>
                            <img 
                                src={article.thumbnailImageId || './thanhTich.jpg'} 
                                alt={article.title}
                                className="w-full h-64 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                            />
                        </Link>
                    </div>
                    
                    <div className="flex flex-col p-6 md:p-8">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${category.bgColor} ${category.textColor}`}>
                                <span>{category.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <FaCalendarDay />
                                <span>{formatDate(article.createdAt)}</span>
                            </div>
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-3 flex-grow line-clamp-3">
                            <Link to={`/tin-tuc/${article.id}`} className="hover:text-blue-600 transition-colors">
                                {article.title}
                            </Link>
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 line-clamp-3">
                            {createExcerpt(article.content, 150)}
                        </p>
                        <Link to={`/tin-tuc/${article.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 group/link">
                            Đọc chi tiết
                            <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // --- Giao diện cho Card Thường ---
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
            <div className="relative overflow-hidden">
                <Link to={`/tin-tuc/${article.id}`}>
                    <img 
                        src={article.thumbnailImageId || './thanhTich.jpg'} 
                        alt={article.title} 
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                </Link>
            </div>
            
            <div className="p-5">
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${category.bgColor} ${category.textColor} mb-3`}>
                    <span>{category.name}</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 leading-tight mb-2 line-clamp-2">
                    <Link to={`/tin-tuc/${article.id}`} className="hover:text-blue-600 transition-colors">
                        {article.title}
                    </Link>
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <FaCalendarDay />
                    <span>{formatDate(article.createdAt)}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;