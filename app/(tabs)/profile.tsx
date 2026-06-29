import { useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native'
import { User, LogOut } from 'lucide-react-native'
import { useAuth } from '../../src/context/AuthContext'
import api from '../../src/services/api'

export default function ProfileScreen() {
  const { logout } = useAuth()

  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const res = await api.get('/auth/me')
      setUser(res.data.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#f8fafc',
        padding: 20,
      }}
    >
      <View
        style={{
          alignItems: 'center',
          marginTop: 40,
        }}
      >
        {user?.avatar ? (
          <Image
            source={{
              uri: `http://172.168.4.194:3001/uploads/avatar/${user.avatar}`,
            }}
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
            }}
          />
        ) : (
          <View
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              backgroundColor: '#2563eb',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <User size={55} color="#fff" />
          </View>
        )}

        <Text
          style={{
            fontSize: 24,
            fontWeight: '700',
            marginTop: 15,
          }}
        >
          {user?.name}
        </Text>

        <Text
          style={{
            color: '#64748b',
            marginTop: 4,
          }}
        >
          {user?.email}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 20,
          padding: 20,
          marginTop: 30,
        }}
      >
        <Text
          style={{
            color: '#64748b',
            marginBottom: 5,
          }}
        >
          Role
        </Text>

        <Text
          style={{
            fontWeight: '700',
            fontSize: 16,
          }}
        >
          {user?.role}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 20,
          padding: 20,
          marginTop: 15,
        }}
      >
        <Text
          style={{
            color: '#64748b',
            marginBottom: 5,
          }}
        >
          Status Akun
        </Text>

        <Text
          style={{
            fontWeight: '700',
            color: user?.is_active
              ? '#16a34a'
              : '#dc2626',
          }}
        >
          {user?.is_active
            ? 'Aktif'
            : 'Nonaktif'}
        </Text>
      </View>

      <TouchableOpacity
        onPress={logout}
        style={{
          marginTop: 30,
          backgroundColor: '#ef4444',
          padding: 16,
          borderRadius: 16,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontWeight: '700',
          }}
        >
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  )
}