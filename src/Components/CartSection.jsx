import { useContext } from 'react';
import { CartContext } from '../providers/CartProvider';
import dummy_menu from '../assets/dummy_menu.jpg'
import { NavLink } from 'react-router';
import { Outlet } from 'react-router';
import { MyContext } from '../providers/AppContextProvider';
import { toast } from 'react-toastify';

function CartSection() {
    const { hideCart, setHideCart } = useContext(MyContext);
    const {
        cartItems,
        increaseItemQuantity,
        decreaseItemQuantity,
        removeFromCart
    } = useContext(CartContext);

    const handleOverlayClick = () => {
        setHideCart(true);
    }
    const removeFromCartNotification = () => toast.warning("Menu Removed from cart!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
    });

    return (
        <>
            {/* Black Background Overlay */}
            {!hideCart && (
                <div
                    className="fixed inset-0 bg-transparent z-40 transition-opacity duration-300 lg:hidden"
                    onClick={handleOverlayClick}
                />
            )}

            <div className="">
                <div className="">
                    <div className={`left-side lg:col-span-1 ${hideCart
                        ? 'translate-x-full lg:translate-x-0'
                        : 'translate-x-0'
                        } transition-transform duration-300 ease-in-out fixed lg:static top-0 right-0 w-80 lg:w-full h-screen lg:h-auto bg-white rounded-lg shadow-md z-50 overflow-hidden
                    `}>

                        <div className="my-cart p-2 lg:p-6 w-full h-full flex flex-col">

                            {/* Close button for mobile with  rotation */}
                            {!hideCart && (
                                <button
                                    className="lg:hidden absolute top-4 right-4 z-10 bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer active:rotate-90 focus:rotate-90 hover:rotate-90 transition-transform duration-300 ease-in-out"
                                    onClick={() => setHideCart(true)}
                                >
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                            )}


                            <h3 className="text-lg lg:text-xl font-bold mb-4 border-b-1 border-gray-300 pb-5 pt-2 lg:pt-0 text-center lg:text-left sticky top-0 bg-white">
                                My Cart
                            </h3>

                            {/* Scrollable content with hidden scrollbar */}
                            <div className="card-items flex-1 overflow-y-auto scrollbar-hide">
                                <div className="">
                                    {cartItems.map((item) => (
                                        <div className="bg-[var(--color-four)] my-[30px] md:my-[35px] lg:my-[40px] relative flex justify-between items-center rounded-full p-1 shadow-md shadow-[--color-four]" key={item.id}>
                                            <img
                                                src={item.image ? `${import.meta.env.VITE_IMAGE_SRC}/${item.image}` : dummy_menu}
                                                alt="menu   img"
                                                className='rounded-full absolute left-0 lg:w-24 lg:h-24 md:w-22 md:h-22 w-20 h-20 border border-3 border-gray-100 animate-rotate' />

                                            <div className="pl-22 md:pl-30 lg:pl-35">
                                                <p className='lg:text-md text-sm text-[#07143b]'>{item?.name ? item.name : "Unknown Menu"}</p>
                                                <div className="border border-1 border-red-400 rounded-lg w-18 text-gray-400">
                                                    <div className="">
                                                        <button
                                                            className='cursor-pointer w-6 text-md'
                                                            onClick={() => decreaseItemQuantity(item.id)}
                                                        >
                                                            <i className="fa-solid fa-minus"></i>
                                                        </button>
                                                        <span className='w-5 text-center inline-block text-md lg:text-xl'>{item?.quantity ? item.quantity : '1'}</span>
                                                        <button
                                                            className='cursor-pointer w-6 text-md'
                                                            onClick={() => increaseItemQuantity(item.id)}
                                                        >
                                                            <i className="fa-solid fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="w-20">
                                                <button
                                                    className='cursor-pointer'
                                                    onClick={() => {
                                                        removeFromCart(item.id)
                                                        removeFromCartNotification();
                                                    }
                                                    }
                                                >
                                                    <i className="fa-solid fa-trash text-red-400 text-lg lg:text-xl"></i>
                                                </button>
                                                <p className='text-sm text-[#07143b] font-light'> 
                                                    {/* {item.price ? `${ (item.quantity * item.price).toFixed(0)} ${item.currency?.symbol || 'Ks'}` : "Unpriced"} */}

                                                    {
                                                        item.price ?
                                                        item.currency?.code === "USD" ?
                                                            `${item.currency?.symbol || '$'} ${(item.quantity * item.price).toFixed(0)} ` 
                                                        : 
                                                            ` ${(item.quantity * item.price).toFixed(0)} ${item.currency?.symbol || 'Ks'} `
                                                        : 
                                                        "Unpriced"
                                                    }
                                                                                    
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Now button - sticky at bottom */}
                            <div className="flex justify-center mb-5 pt-4 border-t border-gray-200 sticky bottom-0 bg-white">
                                <NavLink to={'/order'}>
                                    <button className='bg-[var(--color-six)] text-white py-2 px-6 rounded-full cursor-pointer'>
                                        Order Now
                                    </button>
                                </NavLink>
                            </div>
                        </div>

                    </div>
                </div>
                <Outlet />
            </div >
        </>
    );
}

export default CartSection;
