import React from 'react';
import { FaFacebookF } from 'react-icons/fa'; 

interface FacebookFanpageProps {
  pageUrl: string;
}

const FacebookFanpage: React.FC<FacebookFanpageProps> = ({ pageUrl }) => {
  const encodedUrl = encodeURIComponent(pageUrl);

  return (
    <aside className="w-full lg:sticky lg:top-24">
      {/* 
        ============================================================
        GIAO DIỆN DÀNH CHO MOBILE (Hiển thị trên màn < lg)
        ============================================================
      */}
      <a
        href={pageUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 p-4 bg-white rounded-lg shadow-md flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 lg:hidden"
      >
        <div className="bg-blue-600 text-white rounded-full p-3 flex-shrink-0">
          <FaFacebookF className="w-6 h-6" />
        </div>
        <div className="flex-grow">
          <h3 className="font-bold text-gray-800">
            Fanpage Nhà trường
          </h3>
          <p className="text-sm text-gray-600">
            Cập nhật thông tin mới nhất trên Facebook.
          </p>
        </div>
      </a>

      {/* 
        ============================================================
        GIAO DIỆN DÀNH CHO DESKTOP (Hiển thị trên màn >= lg)
        ============================================================
      */}
      <div className="hidden lg:block mt-6 bg-white rounded-lg shadow-md overflow-hidden">
        <iframe
          src={`https://www.facebook.com/plugins/page.php?href=${encodedUrl}&tabs=timeline&width=360&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId`}
          width="100%"
          height="500"
          style={{ border: 'none', overflow: 'hidden' }}
          allowFullScreen={true}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          title="Facebook Fanpage"
          loading="lazy"
        ></iframe>
      </div>
    </aside>
  );
};

export default FacebookFanpage;