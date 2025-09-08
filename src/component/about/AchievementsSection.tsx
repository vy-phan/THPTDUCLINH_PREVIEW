import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { GraduationCap, TrendingUp, Award } from 'lucide-react';

// Định nghĩa Type cho dữ liệu điểm chuẩn
interface ScoreData {
  year: string;
  score: number;
  shortYear: string;
}

// Dữ liệu điểm chuẩn qua các năm
const scoreHistory: ScoreData[] = [
  { year: '2022-2023', score: 18.5, shortYear: '22-23' },
  { year: '2023-2024', score: 22, shortYear: '23-24' },
  { year: '2024-2025', score: 22.25, shortYear: '24-25' },
];

// Màu cho các cột
const barColors = ['#3B82F6', '#2563EB', '#1D4ED8'];

const AchievementsSection: React.FC = () => {
  return (
    <section className="bg-blue-50 py-16 sm:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full -translate-y-48 translate-x-48 opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-100 rounded-full translate-y-40 -translate-x-40 opacity-30"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 mb-6">
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-slate-700">Thành Tích Xuất Sắc</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Những Con Số Ấn Tượng
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Minh chứng rõ nét cho chất lượng giáo dục hàng đầu và sự phát triển bền vững của nhà trường
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Điểm chuẩn tuyển sinh */}
          <div className="group bg-white rounded-2xl shadow-xl border border-slate-200 p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                <div className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300">
                  📊
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Điểm Chuẩn Lớp 10</h3>
                <p className="text-sm text-slate-500">Xu hướng tăng trưởng ổn định</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full">
                +3.75 điểm trong 3 năm
              </span>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={scoreHistory}
                  margin={{ top: 40, right: 30, left: 20, bottom: 5 }}
                >
                  <XAxis
                    dataKey="shortYear"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748B' }}
                  />
                  <YAxis
                    domain={[15, 25]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748B' }}
                  />
                  <Bar
                    dataKey="score"
                    radius={[8, 8, 0, 0]}
                    label={{
                      position: 'top',
                      fontSize: 14,
                      fontWeight: 'bold',
                      fill: '#1E293B'
                    }}
                  >
                    {scoreHistory.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                    ))}

                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2: Tỷ lệ tốt nghiệp */}
          <div className="group bg-white rounded-2xl shadow-xl border border-slate-200 p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-center h-full flex flex-col justify-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 transition-colors duration-300">
                <GraduationCap className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">Tỷ Lệ Tốt Nghiệp THPT</h3>

              <div className="relative mb-6">
                <div className="flex items-center justify-center">
                  <span className="text-7xl sm:text-8xl font-black text-green-600 tracking-tight">100</span>
                  <span className="text-2xl sm:text-3xl font-bold text-green-600 ml-1">%</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                  <Award className="w-4 h-4" />
                  Tỷ lệ tuyệt đối
                </div>

                <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
                  Năm học 2024, nhà trường tự hào đạt thành tích xuất sắc, vượt xa tỷ lệ trung bình toàn tỉnh
                </p>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-400 font-medium">
                    Nguồn: duclinh.binhthuan.dcs.vn
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">22.25</div>
              <div className="text-sm text-slate-600">Điểm chuẩn hiện tại</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-green-600 mb-1">100%</div>
              <div className="text-sm text-slate-600">Tỷ lệ tốt nghiệp</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">3+</div>
              <div className="text-sm text-slate-600">Năm tăng trưởng liên tiếp</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;