import { Outlet, useNavigate } from 'react-router'
import { useState, useContext } from 'react'
import { CartContext } from '../providers/CartProvider'
import { MyContext } from '../providers/AppContextProvider'

import { menuOrder } from '../api/order'
import { toast } from 'react-toastify';

function Order() {

    const { tableId, orderType } = useContext(MyContext);
    const effectiveTableId = tableId ?? 1; // default to 1 when not provided

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState('');

    const {
        cartItems,
        setCartItems,
    } = useContext(CartContext);

    const navigate = useNavigate()


    const OrderConfirm = async () => {

        setLoading(true);
        setError(null)

        const orderMenuList = cartItems.map(item => ({
            menu_item_id: item.id,
            qty: item.quantity,
            unit_price: item.price
        }))

        try {
            // show a pending toast
            const pendingId = toast.info('Placing order...', { autoClose: false });

            // pass effective table id and orderType to the API
            const response = await menuOrder(orderMenuList, phoneNumber, effectiveTableId, orderType);

            toast.dismiss(pendingId);

            if (!response || !response.success) {
                setLoading(false);
                const message = response?.message || response?.statusText || 'Order failed';
                setError(message);
                toast.error(`Order failed: ${message}`);
                navigate('/failorder', { replace: true })
                return;
            }

            setLoading(false);
            setPhoneNumber('');
            localStorage.removeItem('cartList')
            setCartItems([]);
            // setMenuListByCategory([])
            toast.success('Order placed successfully')
            navigate('/successorder', { replace: true })

            return response

        } catch (error) {
            setLoading(false)
            setError(error.message)
            toast.dismiss();
            toast.error(`Order error: ${error.message}`)
        }

    }

    
    return (

    <div className="">
    
        <div
            className='flex h-screen w-full flex justify-center items-center lg:px-6 lg:py-12 p-2 fixed top-0 left-0 bg-black/20 z-250 animate-fade-in'
            onClick={() => navigate(-1)}
        >

                                <div className="bg-[var(--color-four)] p-5 w-[400px] text-[#07143b] rounded-lg " onClick={(e) => e.stopPropagation()}>

            <div className="relative">
                <button 
                    className='w-10 h-10 absolute top-0 right-0 text-lg cursor-pointer hover:bg-gray-200 active:bg-gray-200 focus:bg-gray-200 rounded-full hover:rotate-90 active:rotate-90 focus:rotate-90 transition-transform duration-300 ease-in-out' 
                    aria-label="Close order form" 
                    disabled={loading} 
                    onClick={() => {
                        navigate('modalbox', {replace: true})
                    }}
                >
                <i className="fa-solid fa-xmark"></i>
                </button>
                
                
                <Outlet/>
                
            </div>
            
            <div className="sm:mx-auto sm:w-full sm:max-w-sm ">
                <img 
                    src="https://templates.iqonic.design/aprycot/react/build/static/media/logo.4a8c36d5.svg" 
                    alt="" 
                    className='mx-auto h-6 lg:h-10 w-auto transform opacity-0 animate-logo-fade' 
                    style={{animationDelay: '0.2s'}}
                />
                <h2 className="mt-5 lg:mt-10 text-center text-md lg:text-2xl/9 font-bold tracking-tight transform opacity-0 animate-text-slide-down" style={{animationDelay: '0.3s'}}>
                    Confirm Order
                </h2>
                <p className="text-center text-sm text-gray-600 mt-2">Table: <span className="font-semibold">{effectiveTableId}</span></p>
            </div>

                    <div className="mt-5 lg:mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                        <form action="#" method="POST" className="space-y-6" onSubmit={(e) => {
                            e.preventDefault();
                            OrderConfirm()
                        }}>

                            <div className="transform opacity-0 animate-form-fade" style={{ animationDelay: '0.4s' }}>
                                <label htmlFor="phone-no" className="block text-sm/6 font-medium ">Phone Number</label>
                                <div className="mt-2 relative">
                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10 text-gray-400">
                                        <i className="fa-solid fa-phone-flip"></i>
                                    </div>

                                    <input
                                        id="phone-no"
                                        type="tel"
                                        name="phone-no"
                                        required
                                        autoComplete="tel"
                                        inputMode="numeric"
                                        pattern="[0-9]{10,15}"
                                        maxLength="15"
                                        minLength="10"
                                        disabled={loading}
                                        title="Please enter only numbers (10-15 digits)"
                                        className="block w-full rounded-md bg-white border border-gray-300 px-3 py-1.5 text-base outline-1 outline-gray-400 -outline-offset-1 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-[var(--color-six)] sm:text-sm/6 transition-all duration-200 focus:scale-[1.02]"
                                        placeholder="Enter your phone number"
                                        value={phoneNumber}
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/\D/g, '');
                                        }}
                                        onKeyPress={(e) => {
                                            if (!/[0-9]/.test(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        onPaste={(e) => {
                                            e.preventDefault();
                                            const pastedText = e.clipboardData.getData('text');
                                            const numbersOnly = pastedText.replace(/\D/g, '');
                                            e.target.value = numbersOnly;
                                            setPhoneNumber(`${numbersOnly}`);
                                        }}
                                        onChange={(e) => {
                                            setPhoneNumber(e.target.value)
                                        }}
                                    />
                                </div>
                            </div>

                    <div className="transform opacity-0 animate-form-fade" style={{animationDelay: '0.5s'}}>
                        <button 
                            type="submit" 
                            className="flex w-full justify-center items-center rounded-md bg-[var(--color-six)] px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-gray-400 active:bg-gray-400 focus:bg-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center space-x-2">
                                <svg 
                                    className="animate-spin h-4 w-4 text-white" 
                                    fill="none" 
                                    viewBox="0 0 24 24"
                                >
                                    <circle 
                                    className="opacity-25" 
                                    cx="12" 
                                    cy="12" 
                                    r="10" 
                                    stroke="currentColor" 
                                    strokeWidth="4"
                                    ></circle>
                                    <path 
                                    className="opacity-75" 
                                    fill="currentColor" 
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                </svg>
                                <span>Ordering....</span>
                                </div>
                            ) : (
                                "Order Confirm"
                            )}
                        </button>
                    </div>
                    </form>

                        {error && (
                            <div className="transform opacity-0 animate-form-fade" style={{ animationDelay: '0.6s' }}>
                                <p className="text-red-500 text-sm mt-2">{error}</p>
                            </div>
                        )}

                        <p className='my-8 text-center text-md text-gray-400 transform opacity-0 animate-form-fade' style={{ animationDelay: '0.7s' }}>
                            Thanks for your order
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Order
