import type { Destination } from '../data/destinations';

export function getDestinationImage(destination: Destination): string {
  // 1. Check if admin image URL is provided and valid
  if (destination.admin_image_url && isValidImageUrl(destination.admin_image_url)) {
    return destination.admin_image_url;
  }

  // 2. Check if the main image_url is a direct image URL (not a search page)
  if (destination.image_url && isValidImageUrl(destination.image_url)) {
    return destination.image_url;
  }

  // 3. Fallback based on category
  const categoryMap: Record<string, string> = {
    'Waterfall & Dam': '/waterfall-placeholder.jpg',
    'Eco Tourism': '/eco-hero.jpg', // Using existing asset
    'Religious Tourism': '/religious-placeholder.jpg',
    'Heritage Tourism': '/culture-hero.jpg' // Using existing asset
  };

  // If we have mapped a fallback for this category, return it
  if (destination.category && categoryMap[destination.category]) {
    // For now we will return a themed placeholder from unsplash if we don't have local ones for all
    if (destination.category === 'Waterfall & Dam') {
      return 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=1000&auto=format&fit=crop';
    } else if (destination.category === 'Religious Tourism') {
      return 'https://images.unsplash.com/photo-1570534238547-4952676f254e?q=80&w=1000&auto=format&fit=crop';
    }
    return categoryMap[destination.category];
  }

  // 4. Ultimate fallback
  return 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=1000&auto=format&fit=crop';
}

// Helper to determine if a URL points directly to an image rather than a webpage
function isValidImageUrl(url: string): boolean {
  if (!url) return false;
  
  // Exclude Wikimedia MediaSearch or any URL that looks like a search page
  if (url.includes('MediaSearch') || url.includes('Special:Search')) {
    return false;
  }
  
  // Check if it has a common image extension or is from a known image hosting domain
  const hasImageExtension = /\.(jpg|jpeg|png|webp|avif|gif|svg)$/i.test(url);
  const isImageHost = url.includes('images.unsplash.com') || url.includes('cloudinary.com') || url.includes('imagedelivery.net');
  
  return hasImageExtension || isImageHost;
}

export function getFallbackGradient(destination: Destination): string {
  // In case we want to show a CSS gradient fallback instead of an image
  const categoryColors: Record<string, string> = {
    'Waterfall & Dam': 'from-blue-500 to-cyan-400',
    'Eco Tourism': 'from-green-600 to-emerald-400',
    'Religious Tourism': 'from-orange-500 to-amber-400',
    'Heritage Tourism': 'from-stone-600 to-amber-700'
  };

  return categoryColors[destination.category] || 'from-gray-600 to-gray-400';
}
