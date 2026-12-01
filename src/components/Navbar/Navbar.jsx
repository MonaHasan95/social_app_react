import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { userData } from './../../Context/UserDataContainer';

export default function Navbar() {
  let {tokens, setTokens} = useContext(userData);
  function clearTokens () {
    setTokens(null);
    localStorage.removeItem('userToken');
      
  }


  return (<>
      <nav className="bg-neutral-primary dark w-full z-20 top-0 inset-s-0 border-b border-default">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Home page link and Service Logo */}
        <NavLink to="" className="text-xl text-heading font-semibold space-x-3 rtl:space-x-reverse">Social App</NavLink>
        
        {/* User Logged IN/OUT MENU */}
        {tokens !== null ?
        <>
          <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
              <button type="button" className="flex text-sm bg-neutral-primary rounded-full md:me-0 focus:ring-4 focus:ring-neutral-tertiary" id="user-menu-button" aria-expanded="false" data-dropdown-toggle="user-dropdown" data-dropdown-placement="bottom">
                <span className="sr-only">Open user menu</span>
                <img className="w-8 h-8 rounded-full" src="/docs/images/people/profile-picture-5.jpg" alt="user photo"/>
              </button>
              <div className="z-50 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44" id="user-dropdown">
                <div className="px-4 py-3 text-sm border-b border-default">
                  <span className="block text-heading font-medium">Joseph McFall</span>
                  <span className="block text-body truncate">name@flowbite.com</span>
                </div>
                <ul className="p-2 text-sm text-body font-medium" aria-labelledby="user-menu-button">
                  <li>
                    <NavLink to="" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</NavLink>
                  </li>
                  <li>
                    <NavLink to="" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Settings</NavLink>
                  </li>
                  <li>
                    <NavLink to="" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Earnings</NavLink>
                  </li>
                  <li>
                    <NavLink onClick={()=> clearTokens()} to="login" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</NavLink>
                  </li>
                </ul>
              </div>

          </div>
        </>  
        :
        <>
          <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-user">
            <ul className="flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
              <li>
                <NavLink to="login" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Login</NavLink>
              </li>
              <li>
                <NavLink to="register" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Register</NavLink>
              </li>
            </ul>
          </div>
        </>  
        }
        </div>
      </nav>
    </>
  )
}
