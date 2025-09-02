import { useState } from 'react';

interface Bookmark {
    id: string;
    page: number;
    note?: string;
}

const useBookmarkService = () => {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

    const addBookmark = (page: number, note?: string) => {
        const newBookmark: Bookmark = {
            id: `${Date.now()}`,
            page,
            note,
        };
        setBookmarks((prevBookmarks) => [...prevBookmarks, newBookmark]);
    };

    const removeBookmark = (id: string) => {
        setBookmarks((prevBookmarks) => prevBookmarks.filter(bookmark => bookmark.id !== id));
    };

    const getBookmarks = () => {
        return bookmarks;
    };

    return {
        addBookmark,
        removeBookmark,
        getBookmarks,
    };
};

export default useBookmarkService;