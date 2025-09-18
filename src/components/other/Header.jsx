import React, { useState } from 'react'

const Header = ({data}) => {

  // const [userName, setUserName] = useState('');
  // if(!data){
  //   setUserName('Admin')
  // }
  // else {
  //   setUserName(data.firstName)
  // }

  const logOutUser= ()=>{
    localStorage.setItem('loggedInUser','' );  // we use it because we are checking in app.jsx if there is any loggedInuser in local storage or not. because of that we are able to maiintain login state 
    window.location.reload();

  }

  return (
    <div className='flex justify-between items-end p-10 bg-black text-white rounded-xl'>

        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>userName👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 text-base font-medium text-white px-5 py-2 rounded-sm'>Logout</button>
      
    </div>
  )
}

export default Header
