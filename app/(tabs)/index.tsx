import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native'

import { useEffect, useState } from 'react'
import { useRouter } from 'expo-router'

import api from '../../src/services/api'
import { useAuth } from '../../src/context/AuthContext'

type Stats = {
  summary: {
    total: number
    pending: number
    in_progress: number
    resolved: number
    rejected: number
    approved: number
    total_users: number
    today: number
  }
  byMonth: { label: string; total: number }[]
}

type Laporan = {
  id: number
  title: string
  status: string
  user_name: string
  created_at: string
}

const STATUS_LABEL: Record<string, string> = {
  pending: 'Menunggu',
  approved: 'Diterima',
  in_progress: 'Diproses',
  resolved: 'Selesai',
  rejected: 'Ditolak',
}

const STATUS_COLOR: Record<string, string> = {
  pending: '#F59E0B',
  approved: '#3B82F6',
  in_progress: '#3B82F6',
  resolved: '#10B981',
  rejected: '#EF4444',
}

const STATUS_BG: Record<string, string> = {
  pending: '#FEF3C7',
  approved: '#DBEAFE',
  in_progress: '#DBEAFE',
  resolved: '#D1FAE5',
  rejected: '#FEE2E2',
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins} mnt lalu`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} jam lalu`
  return `${Math.floor(hours / 24)} hari lalu`
}

export default function HomeScreen() {
  const router = useRouter()
  const { user } = useAuth() as any

  const [stats, setStats] = useState<Stats | null>(null)
  const [laporan, setLaporan] = useState<Laporan[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    try {
      const [statsRes, laporanRes] = await Promise.all([
        api.get('/stats'),
        api.get('/laporan?limit=3'),
      ])
      setStats(statsRes.data.data)
      setLaporan(laporanRes.data.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const onRefresh = () => {
    setRefreshing(true)
    fetchData()
  }

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 11) return 'Selamat pagi'
    if (h < 15) return 'Selamat siang'
    if (h < 18) return 'Selamat sore'
    return 'Selamat malam'
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    )
  }

  const s = stats?.summary
  const maxMonth = Math.max(...(stats?.byMonth.map(m => m.total) ?? [1]))

  const roleLabel = user?.role === 'super_admin' ? 'Super Admin'
    : user?.role === 'admin' ? 'Admin' : 'Pengguna'

  const roleBg = user?.role === 'admin' ? '#F5F3FF'
    : user?.role === 'super_admin' ? '#FFFBEB' : '#EFF6FF'

  const roleColor = user?.role === 'admin' ? '#8B5CF6'
    : user?.role === 'super_admin' ? '#F59E0B' : '#3B82F6'

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F5F5F0' }}
      contentContainerStyle={{ paddingBottom: 40 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />}
    >
      {/* Header */}
      <View style={{ backgroundColor: '#fff', padding: 20, paddingTop: 28, borderBottomWidth: 0.5, borderBottomColor: '#E5E5E5' }}>
        <Text style={{ fontSize: 13, color: '#888' }}>{greeting()},</Text>
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#111', marginTop: 2 }}>
          {user?.name ?? 'Pengguna'}
        </Text>
        <View style={{ backgroundColor: roleBg, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginTop: 8 }}>
          <Text style={{ fontSize: 11, color: roleColor, fontWeight: '600' }}>{roleLabel}</Text>
        </View>
      </View>

      {/* Summary cards */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 11, fontWeight: '600', color: '#888', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
          Ringkasan hari ini
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <StatCard label="Total Laporan" value={s?.total ?? 0} sub={`+${s?.today ?? 0} hari ini`} />
          <StatCard label="Menunggu" value={s?.pending ?? 0} sub="perlu ditangani" valueColor="#F59E0B" />
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
          <StatCard label="Selesai" value={s?.resolved ?? 0}
            sub={`${s?.total ? Math.round(((s.resolved ?? 0) / s.total) * 100) : 0}% dari total`}
            valueColor="#10B981" />
          <StatCard label="Pengguna" value={s?.total_users ?? 0} sub="terdaftar" />
        </View>
      </View>

      {/* Status breakdown */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={{ fontSize: 11, fontWeight: '600', color: '#888', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
          Status laporan
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 14, borderWidth: 0.5, borderColor: '#E5E5E5', overflow: 'hidden' }}>
          {(['pending', 'in_progress', 'resolved', 'rejected'] as const).map((key, i) => {
            const val = s?.[key] ?? 0
            const pct = s?.total ? val / s.total : 0
            return (
              <View key={key} style={{
                flexDirection: 'row', alignItems: 'center',
                paddingHorizontal: 14, paddingVertical: 13,
                borderTopWidth: i === 0 ? 0 : 0.5, borderTopColor: '#F5F5F5',
              }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: STATUS_COLOR[key], marginRight: 10 }} />
                <Text style={{ fontSize: 13, color: '#333', flex: 1 }}>{STATUS_LABEL[key]}</Text>
                <View style={{ flex: 2, height: 4, backgroundColor: '#F0F0F0', borderRadius: 999, marginHorizontal: 10 }}>
                  <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: STATUS_COLOR[key], borderRadius: 999 }} />
                </View>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#111', minWidth: 24, textAlign: 'right' }}>{val}</Text>
              </View>
            )
          })}
        </View>
      </View>

      {/* Chart per bulan */}
      {stats?.byMonth && stats.byMonth.length > 0 && (
        <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
          <Text style={{ fontSize: 11, fontWeight: '600', color: '#888', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
            Laporan per bulan
          </Text>
          <View style={{ backgroundColor: '#fff', borderRadius: 14, borderWidth: 0.5, borderColor: '#E5E5E5', padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 90, gap: 6 }}>
              {stats.byMonth.map((m, i) => {
                const h = maxMonth > 0 ? (m.total / maxMonth) * 72 : 4
                const isLast = i === stats.byMonth.length - 1
                return (
                  <View key={i} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                    <Text style={{ fontSize: 9, color: isLast ? '#3B82F6' : '#bbb', fontWeight: isLast ? '600' : '400' }}>
                      {m.total > 0 ? m.total : ''}
                    </Text>
                    <View style={{
                      width: '100%', height: Math.max(h, 4),
                      backgroundColor: isLast ? '#3B82F6' : '#DBEAFE',
                      borderRadius: 4,
                    }} />
                    <Text style={{ fontSize: 9, color: isLast ? '#3B82F6' : '#888', fontWeight: isLast ? '600' : '400' }}>
                      {m.label.split(' ')[0]}
                    </Text>
                  </View>
                )
              })}
            </View>
          </View>
        </View>
      )}

      {/* Laporan terbaru */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ fontSize: 11, fontWeight: '600', color: '#888', letterSpacing: 0.8, textTransform: 'uppercase' }}>
            Laporan terbaru
          </Text>
          <TouchableOpacity onPress={() => router.push('/laporan')}>
            <Text style={{ fontSize: 12, color: '#3B82F6', fontWeight: '500' }}>Lihat semua →</Text>
          </TouchableOpacity>
        </View>
        <View style={{ gap: 8 }}>
          {laporan.length === 0 && (
            <Text style={{ color: '#aaa', fontSize: 13, textAlign: 'center', padding: 20 }}>
              Belum ada laporan.
            </Text>
          )}
          {laporan.map((l) => (
            <TouchableOpacity
              key={l.id}
              onPress={() => router.push(`/laporan/${l.id}`)}
              activeOpacity={0.7}
              style={{ backgroundColor: '#fff', borderRadius: 14, borderWidth: 0.5, borderColor: '#E5E5E5', padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}
            >
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: STATUS_BG[l.status] ?? '#F5F5F5', justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 18 }}>📋</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#111' }} numberOfLines={1}>{l.title}</Text>
                <Text style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{l.user_name} · {timeAgo(l.created_at)}</Text>
              </View>
              <View style={{ backgroundColor: STATUS_BG[l.status], paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 }}>
                <Text style={{ fontSize: 10, color: STATUS_COLOR[l.status], fontWeight: '600' }}>
                  {STATUS_LABEL[l.status]}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

function StatCard({ label, value, sub, valueColor = '#111' }: {
  label: string; value: number; sub: string; valueColor?: string
}) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 14, borderWidth: 0.5, borderColor: '#E5E5E5', padding: 14 }}>
      <Text style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{label}</Text>
      <Text style={{ fontSize: 28, fontWeight: '700', color: valueColor, lineHeight: 30 }}>{value}</Text>
      <Text style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>{sub}</Text>
    </View>
  )
}