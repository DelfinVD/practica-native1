import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function Login({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulario de Login</Text>
      
      <Pressable style={[styles.button, { backgroundColor: '#10b981' }]} onPress={() => navigation.navigate('HomeMenu')}>
        <Text style={styles.buttonText}>Entrar en la app</Text>
      </Pressable>

      <Pressable style={[styles.button, { backgroundColor: '#9ca3af', marginTop: 15 }]} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.buttonText}>¿No tienes cuenta? Ir al Registro</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1f2937' },
  button: { padding: 12, borderRadius: 8, width: '60%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});