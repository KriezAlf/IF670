import { Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Avatar, Card } from "react-native-paper";
import userData from "../data.json";
import styles from "./AppStyles";

export default function App() {
  return (
    <>
    {/* Screen Name */}
    <Stack.Screen options={{ title: "User List" }} />
    
<ScrollView contentContainerStyle={styles.container}>
        {userData.map((user, index) => (
          <Card key={index} style={styles.card} mode="elevated">
            <Card.Title
              title={user.name}
              titleVariant="titleMedium"
              subtitle={user.email}
              subtitleVariant="bodyMedium"
              left={(props) => (
                <Avatar.Image 
                  {...props} 
                  source={{ uri: user.photo_url }} 
                  size={50} 
                />
              )}
            />
          </Card>
        ))}
      </ScrollView>
    </>
  );
}