import { Stack, router, useSegments } from 'expo-router'
import { AuthProvider, useAuth } from '../src/context/AuthContext'
import { useEffect } from 'react'

function MainLayout() {
  const { token, loading } = useAuth()
  const segments = useSegments()

  useEffect(() => {
    if (loading) return

    const inAuthGroup = segments[0] === '(auth)'

    if (!token && !inAuthGroup) {
      router.replace('/(auth)/login')
    }

    if (token && inAuthGroup) {
      router.replace('/(tabs)')
    }
  }, [token, loading])

  return <Stack screenOptions={{ headerShown: false }} />
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  )
}
