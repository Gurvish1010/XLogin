import React, { useState } from 'react'

import './App.css'

function App() {
  const [username, setUSername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const submit=(e)=>{
    e.preventDefault()
    if(username==='user' && password==='password'){
      setMessage('Welcome, user!')
      setIsLoggedIn(true)
    }else{
      setMessage('Invalid username or password')
      setIsLoggedIn(false)
    }
  }

  return (
    
      
   <div>
    <h1>Login Page</h1>
    {message&& <p>{message}</p>}

    {!isLoggedIn&&(
      <form onSubmit={submit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input type="text"
              id='username'
              value={username}
              onChange={(e)=> setUSername(e.target.value)}
              required
          />
        </div>
         <div>
          <label htmlFor="password">Password:</label>
          <input type="password"
              id='password'
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              required
          />
        </div>
        <button type='submit'>Submit</button>
      </form>
    )}

   </div>
    
  )
}

export default App
