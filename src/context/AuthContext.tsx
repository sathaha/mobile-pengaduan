import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage'

type AuthContextType = {
  token: string | null
  loading: boolean
  login: (token: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
})

export function AuthProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const savedToken = await AsyncStorage.getItem('token')

    if (savedToken) {
      setToken(savedToken)
    }

    setLoading(false)
  }

  const login = async (newToken: string) => {
    await AsyncStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const logout = async () => {
    await AsyncStorage.removeItem('token')
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

