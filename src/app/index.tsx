import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import { getPosts } from "../services/api";
import { indexStyles as styles } from "./stylesheet";

type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
};

export default function Index() {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        getAllPosts();
    }, []);

    const getAllPosts = () => {
        getPosts().then((res) => {
            if (res.status === 200) {
                setPosts(res.data);
            } else {
                console.log("error");
            }
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.addButtonWrapper}>
                <Button title="Add New Post" onPress={() => router.push("/addPost")} />
            </View>
            <ScrollView style={styles.scrollView}>
                {posts.map((post) => (
                    <View key={post.id} style={styles.postCard}>
                        <Text style={styles.postId}>Post #{post.id}</Text>
                        <Text style={styles.postTitle}>{post.title}</Text>
                        <Text style={styles.postBody} numberOfLines={2}>
                            {post.body}
                        </Text>
                        <Button
                            title="Lihat Detail"
                            onPress={() =>
                                router.push({
                                    pathname: "/postDetail",
                                    params: { id: post.id, userId: post.userId },
                                })
                            }
                        />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

