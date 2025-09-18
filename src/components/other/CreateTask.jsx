import React from 'react'

const CreateTask = () => {
  return (
    <div>
          <div className=" p-5  flex items-center justify-center ">
  <form className="bg-white h-[75%] shadow-lg rounded-2xl p-8 grid grid-cols-2 gap-6 w-full max-w-6xl">
    
    {/* Left side inputs */}
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-1">Task Title</h3>
        <input 
          type="text" 
          placeholder="Make a UI design" 
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-1">Date</h3>
        <input 
          type="date" 
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-1">Assign To</h3>
        <input 
          type="text" 
          placeholder="Person name" 
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-1">Category</h3>
        <input 
          type="text" 
          placeholder="Design, Development, etc." 
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>
    </div>

    {/* Right side description */}
    <div>
      <h3 className="text-sm font-semibold mb-1">Description</h3>
      <textarea 
        cols="10" 
        rows="6" 
        placeholder="Write task details here..."
        className="w-full  p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
      ></textarea>

      <button className='w-full rounded-lg bg-green-700 py-3 mt-15 text-white font-bold text-lg'>Create Task</button>

      
    </div>

  </form>
</div>
      
    </div>
  )
}

export default CreateTask
