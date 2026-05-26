import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput
} from 'react-native';

import * as Linking from 'expo-linking';

import api from '../services/api';

export default function HomeScreen({ navigation, route }) {

  const { user } = route.params;

  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {

    try {

      const response = await api.get('/resources');

      setResources(response.data);

    } catch(error){
      console.log(error);
    }

  };

  const filteredResources = resources.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const openLink = async (url) => {

    if (!url) return;

    await Linking.openURL(url);

  };

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

      <TouchableOpacity
        style={styles.openBtn}
        onPress={() => openLink(item.link)}
      >

        <Text style={styles.openText}>
          Abrir recurso
        </Text>

      </TouchableOpacity>

    </View>

  );

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.welcome}>
          Bienvenida, {user.name}
        </Text>

        {user.role === 'admin' && (
          <TouchableOpacity
            style={styles.adminBtn}
            onPress={() => navigation.navigate('Admin')}
          >

            <Text style={styles.logoutText}>
              Ir a Administrador
            </Text>

          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.navigate('Login')}
        >

          <Text style={styles.logoutText}>
            Cerrar sesión
          </Text>

        </TouchableOpacity>

      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar recurso..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredResources}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 15
  },

  header: {
    marginBottom: 20
  },

  welcome: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },

  adminBtn: {
    backgroundColor: '#444',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10
  },

  logoutBtn: {
    backgroundColor: '#B20710',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center'
  },

  logoutText: {
    color: '#FFF',
    fontWeight: 'bold'
  },

  searchInput: {
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20
  },

  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10
  },

  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold'
  },

  description: {
    color: '#CCC',
    marginTop: 5,
    marginBottom: 15
  },

  openBtn: {
    backgroundColor: '#B20710',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center'
  },

  openText: {
    color: '#FFF',
    fontWeight: 'bold'
  }

});