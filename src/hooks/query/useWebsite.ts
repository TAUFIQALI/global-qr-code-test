import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import removeFalsyObjectProperty from "../../helpers/utils/removeFalsyObjectProperty";
import showToaster from "../../helpers/utils/toaster";
import ResponseInterface, { WithPagination } from "../../interface/response.interface";
import { IWebsite } from "../../interface/website.interface";
import webSiteService from "../../services/website.service";
import useWebsiteListStore from "../stores/useWebsiteListStore";
import { useNavigate } from "react-router-dom";


export const useGetWebsiteListQuery = () => {
    const { filter } = useWebsiteListStore();
    const body = removeFalsyObjectProperty(filter);
    return useQuery({ queryKey: ['websiteList', body], queryFn: () => webSiteService.getWebsites(body) })
}

export const useToggleWebsiteFavStatusMutation = (isFavorite = false) => {
    const queryClient = useQueryClient();
    const { filter } = useWebsiteListStore();

    const body = removeFalsyObjectProperty(filter);
    return useMutation({
        mutationFn: webSiteService.toggleWebsiteFavStatus,
        onSuccess: (data, variables) => {
            if (data.success) {
                showToaster.success(data.message);
                // Update the cache manually without refetching
                queryClient.setQueryData<ResponseInterface<WithPagination<IWebsite>>>(['websiteList', body], (oldData) => {
                    if (oldData?.success) {
                        return {
                            ...oldData,
                            data: {
                                ...oldData.data,
                                content: oldData.data.content.map((websiteInfo) =>
                                    websiteInfo.id === variables.websiteId ? { ...websiteInfo, isFavorite: variables.isFavorite } : websiteInfo
                                ),
                            },
                        };
                    }
                    return oldData;
                });

                if (isFavorite) queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
            } else {
                showToaster.error(data.message);
            }
        },
    })
}

export const useToggleArchiveStatusMutation = () => {
    const queryClient = useQueryClient();
    const { selectWebsiteIds } = useWebsiteListStore();

    return useMutation({
        mutationFn: webSiteService.toggleArchiveStatus,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
                selectWebsiteIds([]);
            } else {
                showToaster.error(data.message);
            }
        },
    });
}


export const useDeleteWebsiteMutation = () => {
    const queryClient = useQueryClient();
    const { selectWebsiteIds } = useWebsiteListStore();

    return useMutation({
        mutationFn: webSiteService.deleteWebsite,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
                selectWebsiteIds([]);
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useDeleteForeverWebsiteMutation = (onCloseModal: () => void) => {
    const queryClient = useQueryClient();
    const { selectWebsiteIds } = useWebsiteListStore();

    return useMutation({
        mutationFn: webSiteService.deleteWebsiteForever,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
                selectWebsiteIds([]);
                onCloseModal();
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useAddWebsiteToFolderMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();
    const { selectWebsiteIds } = useWebsiteListStore();

    return useMutation({
        mutationFn: webSiteService.addWebsitesToFolders,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                onClose();
                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
                selectWebsiteIds([]);
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useRemoveFolderFromWebsiteMutation = () => {
    const queryClient = useQueryClient();
    const { filter } = useWebsiteListStore();
    const body = removeFalsyObjectProperty(filter);

    return useMutation({
        mutationFn: webSiteService.removeFolderFromWebsite,
        onSuccess: (data, variables) => {
            if (data.success) {
                showToaster.success(data.message);

                queryClient.setQueryData<ResponseInterface<WithPagination<IWebsite>>>(['websiteList', body], (oldData) => {
                    if (oldData?.success) {
                        return {
                            ...oldData,
                            data: {
                                ...oldData.data,
                                content: oldData.data.content.map((websiteInfo) =>
                                    websiteInfo.id === variables.websiteId ? { ...websiteInfo, folder: websiteInfo.folder?.filter(f => f.folderId !== variables.folderId) } : websiteInfo
                                ),
                            },
                        };
                    }
                    return oldData;
                });

                if (variables.folderId === filter.folderId) {
                    queryClient.invalidateQueries({
                        queryKey: ["websiteList"]
                    })
                }

            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useUpdateWebsiteMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();
    const { filter } = useWebsiteListStore();
    const body = removeFalsyObjectProperty(filter);


    return useMutation({
        mutationFn: webSiteService.renamedWebsite,
        onSuccess: (data, variables) => {
            if (data.success) {
                showToaster.success(data.message);
                // Update the cache manually without refetching
                queryClient.setQueryData<ResponseInterface<WithPagination<IWebsite>>>(['websiteList', body], (oldData) => {
                    if (oldData?.success) {
                        return {
                            ...oldData,
                            data: {
                                ...oldData.data,
                                content: oldData.data.content.map((websiteInfo) =>
                                    websiteInfo.id === variables.websiteId ? { ...websiteInfo, name: variables.name } : websiteInfo
                                ),
                            },
                        };
                    }
                    return oldData;
                });

                onClose();
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useCreateWebsiteMutation = () => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: webSiteService.addWebsite,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);

                navigate('/wbuilder/site/' + data.data.id);
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useCreateWebsiteByTemplateMutation = (onClose: () => void) => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: webSiteService.createWebsiteByTemplate,
        onSuccess: (data) => {
            if (data.success) {
                navigate('/wbuilder/site/' + data.data.id);
                onClose();
            } else {
                showToaster.error(data.message);
            }
        },
    });
}

export const useCloneWebsiteMutation = (onClose: () => void) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: webSiteService.cloneWebsite,
        onSuccess: (data) => {
            if (data.success) {
                showToaster.success(data.message);
                queryClient.invalidateQueries({
                    queryKey: ['websiteList'],
                });
                onClose();
            } else {
                showToaster.error(data.message);
            }
        },
    });
}


