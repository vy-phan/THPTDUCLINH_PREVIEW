import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface FaqItem {
    question: string;
    answer: string;
}

const faqData: FaqItem[] = [
    {
        question: 'Trường THPT Đức Linh có phải là trường công lập không?',
        answer: 'Vâng, Trường THPT Đức Linh là trường trung học phổ thông công lập thuộc hệ thống giáo dục quốc dân của tỉnh Lâm Đồng (trước đây là tỉnh Bình Thuận).'
    },
    {
        question: 'Điểm chuẩn vào Trường THPT Đức Linh thường là bao nhiêu?',
        answer: 'Điểm chuẩn vào Trường THPT Đức Linh thay đổi theo từng năm dựa trên kết quả kỳ thi tuyển sinh do Sở GD&ĐT tổ chức và chỉ tiêu tuyển sinh của trường. Phụ huynh và học sinh cần theo dõi thông báo chính thức hàng năm trên Fanpagpe trường.'
    },
    {
        question: 'Chất lượng giáo dục tại Trường THPT Đức Linh có tốt không?',
        answer: 'Dựa trên các thành tích như tỷ lệ tốt nghiệp cao (trên 90%), có học sinh giỏi cấp tỉnh, và đặc biệt là danh hiệu Trường THPT Chuẩn Quốc gia, có thể thấy Trường THPT Đức Linh có chất lượng giáo dục ổn định và được công nhận.'
    },
    {
        question: 'Cơ sở vật chất của trường có hiện đại không?',
        answer: 'Trường đã được đầu tư xây dựng cơ sở vật chất khang trang với đầy đủ phòng học, phòng chức năng, thư viện và khuôn viên rộng rãi, xanh mát, đáp ứng tốt nhu cầu dạy và học theo chương trình phổ thông mới.'
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0); 

    const handleClick = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className=" py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                {/* --- Header Section --- */}
                <div className="text-center mb-12">
                    <h2 className="py-4 text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-gray-800 bg-clip-text text-transparent">
                        Câu Hỏi Thường Gặp
                    </h2>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Những thắc mắc phổ biến về thông tin tuyển sinh, chất lượng đào tạo và cơ sở vật chất của nhà trường.
                    </p>
                </div>

                {/* --- BƯỚC 3: "Lột xác" UI cho Accordion --- */}
                <div className='w-full rounded-2xl bg-white p-2 shadow-lg'>
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`
                                rounded-xl transition-colors duration-300
                                ${activeIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'}
                                ${index !== faqData.length - 1 ? 'mb-2' : ''}
                            `}
                        >
                            <button
                                onClick={() => handleClick(index)}
                                className="flex w-full items-center justify-between p-4 sm:p-5 text-left"
                            >
                                <span className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${activeIndex === index ? 'text-blue-600' : 'text-gray-800'}`}>
                                    {item.question}
                                </span>
                                <Plus
                                    className={`
                                        h-6 w-6 flex-shrink-0 transition-transform duration-500 ease-in-out
                                        ${activeIndex === index ? 'rotate-45 text-blue-600' : 'rotate-0 text-gray-500'}
                                    `}
                                />
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                                    >
                                        <p className="px-4 sm:px-5 pb-5 text-gray-700 text-sm sm:text-base leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;