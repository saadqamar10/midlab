import React from 'react'
import { Link } from 'react-router-dom'

export default function App() {
  const accessToken = localStorage.getItem('access')

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to the React + Django Auth App</h1>
      {accessToken ? (
        <>
          <p>You are logged in ✅</p>
          <button
            onClick={() => {
              localStorage.removeItem('access')
              localStorage.removeItem('refresh')
              window.location.reload()
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <p>Please <Link to="/login">Login</Link> or <Link to="/register">Register</Link></p>
        </>
      )}
    </div>
  )
}
