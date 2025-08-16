// App.tsx
import { useState } from 'react'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<{ email: string; name: string } | null>(null)

  const handleLogin = (email: string, password: string) => {
    // You can replace this with actual API call
    // For demo purposes, accepting any email/password combination
    if (email && password) {
      setUser({ 
        email, 
        name: email.split('@')[0] // Use part before @ as name
      })
      setIsLoggedIn(true)
      return { success: true }
    }
    
    return { success: false, error: 'Please enter valid credentials' }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <>
      {isLoggedIn ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </>
  )
}

export default App