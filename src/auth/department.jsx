import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Department() {
  const [name, setName] = useState('')
  const [description, setdescription] = useState('')
  
  const [error, setError] = useState({})
  const [department, setDepartment] = useState([])

  const navigate = useNavigate()  

 
  const handleSubmit = async (e) => {
    e.preventDefault()
    
      try {
        const resp = await axios.post(
          'https://employee-react.onrender.com/emp/add-department',
          { name, description }
        )
        console.log(' :', resp.data)

        setDepartment([...department, resp.data])
        
        setName('')
        setdescription('')

      
      } catch (error) {
        console.error(' failed:', error.response?.data || error.message)
      }
    
  }

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Add department
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Add department name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            
          </div>

         
          
          <div>
            <input
              type="text"
              value={description}
              onChange={(e) =>setdescription (e.target.value)}
              placeholder="Add description"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Department
