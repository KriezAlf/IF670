import { Link, Stack } from "expo-router";
import { View } from "react-native";

export default function App() {
    return (
      <>
        <Stack.Screen options={{ title: "Welcome" }} />
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Link href="/home">GO TO NAVIGATION LIST</Link>
        </View>
      </>
    );
}