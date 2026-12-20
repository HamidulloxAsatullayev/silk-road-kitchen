
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Dish = {
  id: number;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
};

const dishes: Dish[] = [
  { id: 1, name: 'Uzbek Plov', description: 'Traditional rice with tender beef, carrots and spices.', price: 45000, emoji: '🍚', category: 'Main' },
  { id: 2, name: 'Lagman', description: 'Hand-pulled noodles with beef and vegetables.', price: 42000, emoji: '🍜', category: 'Main' },
  { id: 3, name: 'Samsa', description: 'Golden pastry filled with seasoned meat.', price: 15000, emoji: '🥟', category: 'Starter' },
  { id: 4, name: 'Manti', description: 'Steamed dumplings with a delicious meat filling.', price: 38000, emoji: '🥟', category: 'Main' },
  { id: 5, name: 'Shashlik', description: 'Grilled and marinated meat skewers.', price: 55000, emoji: '🍢', category: 'Main' },
  { id: 6, name: 'Green Tea', description: 'Freshly brewed traditional green tea.', price: 10000, emoji: '🍵', category: 'Drinks' },
];

type Booking = {
  id: number;
  date: string;
  time: string;
  guests: number;
  items: string[];
  status: string;
};

export default function HomeScreen() {
  const [page, setPage] = useState('menu');
  const [selectedDish, setSelectedDish] = useState<Dish>(dishes[0]);
  const [cart, setCart] = useState<Dish[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [date, setDate] = useState('2026-12-22');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('All');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const money = (amount: number) => amount.toLocaleString('en-US') + ' UZS';

  const addToCart = (dish: Dish) => {
    setCart([...cart, dish]);
    Alert.alert('Added to pre-order', `${dish.name} added successfully.`);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const createBooking = () => {
    if (!name.trim() || !date.trim() || !time.trim()) {
      Alert.alert('Missing information', 'Please enter your name, date and time.');
      return;
    }

    const booking: Booking = {
      id: Date.now(),
      date,
      time,
      guests,
      items: cart.map(item => item.name),
      status: 'Confirmed',
    };

    setBookings([booking, ...bookings]);
    setConfirmedBooking(booking);
    setPage('confirmed');
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const Header = () => (
    <View style={styles.header}>
      <Text style={styles.logo}>SILK ROAD</Text>
      <Text style={styles.logoSub}>K I T C H E N</Text>
      <Text style={styles.headerText}>A taste of tradition</Text>
    </View>
  );

  const Button = ({ title, onPress, secondary = false }: {
    title: string;
    onPress: () => void;
    secondary?: boolean;
  }) => (
    <Pressable
      style={[styles.button, secondary && styles.secondaryButton]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>
        {title}
      </Text>
    </Pressable>
  );

  const Nav = () => (
    <View style={styles.nav}>
      <Pressable onPress={() => setPage('menu')}>
        <Text style={styles.navText}>🍽 Menu</Text>
      </Pressable>
      <Pressable onPress={() => setPage('booking')}>
        <Text style={styles.navText}>📅 Book</Text>
      </Pressable>
      <Pressable onPress={() => setPage('cart')}>
        <Text style={styles.navText}>🛒 Pre-order ({cart.length})</Text>
      </Pressable>
      <Pressable onPress={() => setPage('bookings')}>
        <Text style={styles.navText}>📋 My bookings</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <Header />
      <Nav />

      <ScrollView contentContainerStyle={styles.content}>
        {page === 'menu' && (
          <>
            <Text style={styles.heading}>Discover our menu</Text>
            <Text style={styles.muted}>Authentic Central Asian cuisine, prepared with love.</Text>

            <View style={styles.categories}>
              {['All', 'Main', 'Starter', 'Drinks'].map(item => (
                <Pressable
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[styles.category, category === item && styles.activeCategory]}
                >
                  <Text style={[styles.categoryText, category === item && styles.activeCategoryText]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            {dishes.filter(d => category === 'All' || d.category === category).map(dish => (
              <Pressable
                key={dish.id}
                style={styles.dishCard}
                onPress={() => {
                  setSelectedDish(dish);
                  setPage('details');
                }}
              >
                <Text style={styles.dishEmoji}>{dish.emoji}</Text>
                <View style={styles.dishInfo}>
                  <Text style={styles.dishName}>{dish.name}</Text>
                  <Text style={styles.muted}>{dish.description}</Text>
                  <Text style={styles.price}>{money(dish.price)}</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}

            <Button title="Book a table" onPress={() => setPage('booking')} />
          </>
        )}

        {page === 'details' && (
          <>
            <Text style={styles.bigEmoji}>{selectedDish.emoji}</Text>
            <Text style={styles.heading}>{selectedDish.name}</Text>
            <Text style={styles.muted}>{selectedDish.description}</Text>
            <Text style={styles.price}>{money(selectedDish.price)}</Text>
            <Button title="Add to pre-order" onPress={() => addToCart(selectedDish)} />
            <Button title="Back to menu" secondary onPress={() => setPage('menu')} />
          </>
        )}

        {page === 'booking' && (
          <>
            <Text style={styles.heading}>Book a table</Text>
            <Text style={styles.muted}>Reserve your place at Silk Road Kitchen.</Text>

            <Text style={styles.label}>Your name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Reservation date</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              value={date}
              onChangeText={setDate}
            />

            <Text style={styles.label}>Reservation time</Text>
            <TextInput
              style={styles.input}
              placeholder="19:00"
              value={time}
              onChangeText={setTime}
            />

            <Text style={styles.label}>Number of guests</Text>
            <View style={styles.guestRow}>
              <Pressable style={styles.guestButton} onPress={() => setGuests(Math.max(1, guests - 1))}>
                <Text style={styles.guestText}>−</Text>
              </Pressable>
              <Text style={styles.guestCount}>{guests}</Text>
              <Pressable style={styles.guestButton} onPress={() => setGuests(Math.min(12, guests + 1))}>
                <Text style={styles.guestText}>+</Text>
              </Pressable>
            </View>

            <Text style={styles.note}>Availability is simulated for this demonstration.</Text>
            <Button title="Check availability & confirm" onPress={createBooking} />
            <Button title="Back to menu" secondary onPress={() => setPage('menu')} />
          </>
        )}

        {page === 'cart' && (
          <>
            <Text style={styles.heading}>Your pre-order</Text>
            {cart.length === 0 ? (
              <Text style={styles.muted}>Your pre-order is empty. Choose something from our menu!</Text>
            ) : (
              cart.map((item, index) => (
                <View style={styles.cartItem} key={`${item.id}-${index}`}>
                  <Text style={styles.dishName}>{item.emoji} {item.name}</Text>
                  <Text style={styles.price}>{money(item.price)}</Text>
                  <Pressable onPress={() => removeFromCart(index)}>
                    <Text style={styles.remove}>Remove</Text>
                  </Pressable>
                </View>
              ))
            )}
            <Text style={styles.total}>Total: {money(total)}</Text>
            <Button title="Book a table" onPress={() => setPage('booking')} />
            <Button title="Continue browsing" secondary onPress={() => setPage('menu')} />
          </>
        )}

        {page === 'confirmed' && confirmedBooking && (
          <>
            <Text style={styles.bigEmoji}>✅</Text>
            <Text style={styles.heading}>Booking confirmed!</Text>
            <Text style={styles.muted}>Thank you, {name}. Your reservation has been created.</Text>
            <View style={styles.confirmCard}>
              <Text style={styles.dishName}>Reservation details</Text>
              <Text style={styles.detail}>Date: {confirmedBooking.date}</Text>
              <Text style={styles.detail}>Time: {confirmedBooking.time}</Text>
              <Text style={styles.detail}>Guests: {confirmedBooking.guests}</Text>
              <Text style={styles.detail}>Status: {confirmedBooking.status}</Text>
              <Text style={styles.detail}>Pre-order: {confirmedBooking.items.join(', ') || 'None'}</Text>
            </View>
            <Button title="View my bookings" onPress={() => setPage('bookings')} />
            <Button title="Back to menu" secondary onPress={() => setPage('menu')} />
          </>
        )}

        {page === 'bookings' && (
          <>
            <Text style={styles.heading}>My bookings</Text>
            {bookings.length === 0 ? (
              <Text style={styles.muted}>You have no reservations yet.</Text>
            ) : (
              bookings.map(booking => (
                <View style={styles.confirmCard} key={booking.id}>
                  <Text style={styles.dishName}>Reservation #{booking.id.toString().slice(-5)}</Text>
                  <Text style={styles.detail}>Date: {booking.date}</Text>
                  <Text style={styles.detail}>Time: {booking.time}</Text>
                  <Text style={styles.detail}>Guests: {booking.guests}</Text>
                  <Text style={styles.detail}>Status: {booking.status}</Text>
                  <Text style={styles.detail}>Pre-order: {booking.items.join(', ') || 'None'}</Text>
                </View>
              ))
            )}
            <Button title="Make another booking" onPress={() => setPage('booking')} />
            <Button title="Back to menu" secondary onPress={() => setPage('menu')} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F4EA' },
  header: {
    backgroundColor: '#173D35',
    paddingVertical: 18,
    alignItems: 'center',
  },
  logo: { color: '#E8C477', fontSize: 27, fontWeight: 'bold', letterSpacing: 4 },
  logoSub: { color: '#FFFFFF', fontSize: 12, marginTop: 3 },
  headerText: { color: '#E8C477', marginTop: 7, fontStyle: 'italic' },
  nav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    backgroundColor: '#245348',
    paddingVertical: 13,
    gap: 12,
  },
  navText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  content: { padding: 20, paddingBottom: 45 },
  heading: { fontSize: 26, fontWeight: 'bold', color: '#173D35', marginBottom: 9 },
  muted: { color: '#77736B', fontSize: 14, lineHeight: 21, marginBottom: 12 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 12 },
  category: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 20, backgroundColor: '#E9E2D4' },
  activeCategory: { backgroundColor: '#245348' },
  categoryText: { color: '#333333', fontWeight: '600' },
  activeCategoryText: { color: '#FFFFFF' },
  dishCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E9E2D4',
  },
  dishEmoji: { fontSize: 35, marginRight: 13 },
  dishInfo: { flex: 1 },
  dishName: { color: '#173D35', fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  price: { color: '#B17B2D', fontWeight: 'bold', marginTop: 7 },
  arrow: { fontSize: 28, color: '#B17B2D' },
  bigEmoji: { fontSize: 65, textAlign: 'center', marginVertical: 20 },
  button: {
    backgroundColor: '#B17B2D',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#E9E2D4' },
  secondaryButtonText: { color: '#173D35' },
  label: { color: '#173D35', fontWeight: 'bold', marginTop: 15, marginBottom: 7 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8D0C1',
    padding: 13,
    borderRadius: 10,
    fontSize: 15,
  },
  guestRow: { flexDirection: 'row', alignItems: 'center', gap: 22, marginTop: 10 },
  guestButton: { backgroundColor: '#245348', width: 42, height: 42, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  guestText: { color: '#FFFFFF', fontSize: 24 },
  guestCount: { fontSize: 20, fontWeight: 'bold', color: '#173D35' },
  note: { color: '#9B6B2D', marginTop: 15, fontSize: 12 },
  cartItem: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, marginBottom: 10 },
  remove: { color: '#B5473C', marginTop: 7, fontWeight: '600' },
  total: { fontSize: 20, color: '#173D35', fontWeight: 'bold', marginVertical: 18 },
  confirmCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 14, marginVertical: 15, borderWidth: 1, borderColor: '#E9E2D4' },
  detail: { color: '#555047', marginTop: 9, lineHeight: 20 },
});
