export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1546743153-f726cb3dbce7?q=80&w=800&auto=format&fit=crop';

export const getValidImageUrl = (item: any): string => {
  if (!item) return FALLBACK_IMAGE;

  // 1. Admin Verified / Uploaded image
  if (item.admin_image_url) {
    return item.admin_image_url;
  }
  
  // 2. Existing Valid Image / Auto Image
  if (item.image_url) {
    // Ignore Wikipedia search links which are not direct image files
    if (item.image_url.includes('Special:MediaSearch') || item.image_url.includes('wikipedia.org/wiki/Special')) {
      return FALLBACK_IMAGE;
    }
    return item.image_url;
  }
  
  // 3. Fallback
  return FALLBACK_IMAGE;
};
