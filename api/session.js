import AsyncStorage from "@react-native-async-storage/async-storage";

let token = null;

export function getToken() {
  return token;
}

export async function loadSession() {
  token = await AsyncStorage.getItem("token");
  return token;
}

export async function saveSession(newToken) {
  token = newToken;
  await AsyncStorage.setItem("token", newToken);
}

export async function clearSession() {
  token = null;
  await AsyncStorage.removeItem("token");
}
