// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   Alert,
//   ScrollView,
// } from 'react-native'

// import * as ImagePicker from 'expo-image-picker'
// import { useState } from 'react'

// import api from '../../src/services/api'

// export default function BuatScreen() {
//   const [title, setTitle] = useState('')
//   const [description, setDescription] = useState('')
//   const [image, setImage] = useState<any>(null)
//   const [loading, setLoading] = useState(false)

// const pickImage = async () => {
//   const result = await ImagePicker.launchImageLibraryAsync({
//     mediaTypes: ['images'],
//     quality: 0.7,
//   })

//   if (!result.canceled) {
//     console.log('Image result:', result.assets[0])  // ← cek URI-nya
//     setImage(result.assets[0])
//   }
// }

// const handleSubmit = async () => {
//   try {
//     setLoading(true)
//     const formData = new FormData()

//     formData.append('title', title)
//     formData.append('description', description)
//     formData.append('category_id', '1')

//     if (image) {
//       // Kalau web (blob URI)
//       if (image.uri.startsWith('blob:') || image.uri.startsWith('data:')) {
//         const res = await fetch(image.uri)
//         const blob = await res.blob()
//         const filename = image.fileName || 'photo.jpg'
//         const file = new File([blob], filename, { type: blob.type || 'image/jpeg' })
//         formData.append('image', file)
//       } else {
//         // Native (Android/iOS)
//         const filename = image.uri.split('/').pop() || 'photo.jpg'
//         const match = /\.(\w+)$/.exec(filename)
//         const ext = match ? match[1].toLowerCase() : 'jpeg'
//         const type = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`
//         formData.append('image', { uri: image.uri, name: filename, type } as any)
//       }
//     }

//     await api.post('/laporan', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//     })

//     Alert.alert('Berhasil', 'Laporan berhasil dibuat')
//     setTitle('')
//     setDescription('')
//     setImage(null)
//   } catch (err: any) {
//     Alert.alert('Error', JSON.stringify(err.response?.data || err.message))
//   } finally {
//     setLoading(false)
//   }
// }

//   return (
//     <ScrollView
//       contentContainerStyle={{
//         padding: 20,
//       }}
//     >
//       <Text
//         style={{
//           fontSize: 28,
//           fontWeight: 'bold',
//           marginBottom: 20,
//         }}
//       >
//         Buat Laporan
//       </Text>

//       <TextInput
//         placeholder="Judul laporan"
//         value={title}
//         onChangeText={setTitle}
//         style={{
//           borderWidth: 1,
//           borderColor: '#ddd',
//           borderRadius: 14,
//           padding: 14,
//           marginBottom: 16,
//         }}
//       />

//       <TextInput
//         placeholder="Deskripsi laporan"
//         value={description}
//         onChangeText={setDescription}
//         multiline
//         numberOfLines={5}
//         style={{
//           borderWidth: 1,
//           borderColor: '#ddd',
//           borderRadius: 14,
//           padding: 14,
//           marginBottom: 16,
//           textAlignVertical: 'top',
//           minHeight: 120,
//         }}
//       />

//       <TouchableOpacity
//         onPress={pickImage}
//         style={{
//           backgroundColor: '#eee',
//           padding: 16,
//           borderRadius: 14,
//           alignItems: 'center',
//           marginBottom: 20,
//         }}
//       >
//         <Text>Pilih Gambar</Text>
//       </TouchableOpacity>

//       {image && (
//         <Image
//           source={{ uri: image.uri }}
//           style={{
//             width: '100%',
//             height: 220,
//             borderRadius: 16,
//             marginBottom: 20,
//           }}
//         />
//       )}

//       <TouchableOpacity
//         onPress={handleSubmit}
//         disabled={loading}
//         style={{
//           backgroundColor: '#007AFF',
//           padding: 16,
//           borderRadius: 14,
//           alignItems: 'center',
//         }}
//       >
//         <Text
//           style={{
//             color: 'white',
//             fontWeight: 'bold',
//             fontSize: 16,
//           }}
//         >
//           {loading ? 'Loading...' : 'Upload Laporan'}
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   )
// }

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native'

import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'
import { useRouter } from 'expo-router'

import api from '../../src/services/api'

export default function BuatScreen() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [image, setImage] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    })
    if (!result.canceled) setImage(result.assets[0])
  }

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Error', 'Judul dan deskripsi wajib diisi.')
      return
    }

    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('title', title)
      formData.append('description', description)
      formData.append('category_id', '1')
      if (location.trim()) formData.append('location', location)

      if (image) {
        if (image.uri.startsWith('blob:') || image.uri.startsWith('data:')) {
          const res = await fetch(image.uri)
          const blob = await res.blob()
          const filename = image.fileName || 'photo.jpg'
          const file = new File([blob], filename, { type: blob.type || 'image/jpeg' })
          formData.append('image', file)
        } else {
          const filename = image.uri.split('/').pop() || 'photo.jpg'
          const match = /\.(\w+)$/.exec(filename)
          const ext = match ? match[1].toLowerCase() : 'jpeg'
          const type = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`
          formData.append('image', { uri: image.uri, name: filename, type } as any)
        }
      }

      await api.post('/laporan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      Alert.alert('Berhasil', 'Laporan berhasil dibuat.', [
        { text: 'OK', onPress: () => router.push('/laporan') },
      ])

      setTitle('')
      setDescription('')
      setLocation('')
      setImage(null)
    } catch (err: any) {
      Alert.alert('Error', JSON.stringify(err.response?.data || err.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F5F5F0' }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      <Text style={{ fontSize: 26, fontWeight: '700', color: '#111', marginBottom: 6 }}>
        Buat Laporan
      </Text>
      <Text style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>
        Laporkan masalah di sekitarmu
      </Text>

      {/* Gambar */}
      <TouchableOpacity
        onPress={pickImage}
        style={{
          borderWidth: 1.5,
          borderColor: image ? 'transparent' : '#ddd',
          borderStyle: image ? 'solid' : 'dashed',
          borderRadius: 16,
          overflow: 'hidden',
          marginBottom: 20,
          height: image ? 200 : 120,
          backgroundColor: image ? 'transparent' : '#fafafa',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {image ? (
          <Image source={{ uri: image.uri }} style={{ width: '100%', height: '100%' }} />
        ) : (
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Text style={{ fontSize: 32 }}>📷</Text>
            <Text style={{ fontSize: 13, color: '#888' }}>Tap untuk pilih gambar</Text>
            <Text style={{ fontSize: 11, color: '#bbb' }}>Opsional</Text>
          </View>
        )}
      </TouchableOpacity>

      {image && (
        <TouchableOpacity
          onPress={() => setImage(null)}
          style={{ alignSelf: 'flex-end', marginTop: -14, marginBottom: 16 }}
        >
          <Text style={{ fontSize: 12, color: '#EF4444' }}>Hapus gambar</Text>
        </TouchableOpacity>
      )}

      {/* Judul */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 }}>Judul</Text>
      <TextInput
        placeholder="Contoh: Jalan rusak di depan sekolah"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          borderColor: '#e0e0e0',
          borderRadius: 14,
          padding: 14,
          fontSize: 14,
          backgroundColor: '#fff',
          marginBottom: 16,
          color: '#111',
        }}
      />

      {/* Deskripsi */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 }}>Deskripsi</Text>
      <TextInput
        placeholder="Jelaskan masalah secara detail..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={5}
        style={{
          borderWidth: 1,
          borderColor: '#e0e0e0',
          borderRadius: 14,
          padding: 14,
          fontSize: 14,
          backgroundColor: '#fff',
          marginBottom: 16,
          textAlignVertical: 'top',
          minHeight: 120,
          color: '#111',
        }}
      />

      {/* Lokasi */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 }}>
        Lokasi <Text style={{ color: '#bbb', fontWeight: '400' }}>(opsional)</Text>
      </Text>
      <TextInput
        placeholder="Contoh: Jl. Sudirman No. 10"
        value={location}
        onChangeText={setLocation}
        style={{
          borderWidth: 1,
          borderColor: '#e0e0e0',
          borderRadius: 14,
          padding: 14,
          fontSize: 14,
          backgroundColor: '#fff',
          marginBottom: 28,
          color: '#111',
        }}
      />

      {/* Submit */}
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        style={{
          backgroundColor: loading ? '#aaa' : '#007AFF',
          padding: 16,
          borderRadius: 14,
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {loading && <ActivityIndicator color="#fff" size="small" />}
        <Text style={{ color: 'white', fontWeight: '700', fontSize: 16 }}>
          {loading ? 'Mengirim...' : 'Kirim Laporan'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  )
}