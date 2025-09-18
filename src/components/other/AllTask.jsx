import React from 'react'
import { AuthContext } from '../../context/AuthProvider';
import { useContext } from 'react';

const AllTask = ({data}) => {



  const authData =   useContext(AuthContext);
  console.log(authData.employees);
  return (
    <div className='bg-[#1c1c1c] p-5 h-42 overflow-auto rounded '>

      <div className='bg-red-400 flex justify-between items-center px-4 py-3 mb-3 text-white mt-2 rounded-lg'>
            <h2 className='w-1/5 bg-red-600'>Employees Name</h2>
            <h3 className='w-1/5 bg-red-600' >New Task</h3>
            <h5 className='w-1/5 bg-red-600'>Active Task</h5>
            <h5 className='w-1/5 bg-red-600'>Completed </h5>
            <h5 className='w-1/5 bg-red-600'>Failed </h5>


        </div>


      <div className=' '>
        {authData.employees.map(function (elem){

        return <div className='bg-red-400 flex justify-between items-center px-4 py-3 mb-3 text-white mt-2 rounded-lg'>
            <h2 className='w-1/5 bg-red-600'>{elem.firstName}</h2>
            <h3 className='w-1/5 bg-red-600' >Make a UI design</h3>
            <h5 className='w-1/5 bg-red-600'>Status</h5>
            <h5 className='w-1/5 bg-red-600'>Completed </h5>
           <h5 className='w-1/5 bg-red-600'>Failed </h5>


        </div>
      })}
      </div>

        


         


         


      
    </div>
  )
}

export default AllTask
