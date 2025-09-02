import { useEffect } from 'react';

const offlineService = {
    saveData: (key: string, data: any) => {
        localStorage.setItem(key, JSON.stringify(data));
    },

    getData: (key: string) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    removeData: (key: string) => {
        localStorage.removeItem(key);
    },

    clearAllData: () => {
        localStorage.clear();
    },

    useOfflineData: (key: string, initialValue: any) => {
        const [data, setData] = useState(() => {
            return offlineService.getData(key) || initialValue;
        });

        useEffect(() => {
            offlineService.saveData(key, data);
        }, [key, data]);

        return [data, setData];
    }
};

export default offlineService;