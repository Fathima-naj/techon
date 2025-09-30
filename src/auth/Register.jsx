import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState({})
  const [users, setUsers] = useState([])

  const navigate = useNavigate()  

  const validation = () => {
    const formError = {}
    let isValid = true

    if (!name.trim()) {
      formError.name = 'Name is required'
      isValid = false
    }
    if (!password) {
      formError.password = 'Password is required'
      isValid = false
    } else if (password.length < 4) {
      formError.password = 'Password must be greater than 4'
      isValid = false
    }
    if (!email) {
      formError.email = 'Email is required'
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
          'https://employee-react.onrender.com/emp/register',
          { name, email, password }
        )
        console.log('Registered User:', resp.data.user)

        setUsers([...users, resp.data.user])
        setEmail('')
        setName('')
        setPassword('')

        navigate('/login')
      } catch (error) {
        console.error('❌ Registration failed:', error.response?.data || error.message)
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
          </div>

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

          <button
            type="submit"
            className="w-full bg-green-500 text-grey-800 py-2 rounded-lg hover:bg-green-600 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register
