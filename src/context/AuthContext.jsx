import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
const [user, setUser] = useState(null)

useEffect(() => {
const stored = localStorage.getItem('voting_user')
if (stored) setUser(JSON.parse(stored))
}, [])

function login(userObj) {
setUser(userObj)
localStorage.setItem('voting_user', JSON.stringify(userObj))
}

function logout() {
setUser(null)
localStorage.removeItem('voting_user')
}

return (
<AuthContext.Provider value={{ user, login, logout }}>
{children}
</AuthContext.Provider>
)
}


export function useAuth() {
return useContext(AuthContext)
}