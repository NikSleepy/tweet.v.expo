import { useAuthStore } from '@/src/store/auth.store';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const login = () => {
    const token = useAuthStore((state)=> state.token);
    const setToken = useAuthStore((state)=> state.setToken);

    useEffect(()=>{
        if(token != null){
            router.replace("/home");
        }
    },[token])
    
  return (
    <View style={styles.container}>
      <Text style={styles.title}>login</Text>
      <Button title="Login" onPress={() => setToken("token")}/>
    </View>
  )
}

export default login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
});