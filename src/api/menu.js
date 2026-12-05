import { mockMenuItems } from './mockData';

export const fetchMenu = async () => {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return { data: { data: mockMenuItems } };
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}/menu-items`)

    // const response = await fetch('https://restaurant.zcoder.space/api/menu-items');

    if(!response.ok)
    {
      throw new Error(response.status);
    }

    return await response.json();
    
  }


 


