import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const TaskList = ({data}) => {
  return (
    <div id='taskList' className='h-[350px] overflow-x-auto w-full py-5  mt-5 px-4 flex items-center justify-start gap-10 flex-nowrap' >

   

      {data.tasks.map((elem ,idx)=>{
         if(elem.active){
            return <AcceptTask  data={elem}  key={idx}/>
         }

         if(elem.NewTask){
            return  <NewTask data={elem} key={idx}/>
         }
         if(elem.completed){
            return <CompleteTask data={elem} key={idx}/>
         }
         if(elem.failed){
            return <FailedTask data={elem} key={idx}/>
         }
      })}
         

      
    </div>
  )
}

export default TaskList
