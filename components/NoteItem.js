import React from "react";
import { View, Text, Pressable } from "react-native";

export default function NoteItem({ title, done, onPress, onLongPress }) {
  return (
    <Pressable onPress={onPress} onLongPress={onLongPress}>
      <View className="bg-white p-4 rounded-lg mb-3 flex-row items-center">
        <View
  className={`w-3 h-3 rounded-full mr-3 border ${
    done ? "bg-green-500 border-green-500" : "bg-white border-gray-300"
  }`}
/>
        <Text
          className={`text-base ${
            done ? "text-gray-400 line-through" : "text-gray-800"
          }`}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}