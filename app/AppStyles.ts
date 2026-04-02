import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F2F4F7",
        gap: 20,
        padding: 24,
    },
    containerList: {
        flexGrow: 1,
        alignItems: "center",
        backgroundColor: "#F2F4F7",
        gap: 20,
        padding: 24,
    },
    cardWrapper: {
        width: "100%",
        maxWidth: 480,
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1a1a2e",
        marginBottom: 8,
        letterSpacing: 0.3,
    },
    button: {
        borderRadius: 12,
        width: 280,
    },
    buttonContent: {
        paddingVertical: 6,
    },
    avatar: {
        width: "100%",
        height: "100%",
        borderRadius: 999,
    },
    boldText: {
        fontWeight: "bold",
    },
    card: {
        borderRadius: 16,
        backgroundColor: "#1C1C2E",
        elevation: 3,
    },
    cardContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        paddingVertical: 10,
    },
    textBlock: {
        flex: 1,
    },
    name: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 15,
    },
    email: {
        color: "#9E9EBE",
        marginTop: 2,
    },
    chevron: {
        fontSize: 26,
        color: "#555577",
    },
    containerProfile: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F2F4F7",
        padding: 24,
    },
    cardProfile: {
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 32,
        alignItems: "center",
        width: "100%",
        maxWidth: 480,
        elevation: 3,
        gap: 8,
    },
    avatarProfile: {
        marginBottom: 8,
    },
    nameProfile: {
        fontWeight: "700",
        color: "#1C1C2E",
        fontSize: 18,
        textAlign: "center",
    },
    emailProfile: {
        color: "#6B6B8A",
        textAlign: "center",
    },
    divider: {
        height: 1,
        backgroundColor: "#E8E8F0",
        width: "100%",
        marginVertical: 8,
    },
    link: {
        color: "#4F6AFF",
        fontWeight: "600",
        fontSize: 15,
    },
});

export default styles;