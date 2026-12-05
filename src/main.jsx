import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AppProvider } from './providers/AppContextProvider.jsx'
import { MenuProvider } from './providers/MenuContextProvider.jsx'
import { CartProvider } from './providers/CartProvider.jsx';
import { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'
const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <QueryClientProvider client = {queryClient}>
      <BrowserRouter>
        <AppProvider>
          <CartProvider>
            <MenuProvider>
            <App />
            </MenuProvider>
          </CartProvider>
        </AppProvider>
      </BrowserRouter>
    </QueryClientProvider>

  </StrictMode>,
)
