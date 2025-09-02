import { User, Book } from '../types'; // Assuming you have User and Book types defined in your types/index.ts

class AdminService {
    private users: User[] = [];
    private books: Book[] = [];

    constructor() {
        // Initialize with some default users and books if needed
    }

    createUser(email: string, password: string): User {
        const newUser: User = { email, password, id: this.generateId() };
        this.users.push(newUser);
        return newUser;
    }

    deleteUser(userId: string): void {
        this.users = this.users.filter(user => user.id !== userId);
    }

    getUser(userId: string): User | undefined {
        return this.users.find(user => user.id === userId);
    }

    blockUser(userId: string, duration: number): void {
        const user = this.getUser(userId);
        if (user) {
            user.isBlocked = true;
            setTimeout(() => {
                user.isBlocked = false;
            }, duration);
        }
    }

    grantBookAccess(userId: string, bookId: string): void {
        const user = this.getUser(userId);
        const book = this.books.find(book => book.id === bookId);
        if (user && book) {
            user.accessibleBooks.push(bookId);
        }
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}

export default new AdminService();