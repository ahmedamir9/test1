export interface User {
    id: string;
    email: string;
    role: 'student' | 'admin';
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface Book {
    id: string;
    title: string;
    author: string;
    year: number;
    modules: string[];
    content: string;
}

export interface Note {
    id: string;
    userId: string;
    bookId: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Highlight {
    id: string;
    userId: string;
    bookId: string;
    text: string;
    createdAt: Date;
}

export interface Bookmark {
    id: string;
    userId: string;
    bookId: string;
    page: number;
    createdAt: Date;
}

export interface AdminAction {
    userId: string;
    action: 'suspend' | 'grantAccess' | 'revokeAccess';
    duration?: number; // duration in days
    createdAt: Date;
}

export interface Theme {
    mode: 'light' | 'dark';
    brightness: number; // 0 to 100
}