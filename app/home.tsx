import { Link } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";
import styles from "./AppStyles";

export default function home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Navigation List</Text>
            <Link href="/email" push asChild>
                <Button mode="contained" style={styles.button} contentStyle={styles.buttonContent}>
                    Go to Email Screen
                </Button>
            </Link>
            <Link href="/userList" push asChild>
                <Button mode="contained" style={styles.button} contentStyle={styles.buttonContent}>
                    Go to User List Page
                </Button>
            </Link>
        </View>
    );
}