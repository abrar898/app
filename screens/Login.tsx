import React, { useState } from "react";
import { View, TouchableOpacity, Text } from "react-native";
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

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const onLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.post<{
        data: { token: string; user: User };
      }>("/auth/login", { email, password });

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
      <Text className="text-3xl font-bold mb-6">Solveza</Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        className="mb-3"
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="mb-3"
      />

      {error ? <Text className="text-red-600 mb-2">{error}</Text> : null}

      <Button mode="contained" loading={loading} onPress={onLogin}>
        Login
      </Button>

      <TouchableOpacity
        className="mt-4"
        onPress={() => navigation.navigate("Register")}
      >
        <Text className="text-center">
          No account? <Text className="text-blue-600">Register</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
