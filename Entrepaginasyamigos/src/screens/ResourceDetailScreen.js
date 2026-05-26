import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView
} from 'react-native';

export default function ResourceDetailScreen({ route }) {

  const { resource } = route.params;

  return (

    <ScrollView style={styles.container}>

      <Image
        source={{ uri: resource.image }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.title}>
          {resource.title}
        </Text>

        <Text style={styles.type}>
          Tipo: {resource.type}
        </Text>

        <Text style={styles.rating}>
          ⭐ {resource.rating}
        </Text>

        <Text style={styles.description}>
          {resource.description}
        </Text>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212'
  },

  image: {
    width: '100%',
    height: 300
  },

  content: {
    padding: 20
  },

  title: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15
  },

  type: {
    color: '#B20710',
    fontSize: 18,
    marginBottom: 10
  },

  rating: {
    color: '#FFD700',
    fontSize: 18,
    marginBottom: 20
  },

  description: {
    color: '#DDD',
    fontSize: 18,
    lineHeight: 28
  }

});