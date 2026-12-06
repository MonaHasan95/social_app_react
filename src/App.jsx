import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import NotFound from './components/NotFound/NotFound';
import Profile from './components/Profile/Profile';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import { UserDataContainer } from './Context/UserDataContainer';
import ProtectedComponent from './components/ProtectedComponent/ProtectedComponent';


function App() {
  let routerMap = createBrowserRouter([
    {path:'', element:<Layout/>, children:[
      {index:true, element:<ProtectedComponent><Home/></ProtectedComponent> },
      {path:'profile', element:<ProtectedComponent><Profile/> </ProtectedComponent>},
      {path:'login', element:<Login/>},
      {path:'register', element:<Register/>},
      {path:'*', element:<NotFound/>},
    ]},
  ]);
  return (
    <>
      <UserDataContainer>
        <RouterProvider router={routerMap}></RouterProvider>
      </UserDataContainer>
    </>
  )
}

export default App
