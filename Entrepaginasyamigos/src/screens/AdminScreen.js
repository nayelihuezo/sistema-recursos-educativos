import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
  SafeAreaView
} from 'react-native';

import api from '../services/api';

export default function AdminScreen() {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [link, setLink] = useState('');

  const [resources, setResources] = useState([]);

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

  const addResource = async () => {

    if(
      title === '' ||
      description === '' ||
      image === '' ||
      link === ''
    ){
      Alert.alert(
        'Error',
        'Completa todos los campos'
      );
      return;
    }

    try {

      await api.post('/resources', {
        title,
        description,
        image,
        link
      });

      Alert.alert(
        'Éxito',
        'Recurso agregado'
      );

      setTitle('');
      setDescription('');
      setImage('');
      setLink('');

      loadResources();

    } catch(error){

      Alert.alert(
        'Error',
        'No se pudo agregar'
      );

    }

  };

  const deleteResource = async (id) => {

    try {

      await api.delete(`/resources/${id}`);

      Alert.alert(
        'Eliminado',
        'Recurso eliminado'
      );

      loadResources();

    } catch(error){

      Alert.alert(
        'Error',
        'No se pudo eliminar'
      );

    }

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
        style={styles.deleteBtn}
        onPress={() => deleteResource(item.id)}
      >

        <Text style={styles.deleteText}>
          Eliminar
        </Text>

      </TouchableOpacity>

    </View>

  );

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.header}>
        Panel Administrador
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Descripción"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="URL Imagen"
        placeholderTextColor="#888"
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        style={styles.input}
        placeholder="Link del recurso"
        placeholderTextColor="#888"
        value={link}
        onChangeText={setLink}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={addResource}
      >

        <Text style={styles.addText}>
          Agregar recurso
        </Text>

      </TouchableOpacity>

      <FlatList
        data={resources}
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
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  input: {
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10
  },

  addBtn: {
    backgroundColor: '#B20710',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },

  addText: {
    color: '#FFF',
    fontWeight: 'bold'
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
    borderRadius: 10
  },

  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10
  },

  description: {
    color: '#CCC',
    marginTop: 5
  },

  deleteBtn: {
    backgroundColor: '#FF4444',
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center'
  },

  deleteText: {
    color: '#FFF',
    fontWeight: 'bold'
  }

});