import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function Step2({ navigation, route }) {
  const { data } = route.params;
  const { control, handleSubmit } = useForm({
    defaultValues: route.params.data,
  });

  const onNext = (formData) => {
    navigation.navigate("Step3", { data: formData });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Step 2 - Email</Text>
      <Controller
        control={control}
        name="email"
        rules={{ required: true, pattern: /^\S+@\S+$/i }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      <Button title="Voltar" onPress={() => navigation.goBack()} />
      <View style={{ height: 10 }} />
      <Button title="Próximo" onPress={handleSubmit(onNext)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 5 },
});