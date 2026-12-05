import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { fetchCategory } from '../api/menuCategory'
import { useMenu } from '../hooks/useMenuHook'
import { useState } from 'react';
import { useContext } from 'react';
import { MyContext } from '../providers/AppContextProvider';
import menuIcon from '../assets/kitchenware.png'

function Sidebar() {
  const { showSideBar, setShowSideBar } = useContext(MyContext);

    const { menuList, setMenuListByCategory } = useMenu();
    const [menuCategory, setMenuCategory] = useState();
    const [selectedMenu, setSelectedMenu] = useState('all');
  
    const { data } = useQuery({
      queryKey: ['menucategory'],
      queryFn: fetchCategory
    })

    useEffect(() => {    

      let categoryWithoutAll = [];

      categoryWithoutAll = data?.data;

      if(categoryWithoutAll?.length > 0)
      {
        let categoriesWithAll = [
          {
            id: 'all',
            name: 'All Categories'
          },
          ...categoryWithoutAll
        ];

        setMenuCategory(categoriesWithAll)

      }
      
    },[data])


    const handleSelectMenu = (selectedId) => {
        setShowSideBar(false);
        setSelectedMenu(selectedId);
        setMenuListByCategory([]);

        let filteredMenus = [];

        // Filter menu items by category
        if(selectedId === "all")
        {
          filteredMenus = menuList;
        }
        else
        {
          filteredMenus = menuList?.filter((menu) => menu.category_id === selectedId) || [];
        }
        setMenuListByCategory(filteredMenus);
    }

    const handleOverlayClick = () => {
        setShowSideBar(false);
    }
  
  return (
    <>
      {/* Black Background Overlay */}
      {showSideBar && (
        <div 
          className="fixed inset-0 bg-transparent bg-opacity-50 z-60 transition-opacity duration-300"
          onClick={handleOverlayClick}
        />
      )}

      <aside
        className={`h-screen bg-[var(--color-one)] shadow-md text-white flex flex-col transition-all duration-300 ease-in-out fixed top-0 left-0 z-60 ${
          showSideBar 
            ? 'w-50 md:w-60 opacity-100 translate-x-0' 
            : 'w-0 opacity-0 -translate-x-full'
        }`}
      >
        
        <div className={`${showSideBar && `border-b border-gray-300`} flex justify-between items-center p-2 my-1 transition-all duration-300 ${
          !showSideBar && 'opacity-0'
        }`}>

          <div className="mr-4">
              <img
                  src="https://templates.iqonic.design/aprycot/react/build/static/media/logo.4a8c36d5.svg"
                  alt="Aprycot Logo"
                  className='w-25 md:w-35 transition-all duration-300'
              />
          </div>

          {
          showSideBar && 

          <div className="">
              <button 
              className=" w-8 h-8 rounded-full cursor-pointer bg-[var(--color-six)] text-white transition-all duration-300"
              onClick={() => {
                  setShowSideBar(false);
              }}
              >
                  <i className="fa-solid fa-angle-left cursor-pointer"></i>
              </button>
          </div>
          }
        
        </div>

        {/* Navigation Menu */}
        <nav className='flex-1 px-3 py-6 transition-all duration-300'>

          {/* Table selector - allows ordering by table id */}
          {/* {showSideBar && (
            <div className="mb-4">
              <label htmlFor="table-id" className="block text-sm font-medium text-white mb-1">Table ID</label>
              <div className="flex items-center space-x-2">
                <input
                  id="table-id"
                  type="number"
                  min="1"
                  placeholder="e.g. 12"
                  className="w-full px-2 py-1 rounded text-black"
                  value={tableId ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const num = val === '' ? null : Number(val);
                    setTableId(num);
                    if (num !== null) setOrderType('dine-in');
                  }}
                />
              </div>
            </div>
          )} */}
          
          <ul className='space-y-2 transition-all duration-300'>
            
            {menuCategory?.map((item) => (
              <li 
                key={item.id} 
                className={`${selectedMenu === item.id ? `bg-[var(--color-six)] text-white` : `bg-[#fbf9f0] text-[var(--color-six)]`} transition-all duration-300 group flex items-center justify-between p-2 rounded-lg ${
                  !showSideBar && 'opacity-0'
                } cursor-pointer hover:bg-[var(--color-four)] hover:text-[var(--color-six)]`}
                title={item.name}
                onClick={() => handleSelectMenu(item.id)}
              >
                  <div className={`flex items-center space-x-3 transition-all duration-300 ${
                    !showSideBar && 'opacity-0'
                  }`}>
                  
                  <img src={menuIcon} alt="" width={'25px'}/>

                    {showSideBar && (
                      <span className='font-medium transition-all duration-300 group-hover:text-[var(--color-six)]'>
                        {item.name}
                      </span>
                    )}
                  </div>
                  {showSideBar && (
                    <i className="fa-solid fa-angle-right text-sm text-[var(--color-six)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></i>
                  )}
              </li>
            ))}
          </ul>
        </nav>

      </aside>
    </>
  );
}

export default Sidebar;