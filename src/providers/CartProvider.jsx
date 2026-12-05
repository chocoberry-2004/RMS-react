import React, { createContext, useEffect, useState } from 'react';
import { useContext } from 'react';
import { MyContext } from '../providers/AppContextProvider';

const CartContext = createContext();

function CartProvider({ children }) {

    const { setHideCart } = useContext(MyContext);

    const [cartItems, setCartItems] = useState(() => {
        try {
            const storedCart = localStorage.getItem("cartList");
            return storedCart ? JSON.parse(storedCart) : [];
        } catch (error) {
            console.error("Error reading cart from localStorage:", error);
            return [];
        }
    });

    const updateCart = (newCart) => {
        setCartItems(newCart);
        localStorage.setItem("cartList", JSON.stringify(newCart));
    };

    const addToCart = (item) => {
        const id = item.id;
        
        const   existingItem = cartItems?.find(i => i.id === id);

       
        let updatedCart;
        if (existingItem) {
            updatedCart = cartItems?.map(i =>

                i.id === id ? { ...i, quantity: i.quantity + 1 } : i
            );
        } else {

            updatedCart = [...cartItems, { ...item, quantity: 1 }];
        }

        updateCart(updatedCart);
    };

    const decreaseItemQuantity = (id) => {
        const updatedCart = cartItems?.map(item => {

            if (item.id === id && item.quantity > 1) {

                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        })

            .filter(item => item.quantity > 0);

        updateCart(updatedCart);
    };

    const increaseItemQuantity = (id) => {
        const updatedCart = cartItems?.map(item =>

            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
        updateCart(updatedCart);
    };

    const removeFromCart = (id) => {
        const updatedCart = cartItems?.filter(item => item.id !== id);
        updateCart(updatedCart);

    }; 

    useEffect(() => {
        cartItems.length === 0 && setHideCart(true);
    }, [cartItems, setHideCart])

   
    const contextValue = {
        cartItems,
        setCartItems,
        totalItems: cartItems.length,
        addToCart,
        decreaseItemQuantity,
        increaseItemQuantity,
        removeFromCart,
       
    };

  

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
}

export { CartContext, CartProvider };