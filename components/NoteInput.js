import { View, Text, TextInput, Pressable } from "react-native";

export default function NoteInput({ value, onChangeText, onAdd, saving }) {
  return (
    <View className="px-6 py-3 flex-row">
      <TextInput
        className="flex-1 bg-white rounded-xl px-4 py-3 text-base"
        placeholder="Write a new note..."
        value={value}
        onChangeText={onChangeText}
      />
      <Pressable className="bg-green-600 rounded-xl px-5 ml-2 justify-center" onPress={onAdd}>
        <Text className="text-white font-semibold text-base">{saving ? "Adding... ": "Add"}</Text>
      </Pressable>
    </View>
  );
}