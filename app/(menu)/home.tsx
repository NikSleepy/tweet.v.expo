import { useAuthStore } from '@/src/store/auth.store';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const home = () => {
    const token = useAuthStore((state)=> state.token);
    const cleanToken = useAuthStore((state)=> state.clearToken);

    useEffect(()=> {
        if(token == null) {
            router.replace("/login")
        }
    },[token])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>home</Text>
      <Button title="Logout" onPress={() => cleanToken()}/>
    </View>
  )
}

export default home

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
