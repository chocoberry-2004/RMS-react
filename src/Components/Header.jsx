import { NavLink } from 'react-router';
import { useContext } from 'react';
import { MyContext } from '../providers/AppContextProvider';

function Header() {

  const { showSideBar, setShowSideBar, tableId } = useContext(MyContext);

  return (

    <header className='w-full bg-[var(--color-one)] p-2 lg:p-0'>

      <div className="flex items-center justify-between h-10 lg:h-16 md:h-12 px-4 md:px-6">

        <div className="">
          <button className='cursor-pointer bg-[var(--color-six)] w-10 h-10 text-white rounded-full lg:hidden shadow-md ' onClick={() => {
            showSideBar ? setShowSideBar(false) : setShowSideBar(true);
          }}>
            <i className="fa-solid fa-bars cursor-pointer"
              onClick={() => {
                showSideBar ? setShowSideBar(false) : setShowSideBar(true);
              }}
            ></i>
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <NavLink to={'/'}>
            <img src="https://templates.iqonic.design/aprycot/react/build/static/media/logo.4a8c36d5.svg" alt="" className='w-25 md:w-35 my-1' />
          </NavLink>
          {tableId && (
            <div className="ml-2 hidden lg:flex items-center">
              <span className="text-sm bg-[var(--color-six)] text-white px-2 py-1 rounded">Table {tableId}</span>
            </div>
          )}
        </div>

      </div>

    </header>
  )
}

export default Header