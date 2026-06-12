
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  Platform,
  Image,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  function mostrarMensagem() {
    if (Platform.OS === 'web') {
      alert('Sua música está pronta para tocar!');
    } else {
      Alert.alert('Spotify Clone', 'Aproveite sua playlist!');
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/spotify-logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>Spotify Music</Text>

      <Text style={styles.texto}>
        Milhões de músicas, playlists e podcasts para você ouvir onde estiver.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={mostrarMensagem}
        activeOpacity={0.8}
      >
        <Text style={styles.textoBotao}>Ouvir Agora</Text>
      </TouchableOpacity>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    width: 180,
    height: 180,
    marginBottom: 25,
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },

  texto: {
    fontSize: 17,
    color: '#B3B3B3',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 35,
    maxWidth: 320,
  },

  botao: {
    backgroundColor: '#1DB954',
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 50,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});