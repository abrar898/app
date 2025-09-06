import React, { useState } from "react";
import { View, Text } from "react-native";
import { TextInput, Button } from "react-native-paper";
import API, { setToken } from "../lib/api";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

// Define your User type
interface User {
  _id: string;
  username: string;
  email: string;
}

// Define navigation stack params
type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Dashboard: { user: User };
};

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [form, setForm] = useState<{ username: string; email: string; password: string }>({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const onSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.post<{
        data: { token: string; user: User };
      }>("/auth/register", form);

      setToken(data.data.token);
      navigation.replace("Dashboard", { user: data.data.user });
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-3xl font-bold mb-6">Create account</Text>

      <TextInput
        label="Username"
        value={form.username}
        onChangeText={(v) => setForm({ ...form, username: v })}
        className="mb-3"
      />
      <TextInput
        label="Email"
        value={form.email}
        onChangeText={(v) => setForm({ ...form, email: v })}
        className="mb-3"
      />
      <TextInput
        label="Password"
        value={form.password}
        onChangeText={(v) => setForm({ ...form, password: v })}
        secureTextEntry
        className="mb-3"
      />

      {error ? <Text className="text-red-600 mb-2">{error}</Text> : null}

      <Button mode="contained" loading={loading} onPress={onSubmit}>
        Register
      </Button>
    </View>
  );
}
