import { useNavigate } from 'react-router'
import { useContext } from 'react'
import { CartContext } from '../providers/CartProvider'

export function CancelOrderModalbox() {

    const {
        setCartItems,
    } = useContext(CartContext);

    const navigate = useNavigate()
    return (
      
            <div className=''>
            
                <div className='flex h-screen w-full flex justify-center items-center lg:px-4 lg:py-6 p-2 fixed top-0 left-0 bg-black opacity-95 z-150'>

                    <div className="bg-[var(--color-four)] w-[400px] text-[#07143b] rounded-lg transform scale-95 opacity-0 animate-form-fade">

                        <div className="mt-5 lg:mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                               <div className="bg-[var(--color-four)] px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                         <div className="sm:flex sm:items-start">
                             <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 sm:mx-0 sm:size-10">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6 text-red-500">
                                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            </div>
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                            <h3 id="dialog-title" className="text-base font-semibold text-[#07143b]">Cancel Order?</h3>
                            <div className="mt-2">
                                <p className="text-sm text-gray-400">Are you sure you want to cancel your order? </p>
                            </div>
                            </div>
                        </div>
                        </div>
                        <div className="bg-[var(--color-four)] px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button 
                            type="button" 
                            command="close" 
                            commandfor="dialog" 
                            className="inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-[#07143b] hover:bg-red-400 focus:bg-red-400 active:bg-red-400 sm:ml-3 sm:w-auto cursor-pointer" 
                            onClick={() => {
                                navigate('/',{replace: true})
                                localStorage.removeItem("cartList");
                                setCartItems([]);
                            }}>
                            Ok
                        </button>

                        <button 
                            type="button" 
                            command="close" 
                            commandfor="dialog" 
                            className="mt-3 inline-flex w-full justify-center rounded-md bg-gray-400 px-3 py-2 text-sm font-semibold text-[#07143b] inset-ring inset-ring-white/5 hover:bg-white/20 active:bg-white/20 focus:bg-white/20 sm:mt-0 sm:w-auto cursor-pointer" 
                            onClick={() => navigate('/order',{replace: true})}>
                            Cancel
                        </button>
                        </div>
                        </div>
                    </div>

                </div>

            </div>
    
    

  )
}



export function SuccessOrderModalbox() {

    const navigate = useNavigate()
    return (
      
            <div className=''>
            
                <div className='flex h-screen w-full flex justify-center items-center lg:px-4 lg:py-6 p-2 fixed top-0 left-0 bg-transparent z-150'>

                    <div className="bg-[var(--color-four)] w-[400px] text-[#07143b] rounded-lg p-3 transform scale-95 opacity-0 animate-modal-slide-up">

                        <div className="relative">

                          <button className=' w-8 h-8 absolute top-0 right-0 font-bold text-[var(--color-six)] text-lg cursor-pointer bg-gray-200 rounded-full cursor-pointer hover:rotate-90 active:rotate-90 focus:rotate-90 transition-transform duration-300 ease-in-out' aria-label="Close order form" onClick={() => {
                            
                              navigate('/', {replace: true})

                          }} ><i className="fa-solid fa-xmark"></i></button>

                        </div>

                        <div className="mt-5 lg:mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                               <div className="bg-[var(--color-four)] px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                            <div className="sm:flex sm:items-start">
                                <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-400 sm:mx-0 sm:size-10">
                                <svg 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="1.5" 
                                data-slot="icon" 
                                aria-hidden="true" 
                                className="size-6 text-green-500"
                                >
                                <path 
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                />
                                </svg>
                                </div>
                                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                <h3 id="dialog-title" className="text-base font-semibold text-green-500">Order Successsfully</h3>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-400"> Thank you dear customer. </p>
                                </div>
                                </div>
                            </div>
                        </div>
                        
                        </div>
                    </div>

                </div>

            </div>
    
    

  )
}


export function FailOrderModalbox() {

    const navigate = useNavigate()
    return (
      
            <div className=''>
            
                <div className='flex h-screen w-full flex justify-center items-center lg:px-4 lg:py-6 p-2 fixed top-0 left-0 bg-transparent z-150'>

                    <div className="bg-[var(--color-four)] w-[400px] text-[#07143b] rounded-lg p-3 transform scale-95 opacity-0 animate-modal-slide-up">

                        <div className="relative">


                          <button className=' w-8 h-8 absolute top-0 right-0 font-bold text-[var(--color-six)] text-lg cursor-pointer bg-gray-200 rounded-full cursor-pointer hover:rotate-90 active:rotate-90 focus:rotate-90 transition-transform duration-300 ease-in-out' aria-label="Close order form" onClick={() => {
                            
                              navigate('/', {replace: true})

                          }} ><i className="fa-solid fa-xmark"></i></button>
                        </div>

                        <div className="mt-5 lg:mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                               <div className="bg-[var(--color-four)] px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                         <div className="sm:flex sm:items-start">
                             <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 sm:mx-0 sm:size-10">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6 text-red-500">
                                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            </div>
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                            <h3 id="dialog-title" className="text-base font-semibold text-[#07143b]">Fail Order</h3>
                            <div className="mt-2">
                                <p className="text-sm text-gray-400">try again </p>
                            </div>
                            </div>
                        </div>
                        </div>
                      
                        </div>
                    </div>

                </div>

            </div>
    
    

  )
}

