import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { postData } from "../services/api";
import { addPostStyles as styles } from "./stylesheet";

export default function AddPost() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = () => {
        if (!title.trim() || !body.trim()) {
            Alert.alert("Validation Error", "Title and Body cannot be empty.");
            return;
        }

        setLoading(true);
        postData({ title, body, userId: 1 })
            .then((res) => {
                Alert.alert(
                    "Post Created!",
                    `ID: ${res.data.id}\nTitle: ${res.data.title}\nBody: ${res.data.body}`,
                    [{ text: "OK", onPress: () => router.back() }]
                );
            })
            .catch(() => {
                Alert.alert("Error", "Failed to create post. Please try again.");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={styles.inner}>
                <Text style={styles.heading}>Add New Post</Text>

                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter post title"
                    value={title}
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Body</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Enter post body"
                    value={body}
                    onChangeText={setBody}
                    multiline
                    numberOfLines={5}
                    textAlignVertical="top"
                />

                <View style={styles.row}>
                    <Pressable style={styles.cancelButton} onPress={() => router.back()}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </Pressable>
                    <Pressable
                        style={[styles.submitButton, loading && styles.disabled]}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        <Text style={styles.submitText}>
                            {loading ? "Submitting..." : "Submit"}
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

