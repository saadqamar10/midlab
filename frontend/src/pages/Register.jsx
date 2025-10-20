import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '',
    first_name: '',
    last_name: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/register/', formData)
      console.log(response.data)
      setMessage('Registration successful! Redirecting to login...')
      setTimeout(() => navigate('/login'), 2000)
    } catch (error) {
      setMessage('Error: ' + (error.response?.data?.detail || 'Registration failed'))
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" onChange={handleChange} required /><br />
        <input name="email" placeholder="Email" onChange={handleChange} required /><br />
        <input name="first_name" placeholder="First Name" onChange={handleChange} /><br />
        <input name="last_name" placeholder="Last Name" onChange={handleChange} /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br />
        <input type="password" name="password2" placeholder="Confirm Password" onChange={handleChange} required /><br />
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </div>
  )
}
