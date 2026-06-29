import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import { useState, useEffect } from "react";

const { width } = Dimensions.get("window");

// Simple SVG-like icons using Unicode/Emoji
const Icons = {
  Report: "📢",
  Track: "📍",
  Notif: "🔔",
  Easy: "📱",
  Shield: "🔒",
  Fast: "⚡",
};

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: "📢",
      title: "Buat Laporan",
      desc: "Laporkan masalah dengan foto dan deskripsi lengkap",
      color: "#3B82F6",
    },
    {
      icon: "📍",
      title: "Pantau Status",
      desc: "Lihat perkembangan laporan secara real-time",
      color: "#10B981",
    },
    {
      icon: "🔔",
      title: "Notifikasi",
      desc: "Dapatkan update setiap perubahan status laporan",
      color: "#F59E0B",
    },
    {
      icon: "📱",
      title: "Mudah Digunakan",
      desc: "Antarmuka simpel yang bisa dipakai siapa saja",
      color: "#8B5CF6",
    },
  ];

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <LinearGradient
      colors={["#0F172A", "#1E3A8A", "#0F172A"]}
      style={styles.container}
    >
      <StatusBar style="light" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          {/* Logo Container */}
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={["#3B82F6", "#2563EB"]}
              style={styles.logoGradient}
            >
              <Text style={styles.logoEmoji}>📢</Text>
            </LinearGradient>
          </View>

          {/* Title */}
          <Text style={styles.title}>LaporIn</Text>
          
          {/* Badge */}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✨ Aplikasi Pelaporan Masyarakat</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Laporkan berbagai permasalahan di lingkunganmu dengan{" "}
            <Text style={styles.highlight}>cepat</Text>,{" "}
            <Text style={styles.highlight}>mudah</Text>, dan{" "}
            <Text style={styles.highlight}>transparan</Text> langsung dari smartphone.
          </Text>
        </View>

        {/* Stats Mini */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Laporan</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>24j</Text>
            <Text style={styles.statLabel}>Response</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>99%</Text>
            <Text style={styles.statLabel}>Terproses</Text>
          </View>
        </View>

        {/* Features Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚀 Fitur Unggulan</Text>

          {/* Feature Tabs */}
          <View style={styles.featureTabs}>
            {features.map((feature, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.featureTab,
                  activeFeature === index && styles.featureTabActive,
                ]}
                onPress={() => setActiveFeature(index)}
              >
                <Text style={styles.featureTabIcon}>{feature.icon}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Active Feature Detail */}
          <View style={styles.featureDetail}>
            <View
              style={[
                styles.featureIconContainer,
                { backgroundColor: features[activeFeature].color + "20" },
              ]}
            >
              <Text style={styles.featureIcon}>
                {features[activeFeature].icon}
              </Text>
            </View>
            <Text style={styles.featureTitle}>
              {features[activeFeature].title}
            </Text>
            <Text style={styles.featureDesc}>
              {features[activeFeature].desc}
            </Text>
          </View>

          {/* Feature Dots */}
          <View style={styles.dotRow}>
            {features.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeFeature === index && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Benefits List */}
        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🔒</Text>
            <Text style={styles.benefitText}>Privasi data terjamin</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>⚡</Text>
            <Text style={styles.benefitText}>Respon cepat dari admin</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>📊</Text>
            <Text style={styles.benefitText}>Tracking real-time</Text>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#2563EB", "#1D4ED8"]}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>Mulai Sekarang</Text>
            <Text style={styles.buttonArrow}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Register Link */}
        <TouchableOpacity
          style={styles.registerLink}
          onPress={() => router.push("/(auth)/register" as any)}
        >
          <Text style={styles.registerText}>
            Belum punya akun?{" "}
            <Text style={styles.registerHighlight}>Daftar di sini</Text>
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>
          Dibangun dengan React Native Expo
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",
  },

  // Header
  headerSection: {
    alignItems: "center",
    marginBottom: 30,
  },

  logoContainer: {
    marginBottom: 20,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },

  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  logoEmoji: {
    fontSize: 44,
  },

  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -1,
    marginBottom: 12,
  },

  badge: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },

  badgeText: {
    color: "#93C5FD",
    fontSize: 13,
    fontWeight: "600",
  },

  subtitle: {
    textAlign: "center",
    color: "#CBD5E1",
    fontSize: 16,
    lineHeight: 26,
    paddingHorizontal: 10,
  },

  highlight: {
    color: "#60A5FA",
    fontWeight: "700",
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 28,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },

  statItem: {
    flex: 1,
    alignItems: "center",
  },

  statNumber: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  statLabel: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 4,
  },

  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  // Features Card
  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
  },

  cardTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },

  // Feature Tabs
  featureTabs: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginBottom: 20,
  },

  featureTab: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },

  featureTabActive: {
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.5)",
  },

  featureTabIcon: {
    fontSize: 20,
  },

  // Feature Detail
  featureDetail: {
    alignItems: "center",
    paddingVertical: 10,
  },

  featureIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  featureIcon: {
    fontSize: 30,
  },

  featureTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },

  featureDesc: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },

  // Dots
  dotRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
  },

  dotActive: {
    backgroundColor: "#3B82F6",
    width: 20,
  },

  // Benefits
  benefitsList: {
    width: "100%",
    marginBottom: 28,
    gap: 12,
  },

  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    padding: 14,
    borderRadius: 12,
    gap: 12,
  },

  benefitIcon: {
    fontSize: 20,
  },

  benefitText: {
    color: "#E2E8F0",
    fontSize: 14,
    fontWeight: "500",
  },

  // Button
  button: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },

  buttonGradient: {
    flexDirection: "row",
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  buttonArrow: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "300",
  },

  // Register Link
  registerLink: {
    marginTop: 20,
    padding: 10,
  },

  registerText: {
    color: "#94A3B8",
    fontSize: 14,
  },

  registerHighlight: {
    color: "#60A5FA",
    fontWeight: "600",
  },

  // Footer
  footer: {
    marginTop: 30,
    color: "#64748B",
    fontSize: 12,
  },
});