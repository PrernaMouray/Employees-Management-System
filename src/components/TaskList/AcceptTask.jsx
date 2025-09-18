import React from 'react'

const AcceptTask = ({data}) => {
  console.log(data);
  return (
    <div className='h-[313px] '>

           <div className=' h-full flex-shrink-0 w-[310px] bg-yellow-400 rounded-xl p-4'>

          <div className='flex justify-between items-center '  >
             <h3 className='bg-red-500 px-3 py-1 rounded text-sm'>{data.category}</h3> 
             <h4 className='text-base'>{data.date}</h4>
          </div>

          <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
          <p className='text-sm mt-2'> {data.description}</p>

        <div className='flex justify-between mt-10   gap-2 p-3'>  
            <button className='py-2 px-4 bg-green-500 rounded text-white '>Accepted</button>
            <button className='py-2 px-7 bg-red-500 rounded text-white '>Reject</button>

        </div>

        </div>
      
    </div>
  )
}

export default AcceptTask
