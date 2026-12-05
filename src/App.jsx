import { Route, Routes, useSearchParams } from 'react-router'
import Menu from './Components/Menu'
import Header from './Components/Header'
import NotFoundPage from './Components/NotFoundPage'
import Order from './Components/Order'
import { CancelOrderModalbox } from './Components/Modalbox'
import { SuccessOrderModalbox } from './Components/Modalbox'
import { FailOrderModalbox } from './Components/Modalbox'
import { ToastContainer } from 'react-toastify'

import { MyContext } from './providers/AppContextProvider'
import { useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

import Sidebar from './Components/Sidebar'

function App() {

  const { setHideCart, setTableId, setOrderType } = useContext(MyContext);
  let [hideBacktoTop, setHideBacktoTop] = useState(true);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const table = searchParams.get('table');
    if (table) {
      setTableId(Number.isNaN(Number(table)) ? table : Number(table));
      setOrderType('dine-in');
      toast.success(`Ordering for table ${table}`);
    }
  }, [searchParams, setTableId, setOrderType]);

  useEffect(() => {
    const handleResize = () => {
      let windowWidth = window.innerWidth;
      if (windowWidth < 1024) {
        setHideCart(true);
      } else {
        setHideCart(false);
      }
    };

    const handleScroll = () => {
      let scrollHeight = window.scrollY;
      if (scrollHeight > 100) {
        setHideBacktoTop(false);
      } else {
        setHideBacktoTop(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [setHideCart]);

  return (
    <div className='min-h-screen bg-[#fbf6f2] w-full overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] relative body-background'>

      <div className={`fixed left-0 top-0 h-screen z-50 `}>
        <Sidebar />
      </div>


      <div className="fixed left-0 top-0 w-full z-50">
        <Header />
      </div>

      {/* Page Content */}
      <div className="w-full lg:px-5 [&::-webkit-scrollbar]:hidden">

        <ToastContainer />
        <Routes>
          <Route path='/' element={<Menu />}>
            <Route path='successorder' element={<SuccessOrderModalbox />} />
            <Route path='failorder' element={<FailOrderModalbox />} />
            <Route path='order' element={<Order />} >
              <Route path='modalbox' element={<CancelOrderModalbox />} />
            </Route>
            {/* <Route path='order/ordernoti' element={<OrderNoti />} /> */}
          </Route>
          <Route path='/*' element={<NotFoundPage />} />
        </Routes>
      </div>


      <div className={`${hideBacktoTop ? `hidden` : `block`} animate-text-slide-up`}>
        <button className='fixed left-5 bottom-5 lg:left-7 lg:bottom-7 w-10 h-10 rounded-full bg-[var(--color-six)] text-white cursor-pointer border border-1' onClick={() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
        }}>
          <i className="fa-solid fa-angle-up"></i>
        </button>
      </div>



    </div>



  )
}

export default App