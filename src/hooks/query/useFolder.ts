import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import showToaster from "../../helpers/utils/toaster";
import { FolderInterface } from "../../interface/folder.interface";
import { SuccessResponseIn, WithPagination } from "../../interface/response.interface";
import folderService from "../../services/folder.service";

export const useFolderInfiniteQuery = () => {

    return useInfiniteQuery({
        queryKey: ['folders'],
        queryFn: ({ pageParam = 1 }) => folderService.getFolders({ currentPage: pageParam, limit: 10 }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, pages) => {
            if (lastPage.success && pages.length < +lastPage.data.totalPages) {
                return lastPage.data.currentPage + 1;
            }
        },
    });
}

export const useFolderCreateMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: folderService.createFolder,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                onClose();
                // Invalidate the query to refetch the data
                queryClient.invalidateQueries({
                    queryKey: ['folders'],
                });
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useFolderColorUpdateMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: folderService.updateFolder,
        onSuccess: (data, variables) => {
            if (data.success) {
                showToaster.success(data.message);

                // Update the cache manually without refetching
                queryClient.setQueryData<{ pages: Array<SuccessResponseIn<WithPagination<FolderInterface>>> }>(['folders'], (oldData) => {
                    if (oldData) {
                        return {
                            ...oldData,
                            pages: oldData.pages.map((page) => ({
                                ...page,
                                data: {
                                    ...page.data,
                                    content: page.data.content.map((folder) => (folder.id === variables.id ? { ...folder, ...variables } : folder)),
                                },
                            })),
                        };
                    }
                    return oldData;
                });


                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useFolderUpdateMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: folderService.updateFolder,
        onSuccess: (data, variables) => {
            if (data.success) {
                showToaster.success(data.message);
                onClose();

                // Update the cache manually without refetching
                queryClient.setQueryData<{ pages: Array<SuccessResponseIn<WithPagination<FolderInterface>>> }>(['folders'], (oldData) => {
                    if (oldData) {
                        return {
                            ...oldData,
                            pages: oldData.pages?.map((page) => ({
                                ...page,
                                data: {
                                    ...page.data,
                                    content: page.data.content.map((folder: FolderInterface) =>
                                        folder.id === variables.id ? { ...folder, ...variables } : folder
                                    ),
                                },
                            })),
                        };
                    }
                    return oldData;
                });

                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
            } else {
                showToaster.error(data.message);
            }
        },
    });
}


export const useDeleteFolderMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: folderService.deleteFolder,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                onClose()

                // Invalidate the query to refetch the data
                queryClient.invalidateQueries({
                    queryKey: ['folders'],
                });
            } else {
                showToaster.error(data.message);
            }
        },
    });
}