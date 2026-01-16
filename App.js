import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';

export default function App() {
  // Estados para manejar los datos de la API y la carga
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Función para consumir la API de Rick and Morty
  const fetchCharacters = async () => {
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character');
      const data = await response.json();
      setCharacters(data.results);
      setLoading(false);
    } catch (error) {
      console.error("Error al obtener personajes:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  // Renderizado de cada tarjeta de personaje
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.status}>🟢 {item.status} - {item.species}</Text>
        <Text style={styles.locationLabel}>Last known location:</Text>
        <Text style={styles.locationName}>{item.location.name}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#00ff00" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Rick and Morty Characters</Text>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#24282f' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginVertical: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#24282f' },
  card: { backgroundColor: '#3c3e44', borderRadius: 10, margin: 10, flexDirection: 'row', overflow: 'hidden' },
  image: { width: 150, height: 150 },
  info: { padding: 15, flex: 1 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  status: { color: '#fff', fontSize: 14, marginVertical: 5 },
  locationLabel: { color: 'gray', fontSize: 12, marginTop: 10 },
  locationName: { color: '#fff', fontSize: 14 },
});