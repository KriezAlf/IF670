import { StyleSheet } from "react-native";

export const indexStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    addButtonWrapper: {
        margin: 16,
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 16,
    },
    postCard: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 14,
        marginBottom: 12,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    postId: {
        fontSize: 12,
        color: "#6b7280",
        marginBottom: 4,
    },
    postTitle: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 4,
        color: "#111827",
    },
    postBody: {
        fontSize: 13,
        color: "#6b7280",
        marginBottom: 8,
    },
});

export const addPostStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    inner: {
        padding: 20,
        flexGrow: 1,
    },
    heading: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 6,
    },
    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        fontSize: 15,
        color: "#111827",
        marginBottom: 18,
    },
    textArea: {
        minHeight: 120,
    },
    row: {
        flexDirection: "row",
        gap: 12,
        marginTop: 8,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: "#e5e7eb",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
    },
    cancelText: {
        color: "#374151",
        fontWeight: "600",
        fontSize: 15,
    },
    submitButton: {
        flex: 1,
        backgroundColor: "#3b82f6",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
    },
    submitText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 15,
    },
    disabled: {
        opacity: 0.6,
    },
});

export const postDetailStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    content: {
        padding: 16,
        paddingBottom: 32,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    postTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 8,
        textAlign: "center",
    },
    postBody: {
        fontSize: 14,
        color: "#4b5563",
        textAlign: "center",
        lineHeight: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 8,
    },
    infoText: {
        fontSize: 14,
        color: "#374151",
        marginBottom: 4,
    },
    commentsSection: {
        marginTop: 4,
    },
    commentCard: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 14,
        marginBottom: 10,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    commentName: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 2,
    },
    commentEmail: {
        fontSize: 12,
        color: "#3b82f6",
        marginBottom: 6,
    },
    commentBody: {
        fontSize: 13,
        color: "#6b7280",
        lineHeight: 18,
    },
});
