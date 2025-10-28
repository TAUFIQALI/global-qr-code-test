import { useQuery } from '@tanstack/react-query';

import WebSiteService from '../../services/website.service';
import WebsiteFormField from '../../interface/website-form-fields';

export const useWebsiteFormListById = (id: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ['website-form-field-list', id],
    queryFn: () => WebSiteService.websiteFormListById(id),
  });

  if (data?.success) {
    return { data: data.data.content, isLoading };
  }
  return { data: [] as WebsiteFormField[], isLoading };
};
