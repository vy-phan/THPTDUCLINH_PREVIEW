const clubData = [
    {
        name: 'CLB Hát Nhạc Cụ',
        description: 'Nơi tài năng ca hát và biểu diễn được tỏa sáng.',
        imageUrl: '/clb/hat.webp',
        color: 'from-purple-500 to-pink-500',
    },
    {
        name: 'CLB Diễn kịch',
        description: 'Sân khấu cho những tâm hồn đam mê nghệ thuật sân khấu.',
        imageUrl: '/clb/kich.webp',
        color: 'from-red-500 to-orange-500',
    },
    {
        name: 'CLB Nhảy',
        description: 'Cháy hết mình với những bước nhảy sôi động và hiện đại.',
        imageUrl: '/clb/nhay.webp',
        color: 'from-blue-500 to-teal-500',
    },
    {
        name: 'CLB Sách',
        description: 'Khám phá tri thức và chia sẻ niềm đam mê đọc sách.',
        imageUrl: '/clb/sach.webp',
        color: 'from-green-500 to-emerald-500',
    },
    {
        name: 'CLB Tiếng Anh',
        description: 'Nâng cao kỹ năng ngoại ngữ qua các hoạt động tương tác.',
        imageUrl: '/clb/tiengAnh.webp',
        color: 'from-indigo-500 to-purple-500',
    },
    {
        name: 'CLB Truyền thông',
        description: 'Ghi lại và lan tỏa những khoảnh khắc đáng nhớ của trường.',
        imageUrl: '/clb/truyenThong.webp',
        color: 'from-yellow-500 to-orange-500',
    },
    {
        name: 'CLB Múa',
        description: 'Thăng hoa cùng những điệu múa uyển chuyển và đầy cảm xúc.',
        imageUrl: '/clb/mua.webp',
        color: 'from-pink-500 to-rose-500',
    },
];

const ClubSection = () => {
    return (
        <section className="relative bg-blue-50 py-12 sm:py-20 overflow-hidden">
            
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12 sm:mb-20">
                    <h2 className="py-4 text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-4">
                        Câu Lạc Bộ Học Sinh
                    </h2>
                    <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        Nơi học sinh được phát triển toàn diện kỹ năng, thể hiện đam mê và kết nối bạn bè cùng chí hướng.
                    </p>
                    
                    {/* Stats */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-8">
                        <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-blue-600">7</div>
                            <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Câu lạc bộ</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-purple-600">300+</div>
                            <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Thành viên</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-green-600">50+</div>
                            <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Hoạt động</div>
                        </div>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {clubData.map((club, index) => (
                        <div 
                            key={index} 
                            className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
                            style={{ 
                                animationDelay: `${index * 100}ms`,
                                animation: 'fadeInUp 0.8s ease-out forwards'
                            }}
                        >
                            {/* Image Container - Square aspect ratio */}
                            <div className="relative aspect-square overflow-hidden">
                                <img
                                    src={club.imageUrl}
                                    alt={`Câu lạc bộ ${club.name}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                
                                {/* Base Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                                
                                {/* Color Gradient Overlay - Always visible, darker on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-t ${club.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                                
                                {/* Text Content Overlay */}
                                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 lg:p-7">
                                    <div className="transform translate-y-0 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-white transition-colors duration-300">
                                            {club.name}
                                        </h3>
                                        
                                        <p className="text-white/90 group-hover:text-white text-xs sm:text-sm lg:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-all duration-300">
                                            {club.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Border Gradient */}
                            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${club.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClubSection;