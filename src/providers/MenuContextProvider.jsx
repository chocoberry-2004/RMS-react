import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMenu } from '../api/menu'; // Your API fetching function
import { MenuContext } from '../hooks/useMenuHook';

export function MenuProvider({ children }) {

    const { data, isLoading: isMenuLoading, isError: isMenuError, error: menuError } = useQuery({
        queryKey: ['menu'],
        queryFn: fetchMenu,
    });

    const menuList = useMemo(() => data?.data?.data || [], [data]);
    const [filteredMenuList, setFilteredMenuList] = useState(null);

    const menuListByCategory = filteredMenuList ?? menuList;

    return (
        <MenuContext.Provider value={{ menuList, isMenuLoading, isMenuError, menuError, menuListByCategory, setMenuListByCategory: setFilteredMenuList }}>
            {children}
        </MenuContext.Provider>
    );
}