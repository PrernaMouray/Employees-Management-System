import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-[313px] '>
          <div className='h-full  flex-shrink-0 w-[310px] bg-pink-300 rounded-xl p-3'>

          <div className='flex justify-between items-center '  >
             <h3 className='bg-red-500 px-3 py-1 rounded text-sm'>{data.category}</h3> 
             <h4 className='text-base'>{data.date}</h4>
          </div>

          <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
          <p className='text-sm mt-2'> {data.description}</p>

          <button className='w-full py-2 mt-14 px-4 bg-green-500 rounded text-white '>Completed Task</button>
        </div>
      
    </div>
  )
}

export default CompleteTask
