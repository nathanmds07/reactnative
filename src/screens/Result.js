import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Result({ route, navigation }) {
  const { data } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dados enviados:</Text>
      <Text style={styles.text}>Nome: {data.name}</Text>
      <Text style={styles.text}>Email: {data.email}</Text>
      <Text style={styles.text}>Idade: {data.age}</Text>
      <Button title="Reiniciar" onPress={() => navigation.navigate("Step1")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 10 },
});