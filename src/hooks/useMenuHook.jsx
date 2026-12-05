import { createContext, useContext } from "react";

export const MenuContext = createContext();

export function useMenu() {
    const context = useContext(MenuContext);
    
    // This check ensures the hook is used within the provider tree
    if (context === undefined) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    
    return context;
}