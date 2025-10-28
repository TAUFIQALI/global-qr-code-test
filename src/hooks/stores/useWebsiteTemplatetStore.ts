import { create } from 'zustand';

interface WebsiteTemplateFilter {
    searchText: string;
    categoryId: null | number,
    typeIds: number[],
    tagIds: number[],
}

interface WebsiteTemplateStore {
    filter: WebsiteTemplateFilter;
    addTemplateSearchText: (searchText: string) => void;
    addTemplateCategory: (categoryId: null | number) => void;
    toggleSelectTemplateType: (typeId: number) => void;
    toggleSelectTemplateTag: (tagId: number) => void;
}

const useWebsiteTemplateStore = create<WebsiteTemplateStore>((set) => ({
    filter: {
        searchText: '',
        categoryId: null,
        typeIds: [],
        tagIds: [],
    },
    addTemplateSearchText: (searchText) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            searchText: searchText
        }
    })),
    addTemplateCategory: (categoryId) => set(state => ({
        ...state,
        filter: {
            ...state.filter,
            categoryId: categoryId
        }
    })),
    toggleSelectTemplateType: (typeId) => set(state => {
        const typeIds = state.filter.typeIds.slice(0);
        const currentIndex = state.filter.typeIds.findIndex((id) => id === typeId);
        if (currentIndex !== -1) {
            typeIds.splice(currentIndex, 1);
            return { ...state, filter: { ...state.filter, typeIds: typeIds } }
        } else {
            return { ...state, filter: { ...state.filter, typeIds: [...typeIds, typeId] } }
        }
    }),

    toggleSelectTemplateTag: (tagId) => set(state => {
        const tagIds = state.filter.tagIds.slice(0);
        const currentIndex = state.filter.tagIds.findIndex((id) => id === tagId);
        if (currentIndex !== -1) {
            tagIds.splice(currentIndex, 1);
            return { ...state, filter: { ...state.filter, tagIds: tagIds } }
        } else {
            return { ...state, filter: { ...state.filter, tagIds: [...tagIds, tagId] } }
        }
    }),


}));

export default useWebsiteTemplateStore;