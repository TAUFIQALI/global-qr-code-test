import { IWebsiteDomainInfo } from "../../interface/website.interface";

export const goToPreviewPage = (pageId: string, websiteId: string, isTemplate = false, domainInfo?: IWebsiteDomainInfo | null, subDomain?: string | null) => {
  let url = import.meta.env.VITE_APP_WEBSITE_EDITOR_URL;

  if (domainInfo) {
    window.open("https://" + domainInfo.domain, "_blank");
    return;
  }
  if (subDomain) {
    window.open("https://" + subDomain, "_blank");
    return;
  }

  if (isTemplate) {
    url += "/admin";
  }
  url += `/preview/${btoa(JSON.stringify({ pageId, websiteId }))}`;

  window.open(url, "_blank");
};
