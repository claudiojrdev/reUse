
export interface User {
    id: number;
    name: string;
    username: string;
    bio: string;
    followers: number;
    email: string;
    password: string;
    avatarUrl?: string;
    projects?: Project[];
}

export interface SocialStats {
    likes: number;
    comments: Comment[];
}

export interface ProjectStep {
    id: number;
    title: string;
    cover: string;
    photosUrls:string[],
    content: string;
    socialStats: SocialStats;
}

export interface Project {
    id: number;
    author: User;
    title: string;
    cover: string;
    photosUrls:string[],
    content: string;
    createdAt: string;
    tags: string[];
    socialStats: SocialStats
    projectSteps: ProjectStep[];
}

export interface Comment {
    id: number;
    author: User;
    content: string;
    createdAt: string;
}


export type ProjectsMock = Project[];
export type UsersMock = User[];