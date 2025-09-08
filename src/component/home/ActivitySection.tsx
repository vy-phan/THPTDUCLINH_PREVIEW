import React from 'react';
import FeaturedPostCard from './FeaturedPostCard';
import SidebarPostItem from './SidebarPostItem';

interface ActivitySectionProps {
    title: string;
    posts: PostType[];
    linkHref?: string;
}

const ActivitySection: React.FC<ActivitySectionProps> = ({ title, posts, linkHref }) => {
    // Guard clause: Không render nếu không có dữ liệu
    if (!posts || posts.length === 0) {
        return null;
    }

    // Phân chia dữ liệu một cách logic
    const featuredPost = posts[0];
    const sidebarPosts = posts.slice(1, 5); // Lấy 5 bài tiếp theo cho sidebar

    return (
        <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex w-full items-center `}>
                    <h2 className="bg-blue-600 text-white font-bold uppercase py-2 px-5 text-sm tracking-wider whitespace-nowrap">
                        {title}
                    </h2>
                    <div className="h-[2px] flex-grow bg-blue-600"></div>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Main Content (chiếm 2/3) */}
                    <div className="lg:col-span-2">
                        {featuredPost && <FeaturedPostCard post={featuredPost} />}
                    </div>

                    {/* Sidebar (chiếm 1/3) */}
                    <aside>
                        {sidebarPosts.length > 0 && (
                            <ul className="divide-y divide-gray-200">
                                {sidebarPosts.map((post) => (
                                    <SidebarPostItem key={post.id} post={post} />
                                ))}
                            </ul>
                        )}
                        <a href={`/${linkHref}`} className="mt-6 inline-block text-blue-600 font-medium hover:underline">
                            Xem thêm {title} &rarr;
                        </a>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default ActivitySection;