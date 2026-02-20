import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    setTimeout(() => {
      const isLoggedIn = true;

      if (isLoggedIn) {
        router.replace("/home");
      } else {
        router.replace("/login");
      }
    }, 1500);
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});