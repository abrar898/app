import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { Button, Card } from "react-native-paper";
// import API from "../lib/api";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

// Define types for your data
interface User {
  _id: string;
  username: string;
  email?: string;
  // Add other fields you expect from the backend
}

interface Notification {
  _id: string;
  message: string;
  createdAt: string;
}

// Adjust the navigation param type according to your navigator
type RootStackParamList = {
  Dashboard: { user?: User };
  // Add other routes here
};

type Props = NativeStackScreenProps<RootStackParamList, "Dashboard">;

export default function DashboardScreen({ route, navigation }: Props) {
  const [me, setMe] = useState<User | undefined>(route.params?.user);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/users/me");
        setMe(data.data as User);
      } catch {
        // Handle error silently for now
      }
      try {
        const { data } = await API.get("/notifications"); // once you add the route
        setNotifications((data.data as Notification[]) || []);
      } catch {
        // Handle error silently for now
      }
    })();
  }, []);

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-2">Welcome, {me?.username}</Text>

      <View className="flex-row gap-2 mb-4">
        <Button mode="contained" onPress={() => {}}>
          Book Slot
        </Button>
        <Button mode="outlined" onPress={() => {}}>
          New Task
        </Button>
      </View>

      <Text className="text-xl font-semibold mb-2">Notifications</Text>
      <FlatList
        data={notifications}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 8 }}>
            <Card.Title
              title={item.message}
              subtitle={new Date(item.createdAt).toLocaleString()}
            />
          </Card>
        )}
        ListEmptyComponent={<Text>No notifications yet.</Text>}
      />
    </View>
  );
}
