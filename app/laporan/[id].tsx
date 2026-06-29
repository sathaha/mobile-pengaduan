import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
} from 'react-native'

import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'

import api from '../../src/services/api'
import { useAuth } from '../../src/context/AuthContext'

type Comment = {
  id: number
  user_name: string
  user_role: string
  content: string
  created_at: string
}

type Laporan = {
  id: number
  title: string
  description: string
  status: string
  image?: string
  location?: string
  user_id: number
  comments: Comment[]
  likes: number
  liked: boolean
}

const STATUS_COLOR: Record<string, string> = {
  pending: '#F59E0B',
  approved: '#3B82F6',
  in_progress: '#8B5CF6',
  resolved: '#10B981',
  rejected: '#EF4444',
}

const STATUS_LABEL: Record<string, string> = {
  pending: 'Menunggu',
  approved: 'Diterima',
  in_progress: 'Diproses',
  resolved: 'Selesai',
  rejected: 'Ditolak',
}

export default function DetailLaporanScreen() {
  const { id } = useLocalSearchParams()
  const { user } = useAuth() as any

  const [laporan, setLaporan] = useState<Laporan | null>(null)
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState('')
  const [sending, setSending] = useState(false)

  // Edit state
  const [editModal, setEditModal] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [editLocation, setEditLocation] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchDetail() }, [])

  const fetchDetail = async () => {
    try {
      const res = await api.get(`/laporan/${id}`)
      setLaporan(res.data.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const openEdit = () => {
    setEditTitle(laporan?.title ?? '')
    setEditDesc(laporan?.description ?? '')
    setEditLocation(laporan?.location ?? '')
    setEditModal(true)
  }

  const handleSaveEdit = async () => {
    if (!editTitle.trim() || !editDesc.trim()) {
      Alert.alert('Error', 'Judul dan deskripsi wajib diisi.')
      return
    }
    try {
      setSaving(true)
      await api.put(`/laporan/${id}`, {
        title: editTitle,
        description: editDesc,
        location: editLocation,
      })
      setEditModal(false)
      await fetchDetail()
      Alert.alert('Berhasil', 'Laporan berhasil diperbarui.')
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.message ?? 'Gagal memperbarui laporan.')
    } finally {
      setSaving(false)
    }
  }

  const handleSendComment = async () => {
    if (!comment.trim()) return
    try {
      setSending(true)
      await api.post(`/laporan/${id}/comments`, { content: comment })
      setComment('')
      await fetchDetail()
    } catch (err) {
      console.log(err)
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (!laporan) return null

  const statusColor = STATUS_COLOR[laporan.status] ?? '#888'
  const canEdit = laporan.status === 'pending'
  console.log('laporan.user_id:', laporan?.user_id)
  console.log('user?.id:', user?.id)
  console.log('laporan.status:', laporan?.status)
  console.log('canEdit:', canEdit)
  

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {laporan.image && (
          <Image
            source={{ uri: `http://172.168.4.194:3001/uploads/images/${laporan.image}` }}
            style={{ width: '100%', height: 220, borderRadius: 18, marginBottom: 16 }}
          />
        )}

        {/* Judul + tombol edit */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', flex: 1 }}>{laporan.title}</Text>
          {canEdit && (
            <TouchableOpacity
              onPress={openEdit}
              style={{ backgroundColor: '#EFF6FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, marginLeft: 10, marginTop: 4 }}
            >
              <Text style={{ color: '#3B82F6', fontSize: 13, fontWeight: '500' }}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ backgroundColor: statusColor + '20', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, marginBottom: 16 }}>
          <Text style={{ color: statusColor, fontWeight: '600' }}>{STATUS_LABEL[laporan.status] ?? laporan.status}</Text>
        </View>

        <Text style={{ color: '#444', lineHeight: 24, marginBottom: 20 }}>{laporan.description}</Text>

        {laporan.location && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Lokasi</Text>
            <Text style={{ color: '#666' }}>{laporan.location}</Text>
          </View>
        )}

        <Text style={{ color: '#888', marginBottom: 24 }}>👍 {laporan.likes} dukungan</Text>

        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>
          Komentar ({laporan.comments?.length ?? 0})
        </Text>

        {laporan.comments?.length === 0 && (
          <Text style={{ color: '#aaa', marginBottom: 16 }}>Belum ada komentar.</Text>
        )}

        {laporan.comments?.map((c) => (
          <View key={c.id} style={{ backgroundColor: '#F5F5F5', borderRadius: 12, padding: 12, marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ fontWeight: '600' }}>{c.user_name}</Text>
              {c.user_role !== 'user' && (
                <View style={{ backgroundColor: '#007AFF20', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}>
                  <Text style={{ color: '#007AFF', fontSize: 11 }}>{c.user_role}</Text>
                </View>
              )}
            </View>
            <Text style={{ color: '#444' }}>{c.content}</Text>
          </View>
        ))}

        <View style={{ marginTop: 8 }}>
          <TextInput
            placeholder="Tulis komentar... (gunakan @nama untuk mention)"
            value={comment}
            onChangeText={setComment}
            multiline
            style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, minHeight: 80, textAlignVertical: 'top', marginBottom: 10 }}
          />
          <TouchableOpacity
            onPress={handleSendComment}
            disabled={sending || !comment.trim()}
            style={{ backgroundColor: sending || !comment.trim() ? '#aaa' : '#007AFF', padding: 14, borderRadius: 12, alignItems: 'center' }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold' }}>{sending ? 'Mengirim...' : 'Kirim Komentar'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal Edit */}
      <Modal visible={editModal} animationType="slide" presentationStyle="pageSheet">
        <View style={{ flex: 1, backgroundColor: '#fff' }}>

          {/* Header modal */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 0.5, borderBottomColor: '#E5E5E5' }}>
            <TouchableOpacity onPress={() => setEditModal(false)}>
              <Text style={{ color: '#888', fontSize: 15 }}>Batal</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '600' }}>Edit Laporan</Text>
            <TouchableOpacity onPress={handleSaveEdit} disabled={saving}>
              <Text style={{ color: saving ? '#aaa' : '#3B82F6', fontSize: 15, fontWeight: '600' }}>
                {saving ? 'Menyimpan...' : 'Simpan'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ padding: 20 }}>
            <Text style={{ fontSize: 13, color: '#888', marginBottom: 6 }}>Judul</Text>
            <TextInput
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="Judul laporan"
              style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14, fontSize: 15, marginBottom: 16 }}
            />

            <Text style={{ fontSize: 13, color: '#888', marginBottom: 6 }}>Deskripsi</Text>
            <TextInput
              value={editDesc}
              onChangeText={setEditDesc}
              placeholder="Deskripsi laporan"
              multiline
              numberOfLines={5}
              style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14, fontSize: 15, minHeight: 120, textAlignVertical: 'top', marginBottom: 16 }}
            />

            <Text style={{ fontSize: 13, color: '#888', marginBottom: 6 }}>Lokasi (opsional)</Text>
            <TextInput
              value={editLocation}
              onChangeText={setEditLocation}
              placeholder="Lokasi kejadian"
              style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14, fontSize: 15 }}
            />
          </ScrollView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  )
}