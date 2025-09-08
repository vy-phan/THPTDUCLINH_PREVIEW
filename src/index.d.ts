declare global {
    type PostTypeEnum = 'news' | 'announcement';
    type ImageTypeEnum = 'banner' | 'news' | 'announcement';
    type UserRoleEnum = 'user' | 'editor' | 'admin';

    interface PostType {
        id: string;
        title: string;
        content: string;
        thumbnailImageId?: string | null;
        isPublished: boolean;
        type: PostTypeEnum;
        createdAt: string;
        updatedAt: string;
    }

    interface ImageType {
        id: string;
        path: string;
        altText?: string | null;
        type: ImageTypeEnum;
        createdAt: string;
    }

    interface BannerType {
        id: string;
        imageId: string;
        isActive: boolean;
        displayOrder: number;
    }


    interface UserType {
        id: string; 
        email: string;
        displayName: string;
        avatarUrl?: string | null; 
        role: UserRoleEnum;
        provider?: string | null; 
        createdAt: string; 
        updatedAt: string; 
    }

    interface AuthResponse {
        success: boolean;
        message: string;
        token: string;
        user: User;
    }
}

export { };