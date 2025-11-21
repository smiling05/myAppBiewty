import React from 'react'
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router' // 👈 ใช้ router จาก expo-router
import bgCoffee from '@/assets/images/Bakery3.jpg'

const Index = () => {
  const router = useRouter() // ✅ ใช้ router.navigate() เพื่อเปลี่ยนหน้า

  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgCoffee}
        style={styles.image}
        blurRadius={2.5}
      >
        <View style={styles.overlay} />

        {/* 🍞 ชื่อร้าน */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Sawasdee Bakery</Text>
          <Text style={styles.subtitle}>อบอุ่น หอมกรุ่นจากเตา 🧁</Text>
        </View>

        {/* 🍰 ปุ่มเข้าเมนู */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/(tabs)/explore')} // 👈 ไปหน้า explore
        >
          <Text style={styles.buttonText}>ดูเมนูเบเกอรี่ 🍩</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  )
}

export default Index

// 🎨 สไตล์
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#FFF9F5',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: 18,
    color: '#FCE4D6',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#F4C7AB',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#5D4037',
  },
})
