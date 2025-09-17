import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="font-bold my-10 font-rubik text-3xl">Home Screen</Text>
      <Link href="/sign-in">Go to Sign In</Link>
      <Link href="/explore">Go to Explore</Link>
      <Link href="/profile">Go to Profile</Link>
      <Link href="/properties/1">Go to Property</Link>
    </View>
  );
}
