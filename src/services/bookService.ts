import { Book } from '../types'; // Assuming you have a Book type defined in your types/index.ts
import { fetchBooksFromAPI, saveBookDataToAPI } from '../api'; // Placeholder for API functions

class BookService {
    private books: Book[] = [];

    constructor() {
        this.loadBooks();
    }

    private async loadBooks() {
        this.books = await fetchBooksFromAPI();
    }

    public getBooks(): Book[] {
        return this.books;
    }

    public async saveBook(book: Book): Promise<void> {
        this.books.push(book);
        await saveBookDataToAPI(book);
    }

    public async updateBook(updatedBook: Book): Promise<void> {
        const index = this.books.findIndex(book => book.id === updatedBook.id);
        if (index !== -1) {
            this.books[index] = updatedBook;
            await saveBookDataToAPI(updatedBook);
        }
    }

    public async deleteBook(bookId: string): Promise<void> {
        this.books = this.books.filter(book => book.id !== bookId);
        // Call API to delete the book if necessary
    }
}

export default new BookService();