import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import Select from 'react-select'
import { fetchCategory } from '../api/menuCategory'
import { useMenu } from '../hooks/useMenuHook'

function MenuCategory() {

  const { menuList, setMenuListByCategory } = useMenu();
  const [menuCategory, setMenuCategory] = useState([]);
  const [selectedMenuu, setSelectedMenu] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['menucategory'],
    queryFn: fetchCategory
  })

  const handleSelectMenu = (selected) => {
    setMenuListByCategory([]);
    setSelectedMenu(selected);
    
    if (selected.value === 'all') {
      // Show all menus when "All Categories" is selected
      setMenuListByCategory(menuList || []);
    } else {
      // Filter menus by selected category
      const filteredMenus = menuList?.filter((menu) => menu.category_id === selected.value) || [];
      setMenuListByCategory(filteredMenus);
    }
  }

  useEffect(() => {
    let getCategory = data?.data.map(category => ({
      value: category.id,
      label: category.name
    })) || [];

    // Add "All Categories" as the first option
    let categoriesWithAll = [
      {
        value: 'all',
        label: 'All Categories'
      },
      ...getCategory
    ];

    setMenuCategory(categoriesWithAll);

    // Set default selection to "All Categories"
    if (categoriesWithAll.length > 0 && !selectedMenuu?.value) {
      setSelectedMenu(categoriesWithAll[0]);
    }

  }, [data, selectedMenuu?.value])


  if(isLoading) {
    return(
      <div className="bg-gray-200 p-5 rounded-lg animate-pulse">
      </div>
    );
  }

  if(error) {
    return (
      <p className="text-red-500 text-sm">Failed to load categories.</p>
    );
  }

  return (
    <div>
      <Select
        value={selectedMenuu}
        options={menuCategory}
        isSearchable={true}
        onChange={handleSelectMenu}
        placeholder={
          <div className="flex items-center text-gray-500">
            <i className="fa-solid fa-magnifying-glass mr-2"></i>
            Search here...
          </div>
        }
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? 'var(--color-six)' : '#d1d5db',
            borderWidth: '2px',
            borderRadius: '8px',
            boxShadow: state.isFocused ? '0 0 0 3px rgba(var(--color-six-rgb), 0.1)' : 'none',
            backgroundColor: 'white',
            cursor: 'pointer',
            '&:hover': {
              borderColor: 'var(--color-six)'
            }
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected 
              ? 'var(--color-six)' 
              : state.isFocused 
              ? 'var(--color-four)' 
              : 'white',
            color: state.isSelected ? 'white' : '#374151',
            padding: '12px 16px',
            '&:active': {
              backgroundColor: 'var(--color-six)',
              color: 'white'
            },
            // Optional: Add different style for "All Categories" option
            ...(state.data.value === 'all' && {
              borderBottom: '1px solid #e5e7eb',
              marginBottom: '4px',
              fontWeight: '600'
            })
          }),
          menu: (base) => ({
            ...base,
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            zIndex: 50,
            border: '1px solid var(--color-four)'
          }),
          menuList: (base) => ({
            ...base,
            borderRadius: '8px',
            padding: '8px'
          }),
          singleValue: (base) => ({
            ...base,
            color: '#374151',
            fontSize: '16px'
          }),
          placeholder: (base) => ({
            ...base,
            color: "var(--color-six)"
          }),
          dropdownIndicator: (base) => ({
            ...base,
            color: '#6b7280',
            '&:hover': {
              color: '#374151'
            }
          }),
          clearIndicator: (base) => ({
            ...base,
            color: '#6b7280',
            '&:hover': {
              color: '#374151'
            }
          }),
          indicatorSeparator: (base) => ({
            ...base,
            backgroundColor: '#fadfcb'
          })
        }}
        className="react-select-container cursor-pointer"
        classNamePrefix="react-select"
      />
    </div>
  )
}

export default MenuCategory