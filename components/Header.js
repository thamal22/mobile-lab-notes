import { View, Text } from "react-native";

export default function Header({ count }) {
  return (
    <View className="px-6 pt-4 pb-2">
      <Text className="text-3xl font-bold text-gray-900">My Notes</Text>
      <Text className="text-gray-500 mt-1">{count} notes</Text>
    </View>
  );
}