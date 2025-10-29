import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function Step1({ navigation, route }) {
  const { control, handleSubmit } = useForm({
    defaultValues: route.params?.data || { name: "" },
  });

  const onNext = (data) => {
    navigation.navigate("Step2", { data });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Step 1 - Nome</Text>
      <Controller
        control={control}
        name="name"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      <Button title="Próximo" onPress={handleSubmit(onNext)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 5 },
});