import { StyleSheet, Text, View } from "react-native";

export default function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Maps & Geolocation is not supported on web.</Text>
            <Text style={styles.sub}>Run on Android or iOS instead.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fb",
    },
    text: {
        fontSize: 18,
        fontWeight: "600",
        color: "#1f2937",
        textAlign: "center",
    },
    sub: {
        marginTop: 8,
        fontSize: 14,
        color: "#6b7280",
    },
});
