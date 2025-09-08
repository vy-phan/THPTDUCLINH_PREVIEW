import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/fomatDate';

interface FeaturedPostCardProps {
  post: PostType;
}

const FeaturedPostCard: React.FC<FeaturedPostCardProps> = ({ post }) => {
  const createExcerpt = (content: string, maxLength: number = 150): string => {
    const plainText = content.replace(/<[^>]+>/g, '');
    if (plainText.length <= maxLength) return plainText;
    return plainText.substring(0, maxLength) + '...';
  };

  return (
    <article className="group">
      <Link to={`/tin-tuc/${post.id}`}>
        <div className="overflow-hidden rounded-lg mb-4">
          <img
            src={post.thumbnailImageId || './thanhTich.jpg'}
            alt={post.title}
            className="w-full aspect-video object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight transition-colors duration-300 group-hover:text-blue-600">
          {post.title}
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          {formatDate(post.createdAt)}
        </p>
        <p className="text-gray-600 mt-3 leading-relaxed line-clamp-3">
          {createExcerpt(post.content)}
        </p>
      </Link>
    </article>
  );
};

export default FeaturedPostCard;