import { useState } from 'react';

interface Highlight {
    id: string;
    text: string;
    page: number;
    createdAt: Date;
}

const highlightService = () => {
    const [highlights, setHighlights] = useState<Highlight[]>([]);

    const addHighlight = (text: string, page: number) => {
        const newHighlight: Highlight = {
            id: new Date().toISOString(),
            text,
            page,
            createdAt: new Date(),
        };
        setHighlights((prev) => [...prev, newHighlight]);
        // Save highlights to local storage or server
    };

    const getHighlights = () => {
        // Fetch highlights from local storage or server
        return highlights;
    };

    const removeHighlight = (id: string) => {
        setHighlights((prev) => prev.filter((highlight) => highlight.id !== id));
        // Update local storage or server
    };

    return {
        addHighlight,
        getHighlights,
        removeHighlight,
    };
};

export default highlightService;