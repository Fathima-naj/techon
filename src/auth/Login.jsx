import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState({})
  const [loggedInUser, setLoggedInUser] = useState(null)
 const navigate=useNavigate()
  
  const validation = () => {
    const formError = {}
    let isValid = true

    if (!email.trim()) {
      formError.email = 'Email is required'
      isValid = false
    }
    if (!password) {
      formError.password = 'Password is required'
      isValid = false
    } else if (password.length < 4) {
      formError.password = 'Password must be greater than 4 characters'
      isValid = false
    }

    setError(formError)
    return isValid
  }

 
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validation()) {
      try {
        const resp = await axios.post(
          'https://employee-react.onrender.com/emp/login',
          { email, password }
        )
        console.log(' Login successful:', resp.data.token)

        setLoggedInUser(resp.data.user)
        setEmail('')
        setPassword('')

        navigate('/department')
      } catch (error) {
        console.error(' Login failed:', error.response?.data || error.message)
        setError({ api: error.response?.data?.message || 'Login failed' })
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
       
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
          </div>

          
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {error.password && <p className="text-red-500 text-sm">{error.password}</p>}
          </div>

          
          {error.api && <p className="text-red-600 text-center">{error.api}</p>}

          
          <button
            type="submit"
            className="w-full bg-blue-500 text-grey-800 py-2 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            Login
          </button>
        </form>

        
      </div>
    </div>
  )
}

export default Login
