export const generateEditorUrl = (pageId: string, websiteId: string, isTemplate = false, isTemplateCreator = false) => {

  const token = btoa(JSON.stringify({ pageId, websiteId }));
  if (isTemplateCreator) {
    return `/w-template-creator/wbuilder/page/${token}`
  } else if (isTemplate) {
    return `/template-user/website-template/page/${token}`
  } else {
    return `/wbuilder/page/${token}`;
  }
};

