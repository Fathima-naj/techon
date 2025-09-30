
import './App.css'
import Department from './auth/department'
import Login from './auth/Login'
import Register from './auth/Register'
import {Routes,Route} from 'react-router-dom'

function App() {
 
  return (
   <>
   <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path='/department' element={<Department/>}/>
            <Route path="*" element={<Register />} /> 
           
          </Routes>
   </>
  )
}

export default App
