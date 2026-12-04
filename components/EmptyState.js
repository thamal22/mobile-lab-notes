import { View, Text } from "react-native";

export default function EmptyState() {
  return (
    <View className="items-center mt-16">
      <Text className="text-lg font-semibold text-gray-700">
        No notes yet
      </Text>
      <Text className="text-gray-500 mt-1">
        Write your first note above.
      </Text>
    </View>
  );
}