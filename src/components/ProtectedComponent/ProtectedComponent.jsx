import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedComponent(props) {
   
   if(localStorage.getItem('userToken') !== null ){ //user logged in
      return props.children
   } else {
      return <Navigate to='/login' />
   }
}
