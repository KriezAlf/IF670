import { Link, Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Avatar, Text } from "react-native-paper";
import styles from "./AppStyles";

export default function Profile() {
    const { name, email, photo_url } = useLocalSearchParams<{ name: string; email: string; photo_url: string }>();

    return (
        <>
            <Stack.Screen options={{ title: "profile" }} />
            <View style={styles.containerProfile}>
                <View style={styles.cardProfile}>
                    <Avatar.Image source={{ uri: photo_url }} size={90} style={styles.avatarProfile} />
                    <Text variant="titleLarge" style={styles.nameProfile}>{name}'s Profile</Text>
                    <Text variant="bodyMedium" style={styles.emailProfile}>{email}</Text>
                    <View style={styles.divider} />
                    <Link href="/home" style={styles.link}>Go to Home Screen</Link>
                </View>
            </View>
        </>
    );
}
