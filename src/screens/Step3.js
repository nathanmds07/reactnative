import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function Step3({ navigation, route }) {
  const { data } = route.params;
  const { control, handleSubmit } = useForm({
    defaultValues: route.params.data,
  });

  const onSubmit = (formData) => {
    navigation.navigate("Result", { data: formData });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Step 3 - Idade</Text>
      <Controller
        control={control}
        name="age"
        rules={{ required: true, min: 1 }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Digite sua idade"
            keyboardType="numeric"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      <Button title="Voltar" onPress={() => navigation.goBack()} />
      <View style={{ height: 10 }} />
      <Button title="Enviar" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 5 },
});