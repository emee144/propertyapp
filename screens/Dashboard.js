import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { supabase } from './lib/supabase';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };

    const fetchProperties = async () => {
      const { data, error } = await supabase.from('properties').select('*');
      if (!error) setProperties(data);
    };

    fetchUser();
    fetchProperties().finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const renderProperty = ({ item }) => (
    <View style={styles.propertyCard}>
      <Text style={styles.propertyTitle}>{item.title}</Text>
      <Text style={styles.propertyDesc}>{item.description}</Text>
      <Text style={styles.propertyPrice}>${item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {user && <Text style={styles.welcome}>Welcome, {user.email}</Text>}

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Available Properties</Text>

      {loading ? (
        <Text style={styles.loading}>Loading...</Text>
      ) : (
        <FlatList
          data={properties}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProperty}
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 20 },
  welcome: { color: '#fff', fontSize: 20, marginBottom: 10 },
  logoutBtn: { backgroundColor: '#1E90FF', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  loading: { color: '#fff', textAlign: 'center', marginTop: 20 },
  propertyCard: { backgroundColor: '#222', padding: 15, borderRadius: 10, marginBottom: 10 },
  propertyTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  propertyDesc: { color: '#ccc', marginVertical: 5 },
  propertyPrice: { color: '#1E90FF', fontWeight: 'bold' },
});
