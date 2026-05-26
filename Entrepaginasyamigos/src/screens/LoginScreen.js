import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import api from '../services/api';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {

    if(email === '' || password === ''){
      Alert.alert(
        'Error',
        'Completa todos los campos'
      );
      return;
    }

    try {

      const response = await api.get('/users');

      const users = response.data;

      const userFound = users.find(
        user =>
          user.email === email &&
          user.password === password
      );

      if(!userFound){

        Alert.alert(
          'Error',
          'Credenciales incorrectas'
        );

        return;

      }

      Alert.alert(
        'Bienvenido',
        userFound.name
      );

      if(userFound.role === 'teacher'){

        navigation.navigate(
          'Admin'
        );

      } else {

        navigation.navigate(
          'Home',
          { user: userFound }
        );

      }

    } catch(error){

      Alert.alert(
        'Error',
        'No se pudo iniciar sesión'
      );

    }

  };

  return (

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >

      <View style={styles.inner}>

        <Text style={styles.logo}>
          Sistema Recursos
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Correo"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.btnLogin}
          onPress={handleLogin}
        >

          <Text style={styles.btnText}>
            INICIAR SESIÓN
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Registro')}
          style={{ marginTop: 25 }}
        >

          <Text style={styles.linkText}>
            ¿No tienes cuenta?
            <Text style={{color:'#B20710', fontWeight:'bold'}}>
              {' '}Regístrate
            </Text>
          </Text>

        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212'
  },

  inner: {
    flex: 1,
    justifyContent: 'center',
    padding: 30
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 40
  },

  input: {
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15
  },

  btnLogin: {
    backgroundColor: '#B20710',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  },

  btnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },

  linkText: {
    color: '#AAA',
    textAlign: 'center'
  }

});