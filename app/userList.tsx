import { router, Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";
import userData from "../data.json";
import styles from "./AppStyles";

export default function UserList() {
    return (
        <>
            <Stack.Screen options={{ title: "userList" }} />
            <ScrollView contentContainerStyle={styles.containerList}>
                {userData.map((user, index) => (
                    <Animated.View
                        key={index}
                        entering={FadeInDown.delay(index * 100).duration(300)}
                        style={styles.cardWrapper}
                    >
                    <Card
                        key={index}
                        style={styles.card}
                        onPress={() =>
                            router.push({
                                pathname: "/profile",
                                params: { name: user.name, email: user.email, photo_url: user.photo_url },
                            })
                        }
                    >
                        <Card.Content style={styles.cardContent}>
                            <Avatar.Image source={{ uri: user.photo_url }} size={56} />
                            <View style={styles.textBlock}>
                                <Text variant="titleMedium" style={styles.name}>{user.name}</Text>
                                <Text variant="bodySmall" style={styles.email}>{user.email}</Text>
                            </View>
                            <Text style={styles.chevron}>›</Text>
                        </Card.Content>
                    </Card>
                </Animated.View>
                ))}
            </ScrollView>
        </>
    );
}