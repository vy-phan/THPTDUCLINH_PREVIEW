import  { useEffect, useRef, useState, ReactNode } from "react";
import { useScroll, useTransform, motion } from "motion/react";

// Định nghĩa kiểu dữ liệu cho mỗi mục trong timeline
interface TimelineEntry {
  title: string;
  content: ReactNode;
}

// Định nghĩa kiểu dữ liệu cho props của component
interface HistoryTimelineProps {
  data: TimelineEntry[];
}

export const HistoryTimeline = ({ data }: HistoryTimelineProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    // Tính toán chiều cao của container chứa nội dung để vẽ đường kẻ
    useEffect(() => {
        if (ref.current) {
            setHeight(ref.current.offsetHeight);
        }
    }, [ref, data]); 

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 20%", "end 80%"],
    });

    const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
    const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <div className="w-full font-sans md:px-10" ref={containerRef}>
            <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-start pt-10 md:pt-24 md:gap-10"
                    >
                        <div className="sticky flex flex-col md:flex-row z-10 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                            <div className="absolute left-3 md:left-2 h-10 w-10 rounded-full bg-white flex items-center justify-center ring-4 ring-blue-500/20">
                                <div className="h-4 w-4 rounded-full bg-blue-100 border-2 border-blue-200" />
                            </div>
                            <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-black">
                                {item.title}
                            </h3>
                        </div>

                        {/* Phần nội dung chính */}
                        <div className="relative pl-20 pr-4 md:pl-4 w-full">
                            <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-gray-400">
                                {item.title}
                            </h3>
                            {item.content}
                        </div>
                    </div>
                ))}
                
                {/* Đường kẻ dọc animation */}
                <div
                    style={{ height: `${height}px` }}
                    className="absolute md:left-6 left-[18px] top-0 overflow-hidden w-[2px] bg-blue-100"
                >
                    <motion.div
                        style={{ height: heightTransform, opacity: opacityTransform }}
                        className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"
                    />
                </div>
            </div>
        </div>
    );
};