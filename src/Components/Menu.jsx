import React, { useContext } from 'react'
import { CartContext } from '../providers/CartProvider';
import CartSection from './CartSection';

import { useMenu } from '../hooks/useMenuHook';
import dummy_menu from '../assets/dummy_menu.jpg'
import MenuCategory from './MenuCategory';
import NotFoundPage from './NotFoundPage';
import { Outlet } from 'react-router';
import { MyContext } from '../providers/AppContextProvider';
import { toast } from 'react-toastify';
import NoMenu from './NoMenu';

function Menu() {
  const {hideCart, setHideCart}  = useContext(MyContext);
  const { isMenuLoading, isMenuError, menuListByCategory } = useMenu();

  const notifyAddToCart = (menu) => toast.success(`${menu?.name || 'Item'} added to cart`, {
    position: "top-right",
    autoClose: 1500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });

  const {
    cartItems,
    addToCart,
  } = useContext(CartContext);



  if (isMenuError) {
  
    // if(responseStatus === '')
    // {
    //   return(
    //     <div className="w-full h-screen flex justify-center items-center">
    //       <NoMenu message = {"No Service!"} />
    //     </div>
    //   );   
    // }   

    return <NotFoundPage hidebtn = {true}/>;
         
  }

  
  if (isMenuLoading) {
  return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fbf6f2] absolute inset-0 z-[500] px-4 sm:px-6 lg:px-8">
        <div className="text-center w-full max-w-md">
          <img
            src="https://templates.iqonic.design/aprycot/react/build/static/media/logo.4a8c36d5.svg"
            alt="Logo"
            className="h-12 sm:h-16 lg:h-20 w-auto mx-auto mb-6 animate-pulse"
          />

          <div className="flex items-center justify-center space-x-2 sm:space-x-3">
            <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 bg-[var(--color-six)] rounded-full animate-bounce"></div>
            <div
              className="w-2.5 sm:w-3 h-2.5 sm:h-3 bg-[var(--color-six)] rounded-full animate-bounce"
              style={{ animationDelay: '0.1s' }}
            ></div>
            <div
              className="w-2.5 sm:w-3 h-2.5 sm:h-3 bg-[var(--color-six)] rounded-full animate-bounce"
              style={{ animationDelay: '0.2s' }}
            ></div>
          </div>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600">
            Loading your delicious menu...
          </p>
        </div>
      </div>
    );
  }

 

  return (
    <div className='w-full bg-transparent lg:px-10 px-2 relative mt-20'>

      <Outlet />

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mt-5'>
        {/* Use cartItems.length from Context */}

        <div className={`${cartItems.length > 0 ? 'left side lg:col-span-2' : 'left side lg:col-span-3'} animate-form-fade mb-10`}>

          {/* Menu Section */}
          <div className="hidden lg:block menu bg-white rounded-lg shadow-md p-4 mb-3">
            <h3 className=" text-md lg:text-xl font-bold mb-3">Our Menu Category</h3>
            <MenuCategory />
          </div>

          <h3 className=" text-md lg:text-xl font-bold mb-4">Menu Items</h3>
          <div className={`grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 lg:gap-4 my-6`}>

            {!menuListByCategory?.length > 0 && (
              <div className="col-span-full">
                <NoMenu message = {"No Menu Available"} />
              </div>
            )}

            {/* Map over menuList from MenuContext  */}
            {menuListByCategory?.map((menu) => (
              <div
                className={`menu group relative cursor-pointer transition-all duration-300 ease-in-out`}
                key={menu.id}
                onClick={() => {
                  addToCart(menu)
                  notifyAddToCart(menu);
                }}
              >
                {/* {console.log(menu)} */}
                {/* ... (Image Container and Menu Box styling) ... */}

                <div className="flex justify-center items-center z-10 mb-[-45px] sm:mb-[-50px] lg:mb-[-65px]">
                  <div className="relative rounded-full shadow-xl group-hover:shadow-xl group-active:shadow-xl group-focus:shadow-xl">
                  <div className="relative rounded-full animate-rotate">
                    <img
                      src={menu.image?`${import.meta.env.VITE_IMAGE_SRC}/${menu.image}`:dummy_menu}
                      alt="menu img"
                      className="lg:w-30 lg:h-30 md:w-30 md:h-30 w-25 h-25 rounded-full border-3 border-white transition-all  ease-in-out group-hover:border-[var(--color-six)] group-active:border-[var(--color-six)] group-focus:border-[var(--color-six)] group-hover:rotate-90 group-active:rotate-90 group-focus:rotate-90 transition-transform duration-2000 ease-in-out"
                    />
                  </div>
                  </div>
                </div>

                <div className="bg-[var(--color-one)] p-3 rounded-2xl shadow-lg transition-all duration-300 ease-in-out pt-10 md:pt-15 lg:pt-20 group-hover:bg-[var(--color-six)] group-active:bg-[var(--color-six)] group-focus:bg-[var(--color-six)] group-hover:shadow-xl group-active:shadow-xl group-focus:shadow-xl">
                  {/* Content */}
                  <h2 className="text-[#07143b] text-md lg:text-lg font-medium lg:font-semibold mb-2 transition-colors duration-300 ease-in-out group-hover:text-white group-active:text-white group-focus:text-white">
                    {menu.name? menu.name : "Unknown Menu"}
                  </h2>

                  <div className="flex justify-between items-center">
                    <p className="text-sm lg:text-md text-[var(--color-six)] font-bold transition-colors duration-300 ease-in-out group-hover:text-white group-active:text-white group-focus:text-white">

                      {
                        menu.price ?
                        menu.currency?.code === "USD" ?
                        `${menu.currency?.symbol || '$'} ${Number(menu.price).toFixed(0)} ` 
                        : 
                        ` ${Number(menu.price).toFixed(0)} ${menu.currency?.symbol || 'Ks'} `
                        : 
                        "Unpriced"
                      }
                                            
                    </p>

                    {/* Call the global addToCart function from CartContext */}
                    <button
                      className='bg-[var(--color-six)] w-8 h-8 lg:w-10 lg:h-10 text-white rounded-full group-hover:bg-[var(--color-one)] group-active:bg-[var(--color-one)] group-focus:bg-[var(--color-one)] group-hover:text-[var(--color-six)] group-active:text-[var(--color-six)] group-focus:text-[var(--color-six)] transition-all duration-300 ease-in-out cursor-pointer text-sm lg:text-md lg:font-bold'
                      onClick={(e) => {
                        // prevent the outer card click from firing (double add)
                        e.stopPropagation();
                        addToCart(menu);
                        notifyAddToCart(menu);
                      }} // Only pass the item object
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Cart Section - Use cartItems from Context */}
        {cartItems.length > 0 && <CartSection />}

      </div>

      <div className={`relative lg:hidden ${cartItems?.length > 0 ? 'block' : 'hidden'}    `}>
        <div className="shadow-xl">

          <button className={`cursor-pointer fixed z-40 bottom-5 right-5 w-15 h-15 rounded-full bg-[var(--color-one)] p-2 border border-3 shadow-md shadow-gray-400 border-[var(--color-six)]`} onClick={(e) => {
            e.preventDefault();
            hideCart ? setHideCart(false) : setHideCart(true)

          }}>
            {/* { cartItems?.length > 0 && <span className='text-red-500 absolute top-[0] text-lg'>{totalDish > 0 && totalDish}</span>}  */}
            <i className="fa-solid fa-basket-shopping text-[var(--color-six)] text-3xl"></i>
          </button>
        </div>
      </div>

    </div>
  )

}

export default Menu