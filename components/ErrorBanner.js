import { View, Text, Pressable } from "react-native";

export default function ErrorBanner({ message, onRetry }) {
  return (
    <View className="mx-6 mb-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
      <Text className="text-red-700">{message}</Text>
      <Pressable className="mt-2 self-start bg-red-600 rounded-lg px-3 py-1" onPress={onRetry}>
        <Text className="text-white font-semibold">Try again</Text>
      </Pressable>
    </View>
  );
}