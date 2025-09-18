import React, { useEffect ,useContext} from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { useState } from 'react'
import { AuthContext } from './context/AuthProvider'

const App = () => {


  // for setting  login page logic
  const [user, setUser] = useState(null);
  const [loggedInUserData, setloggedInUserData] = useState(null)


  const authdata = useContext(AuthContext)
  console.log(authdata);

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser');
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser);

     setUser(userData.role);
     setloggedInUserData(userData.data)
    }
  },[])




  const handleLogin =(email, password)=>{
    if(email == "admin@me.com" && password =="123"){
    setUser('admin')

    localStorage.setItem('loggedInUser', JSON.stringify({role: 'admin'}))
    
    
  }
  else if(authdata  ){

    const employee = authdata.employees.find((e)=>email == e.email && password == e.password)
   if(employee){
     setUser('employee')
     setloggedInUserData(employee)

    localStorage.setItem('loggedInUser', JSON.stringify({role: 'employees', data: employee}))
   
   }
  }
  else {
   alert("Invalid user")
   
  }
  }

  


  return (
    <div >

    {!user ? <Login handleLogin ={handleLogin}/> : ''}

    {user === 'admin' && <AdminDashboard />}
    {user === 'employee' && <EmployeeDashboard data={loggedInUserData} />}
    
   
    </div>
  )
}

export default App
