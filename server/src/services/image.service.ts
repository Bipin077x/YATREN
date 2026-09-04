import axios from 'axios';

export interface ImageSearchResult {
  url: string;
  source: string;
  source_url: string;
}

export class ImageService {
  /**
   * Searches for an image using available APIs.
   * Prioritizes Unsplash if API key exists, otherwise falls back to Wikimedia Commons.
   */
  static async searchDestinationImage(destinationName: string, district: string = ''): Promise<ImageSearchResult | null> {
    const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
    const query = `${destinationName}, ${district ? district + ', ' : ''}Jharkhand, India`;

    if (unsplashKey) {
      try {
        const response = await axios.get('https://api.unsplash.com/search/photos', {
          params: {
            query: query,
            orientation: 'landscape',
            per_page: 1,
          },
          headers: {
            Authorization: `Client-ID ${unsplashKey}`,
          },
        });

        if (response.data.results && response.data.results.length > 0) {
          const img = response.data.results[0];
          return {
            url: img.urls.regular,
            source: 'Unsplash',
            source_url: img.links.html,
          };
        }
      } catch (error) {
        console.error('Unsplash API search failed:', error);
      }
    }

    // Fallback: Wikimedia Commons / Wikipedia PageImages
    try {
      const response = await axios.get('https://en.wikipedia.org/w/api.php', {
        params: {
          action: 'query',
          format: 'json',
          prop: 'pageimages',
          generator: 'search',
          gsrsearch: destinationName + ' Jharkhand', // Simplify for Wikipedia
          gsrlimit: 3, // Search top 3 results
          pithumbsize: 1000,
        },
      });

      if (response.data.query && response.data.query.pages) {
        const pages = Object.values(response.data.query.pages) as any[];
        // Find the first page that actually has a thumbnail
        const pageWithImage = pages.find(p => p.thumbnail && p.thumbnail.source);
        
        if (pageWithImage) {
          return {
            url: pageWithImage.thumbnail.source,
            source: 'Wikimedia Commons',
            source_url: `https://en.wikipedia.org/?curid=${pageWithImage.pageid}`,
          };
        }
      }
    } catch (error) {
      console.error('Wikimedia API search failed:', error);
    }

    // Final Fallback: Return null if no images found
    return null;
  }
}
