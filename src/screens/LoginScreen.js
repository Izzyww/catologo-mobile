import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { loginAction } from '../store/authSlice';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (!email.includes('@') || password.length < 6) {
      Alert.alert("Erro", "E-mail inválido ou senha muito curta (mín. 6 caracteres)");
      return;
    }
    dispatch(loginAction({ email }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>StoreApp</Text>
      <TextInput placeholder="E-mail" style={styles.input} onChangeText={setEmail} />
      <TextInput placeholder="Senha" style={styles.input} secureTextEntry onChangeText={setPassword} />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 10 },
  logo: { fontSize: 32, textAlign: 'center', marginBottom: 40, fontWeight: 'bold' }
});