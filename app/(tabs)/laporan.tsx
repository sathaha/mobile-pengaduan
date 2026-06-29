import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native'

import { useEffect, useState } from 'react'
import api from '../../src/services/api'
import { router } from 'expo-router'
import { TouchableOpacity } from 'react-native'

type Laporan = {
  id: number
  title: string
  description: string
  status: string
  image?: string
}

export default function LaporanScreen() {
  const [laporan, setLaporan] = useState<Laporan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLaporan()
  }, [])

  const fetchLaporan = async () => {
    try {
      const res = await api.get('/laporan')

      setLaporan(res.data.data || [])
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
    <FlatList
      data={laporan}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{
        padding: 16,
      }}
      renderItem={({ item }) => (
        <TouchableOpacity
         onPress={() =>
  router.push({
    pathname: '/laporan/[id]',
    params: { id: item.id.toString() },
  })
}
          style={{
            backgroundColor: 'white',
            padding: 16,
            borderRadius: 16,
            marginBottom: 16,
            elevation: 3,
          }}
        >
          {item.image && (
            <Image
              source={{
                uri: `http://172.168.4.194:3001/uploads/images/${item.image}`,
              }}
              style={{
                width: '100%',
                height: 180,
                borderRadius: 12,
                marginBottom: 12,
              }}
            />
          )}

          <Text
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              marginBottom: 6,
            }}
          >
            {item.title}
          </Text>

          <Text
            style={{
              color: '#666',
              marginBottom: 10,
            }}
          >
            {item.description}
          </Text>

          <View
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#007AFF20',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 999,
            }}
          >
            <Text
              style={{
                color: '#007AFF',
                fontWeight: '600',
              }}
            >
              {item.status}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  )
}