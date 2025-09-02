import { Note } from '../types'; // Assuming there's a Note type defined in types/index.ts

class NoteService {
    private notes: Record<string, Note[]> = {}; // Store notes by user ID

    constructor() {
        // Load notes from local storage if available
        const storedNotes = localStorage.getItem('notes');
        if (storedNotes) {
            this.notes = JSON.parse(storedNotes);
        }
    }

    public getNotes(userId: string): Note[] {
        return this.notes[userId] || [];
    }

    public saveNote(userId: string, note: Note): void {
        if (!this.notes[userId]) {
            this.notes[userId] = [];
        }
        this.notes[userId].push(note);
        this.saveToLocalStorage();
    }

    public deleteNote(userId: string, noteId: string): void {
        if (this.notes[userId]) {
            this.notes[userId] = this.notes[userId].filter(note => note.id !== noteId);
            this.saveToLocalStorage();
        }
    }

    private saveToLocalStorage(): void {
        localStorage.setItem('notes', JSON.stringify(this.notes));
    }
}

export default new NoteService();