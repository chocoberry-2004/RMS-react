import React, { createContext, useState, useCallback } from 'react'
const MyContext = createContext();

function AppProvider({ children }) {

    const[hideCart, setHideCart] = useState(true);
    const [showSideBar, setShowSideBar] = useState(false);

    // initialize tableId from localStorage if present
    const [tableId, _setTableId] = useState(() => {
        try {
            const stored = localStorage.getItem('tableId');
            if (stored === null || stored === 'null') return null;
            // stored as string or number
            return isNaN(Number(stored)) ? stored : Number(stored);
        } catch {
            return null;
        }
    });

    const [orderType, setOrderType] = useState('dine-in');

    // wrapper to persist tableId when set
    const setTableId = useCallback((val) => {
        try {
            if (val === null || val === undefined) {
                localStorage.removeItem('tableId');
                _setTableId(null);
                return;
            }
            localStorage.setItem('tableId', String(val));
        } catch {
            // ignore storage errors
        }
        _setTableId(val);
    }, []);

    return (

        <MyContext.Provider value={{ hideCart, setHideCart, showSideBar, setShowSideBar, tableId, setTableId, orderType, setOrderType }}>

            {children}
        </MyContext.Provider>
    )
}

export { MyContext, AppProvider };