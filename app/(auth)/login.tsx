import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native'

import { useState } from 'react'
import { router } from 'expo-router'
import { useAuth } from '../../src/context/AuthContext'
import AsyncStorage from '@react-native-async-storage/async-storage'

import api from '../../src/services/api'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleLogin = async () => {
    try {
      setLoading(true)

const res = await api.post('/auth/login', {
  email,
  password,
})

const token = res.data.data.token

await AsyncStorage.setItem('token', token)

if (!token) {
  throw new Error('Token tidak ditemukan')
}

await login(token)

      router.replace('/(tabs)')
} catch (err: any) {
  console.log(err.response?.data)
  console.log(err.message)

  Alert.alert(
    'Login gagal',
    err?.response?.data?.message || err.message
  )
} finally {
      setLoading(false)
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 30,
        }}
      >
        Welcome Back 👋
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 14,
          padding: 15,
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 14,
          padding: 15,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        style={{
          backgroundColor: '#007AFF',
          padding: 16,
          borderRadius: 14,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: 16,
          }}
        >
          {loading ? 'Loading...' : 'Login'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}