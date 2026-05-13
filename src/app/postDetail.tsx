import { getPostComments, getPostDetail, getUserDetail } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { postDetailStyles as styles } from "./stylesheet";

type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
};

type User = {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
};

type Comment = {
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
};

export default function PostDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { userId } = useLocalSearchParams<{ userId: string }>();

    const [user, setUser] = useState<User | null>(null);
    const [post, setPost] = useState<Post | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        if (id) {
            getPostDetailData();
            getComments();
        }
        if (userId) {
            getUserData();
        }
    }, []);

    const getUserData = () => {
        getUserDetail(Number(userId)).then((res) => {
            if (res.status === 200) {
                setUser(res.data);
            } else {
                console.log("error");
            }
        });
    };

    const getPostDetailData = () => {
        getPostDetail(Number(id)).then((res) => {
            if (res.status === 200) {
                setPost(res.data);
            } else {
                console.log("error");
            }
        });
    };

    const getComments = () => {
        getPostComments(Number(id)).then((res) => {
            if (res.status === 200) {
                setComments(res.data);
            } else {
                console.log("error");
            }
        });
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.card}>
                <Text style={styles.postTitle}>{post?.title}</Text>
                <Text style={styles.postBody}>{post?.body}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Post Created By</Text>
                <Text style={styles.infoText}>Name: {user?.name}</Text>
                <Text style={styles.infoText}>Email: {user?.email}</Text>
            </View>

            <View style={styles.commentsSection}>
                <Text style={styles.sectionTitle}>
                    Comments ({comments.length})
                </Text>
                {comments.map((comment) => (
                    <View key={comment.id} style={styles.commentCard}>
                        <Text style={styles.commentName}>{comment.name}</Text>
                        <Text style={styles.commentEmail}>{comment.email}</Text>
                        <Text style={styles.commentBody}>{comment.body}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

