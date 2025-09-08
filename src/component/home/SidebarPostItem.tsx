import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/fomatDate';

interface SidebarPostItemProps {
  post: PostType;
}

const SidebarPostItem: React.FC<SidebarPostItemProps> = ({ post }) => {
  return (
    <li className="py-4">
      <Link to={`/tin-tuc/${post.id}`} className="flex items-start gap-4 group">
        <img
          src={post.thumbnailImageId || './thanhTich.jpg'}
          alt={post.title}
          className="w-24 h-16 object-cover rounded-md flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-grow">
          <h4 className="font-semibold text-gray-800 leading-tight line-clamp-3 transition-colors duration-300 group-hover:text-blue-600">
            {post.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {formatDate(post.createdAt)}
          </p>
        </div>
      </Link>
    </li>
  );
};

export default SidebarPostItem;