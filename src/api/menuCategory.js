  
import { mockCategories } from './mockData';

export const fetchCategory = async () => {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return { data: mockCategories };
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`)

    if(!response.ok)
    {
      throw new Error (response.status)
    }

    return await response.json();
  }
