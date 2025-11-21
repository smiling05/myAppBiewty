import React, { useState, useMemo } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'

const Explore = () => {
  // 🧁 จำนวนสินค้าแต่ละเมนู
  const [counts, setCounts] = useState({
    croissant: 0,
    chocolateRoll: 0,
    butterBread: 0,
    garlicBread: 0,
  })

  // 💰 ราคาของแต่ละเมนู
  const prices = {
    croissant: 55,
    chocolateRoll: 60,
    butterBread: 40,
    garlicBread: 50,
  }

  // 🧮 รวมราคาทั้งหมด
  const total = useMemo(() => {
    return Object.keys(counts).reduce((sum, key) => sum + counts[key] * prices[key], 0)
  }, [counts])

  const handleAdd = (key) => setCounts({ ...counts, [key]: counts[key] + 1 })
  const handleRemove = (key) => {
    if (counts[key] > 0) setCounts({ ...counts, [key]: counts[key] - 1 })
  }

  const handleOrder = () => {
    alert(`ขอบคุณที่สั่งซื้อ 💕\nยอดรวมทั้งหมด ${total} บาท`)
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>🍰 Sweet Bakery</Text>
          <Text style={styles.subtitle}>เมนูน่ารัก อบอุ่น หอมจากเตา</Text>
        </View>

        <View style={styles.menuContainer}>
          {/* 🥐 Croissant */}
          <MenuItem
            image={require('../../assets/images/croissant.png')}
            name="Croissant"
            description="ครัวซองต์เนยสด หอมกรุ่นจากเตา"
            price={prices.croissant}
            count={counts.croissant}
            onAdd={() => handleAdd('croissant')}
            onRemove={() => handleRemove('croissant')}
          />

          {/* 🍫 Chocolate Roll */}
          <MenuItem
            image={require('../../assets/images/chocolate-roll.jpg')}
            name="Chocolate Roll"
            description="โรลช็อกโกแลตเข้มข้น หวานนุ่มละมุน"
            price={prices.chocolateRoll}
            count={counts.chocolateRoll}
            onAdd={() => handleAdd('chocolateRoll')}
            onRemove={() => handleRemove('chocolateRoll')}
          />

          {/* 🍞 Butter Bread */}
          <MenuItem
            image={require('../../assets/images/butter-bread.png')}
            name="Butter Bread"
            description="ขนมปังเนยนุ่ม หอมหวานกำลังดี"
            price={prices.butterBread}
            count={counts.butterBread}
            onAdd={() => handleAdd('butterBread')}
            onRemove={() => handleRemove('butterBread')}
          />

          {/* 🧄 Garlic Bread */}
          <MenuItem
            image={require('../../assets/images/garlic-bread.png')}
            name="Garlic Bread"
            description="ขนมปังอบเนยกระเทียมหอมๆ กรอบนอกนุ่มใน"
            price={prices.garlicBread}
            count={counts.garlicBread}
            onAdd={() => handleAdd('garlicBread')}
            onRemove={() => handleRemove('garlicBread')}
          />
        </View>
      </ScrollView>

      {/* 🛍 ปุ่มสั่งซื้อ */}
      <View style={styles.orderContainer}>
        <Text style={styles.totalText}>ยอดรวมทั้งหมด: ฿{total}</Text>
        <TouchableOpacity
          style={[styles.orderButton, total === 0 && styles.orderButtonDisabled]}
          onPress={handleOrder}
          disabled={total === 0}
        >
          <Text style={styles.orderButtonText}>
            {total === 0 ? 'เลือกเมนูก่อนนะ 🍞' : 'สั่งซื้อเลย 💕'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

// 🍪 Component ย่อยสำหรับแต่ละเมนู
const MenuItem = ({ image, name, description, price, count, onAdd, onRemove }) => (
  <View style={styles.menuCard}>
    <Image source={image} style={styles.image} />
    <View style={styles.infoContainer}>
      <Text style={styles.itemName}>{name}</Text>
      <Text style={styles.itemDescription}>{description}</Text>
      <Text style={styles.itemPrice}>฿{price}</Text>
      <View style={styles.counterContainer}>
        <TouchableOpacity style={styles.counterButton} onPress={onRemove}>
          <Text style={styles.counterText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.counterNumber}>{count}</Text>
        <TouchableOpacity style={styles.counterButton} onPress={onAdd}>
          <Text style={styles.counterText}>＋</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
)

export default Explore

// 🌷 สไตล์
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#FFF9F5',
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 50,
    backgroundColor: '#FCE4D6',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#6D4C41',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#8D6E63',
    opacity: 0.8,
  },
  menuContainer: {
    padding: 20,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 15,
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#5D4037',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13,
    color: '#8D6E63',
    marginBottom: 6,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#D7A86E',
    marginBottom: 8,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    backgroundColor: '#FCE4D6',
    borderRadius: 20,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 18,
    color: '#6D4C41',
  },
  counterNumber: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#5D4037',
  },
  orderContainer: {
    backgroundColor: '#FFF9F5',
    borderTopWidth: 1,
    borderColor: '#E0CFC4',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalText: {
    fontSize: 16,
    color: '#5D4037',
    marginBottom: 10,
    fontWeight: '500',
  },
  orderButton: {
    backgroundColor: '#F4C7AB',
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  orderButtonDisabled: {
    backgroundColor: '#E0CFC4',
  },
  orderButtonText: {
    color: '#5D4037',
    fontSize: 16,
    fontWeight: '700',
  },
})
