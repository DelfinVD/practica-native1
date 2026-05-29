import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

// Desafío completado: Pasamos la prop 'navigation' para poder interactuar con el Stack principal
export default function Profile({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>
      
      <Pressable style={styles.logoutButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.buttonText}>Desloguearse</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1f2937' },
  logoutButton: { backgroundColor: '#ef4444', padding: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '600' }
});