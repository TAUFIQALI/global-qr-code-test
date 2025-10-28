import { create } from 'zustand'
import generateRandomString from '../../helpers/utils/generateRandomString';
import { websiteOrderByList } from './../../helpers/constant/websiteConstant';

interface WebsiteListFilter {
    currentPage: number,
    limit: number,
    searchText: string;
    folderId: number | null;
    isFavorite: boolean;
    isArchived: boolean;
    inTrash: boolean;
    renderId: string;
    orderBy: string;
}

// Define the shape of your store's state
interface WebsiteListStore {
    filter: WebsiteListFilter;
    newWebsiteFolderId: null | number;

    selectNewWebsiteFolderId: (folderId: null | number) => void;
    selectedWebsiteIds: number[];

    selectWebsiteIds: (ids: number[]) => void;
    toggleSelectSingleWebsite: (id: number) => void;
    setWebsiteListCurrentPage: (page: number) => void;
    setWebsiteListLimit: (limit: number) => void;

    selectFolderId: (folderId: null | number) => void;
    selectFavoriteFolder: () => void;
    selectArchivedFolder: () => void;
    selectTrashFolder: () => void;
    addWebsiteSearchTextFilter: (searchText: string) => void;
    addWebsiteOrderByFilter: (orderBy: string) => void;
    resetOnlyWebsiteFilter: () => void;
    resetWebsiteListFilter: () => void;
}


// Create the store using Zustand
const useWebsiteListStore = create<WebsiteListStore>((set) => ({
    filter: {
        currentPage: 1,
        limit: 10,
        searchText: '',
        folderId: null,
        isFavorite: false,
        isArchived: false,
        inTrash: false,
        renderId: '',
        orderBy: websiteOrderByList[2].value
    },
    newWebsiteFolderId: null,
    selectedWebsiteIds: [],
    selectNewWebsiteFolderId: (folderId) => set({ newWebsiteFolderId: folderId }),

    selectWebsiteIds: (ids) => set({ selectedWebsiteIds: ids }),
    toggleSelectSingleWebsite: (websiteId) => set(state => {
        const selectedWebsiteIds = [...state.selectedWebsiteIds];
        const currentFormIndex = selectedWebsiteIds.findIndex(
            selectedId => selectedId === websiteId
        )
        if (currentFormIndex !== -1) {
            selectedWebsiteIds.splice(currentFormIndex, 1)
        } else {
            selectedWebsiteIds.push(websiteId)
        }
        return {
            ...state,
            selectedWebsiteIds: selectedWebsiteIds
        }
    }),

    setWebsiteListCurrentPage: (page) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            currentPage: page,
        }
    })),
    setWebsiteListLimit: (limit) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            limit: limit,
        }
    })),
    selectFolderId: (folderId) => set((state => ({
        ...state,
        selectedWebsiteIds: [],
        filter: {
            ...state.filter,
            currentPage: 1,
            folderId: folderId,
            isFavorite: false,
            isArchived: false,
            inTrash: false,
            renderId: generateRandomString(5),
        }
    }))),
    selectFavoriteFolder: () => set(state => ({
        ...state,
        selectedWebsiteIds: [],
        filter: {
            ...state.filter,
            currentPage: 1,
            folderId: null,
            isFavorite: true,
            isArchived: false,
            inTrash: false,
            renderId: generateRandomString(5),
        }
    })),
    selectArchivedFolder: () => set(state => ({
        ...state,
        selectedWebsiteIds: [],
        filter: {
            ...state.filter,
            currentPage: 1,
            folderId: null,
            isFavorite: false,
            isArchived: true,
            inTrash: false,
            renderId: generateRandomString(5),
        }
    })),
    selectTrashFolder: () => set(state => ({
        ...state,
        selectedWebsiteIds: [],
        filter: {
            ...state.filter,
            currentPage: 1,
            folderId: null,
            isFavorite: false,
            isArchived: false,
            inTrash: true,
            renderId: generateRandomString(5),
        }
    })),
    addWebsiteSearchTextFilter: (searchText) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            currentPage: 1,
            searchText: searchText
        }
    })),
    addWebsiteOrderByFilter: (orderBy) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            orderBy: orderBy
        }
    })),
    resetOnlyWebsiteFilter: () => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            searchText: '',
            orderBy: websiteOrderByList[2].value,
        }
    })),
    resetWebsiteListFilter: () => set(state => ({
        ...state,
        selectedWebsiteIds: [],
        filter: {
            currentPage: 1,
            limit: 10,
            searchText: '',
            folderId: null,
            isFavorite: false,
            isArchived: false,
            inTrash: false,
            orderBy: websiteOrderByList[2].value,
            renderId: '',
        }
    })),
}));

export default useWebsiteListStore;