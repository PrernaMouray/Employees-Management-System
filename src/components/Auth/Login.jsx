import React from 'react'
import { useState } from 'react';


const Login = ({handleLogin}) => {

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');



  const submitHandler = (e) =>{
    e.preventDefault();
   // console.log("email:", email);
   // console.log("password:", password);

    handleLogin(email, password);

    setemail('');
    setpassword('')

  }

  return (
    <div className='flex h-screen w-screen justify-center items-center bg-black text-white'>
     <div className='border-2 rounded-xl border-emerald-600 p-20'>
      <form onSubmit={(e) =>{submitHandler(e)}}
       className='flex flex-col items-center justify-center '>
        <input
         value={email}
         onChange={(e) =>setemail(e.target.value)}
         required 
         className='outline-none bg-transparent border-2 border-emerald-600  py-3 px-5 rounded-full text-xl' type="Email" placeholder='Enter your email' />
        <input
        value={password}
        onChange={(e)=> setpassword(e.target.value)}
         required
         className='outline-none bg-transparent border-2 mt-4 border-emerald-600  py-3 px-5 rounded-full text-xl' type="password" placeholder='Enter your password' />
        <button  className='w-full outline-none border-none text-white mt-4 bg-emerald-600  py-2 px-5 rounded-full text-xl' >Login </button>
      </form>
     </div>
    </div>
  )
}

export default Login
