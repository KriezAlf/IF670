import { StyleSheet, Text, TextInput, View } from "react-native";

interface CustomProps {
    input: string;
    onChange: (val: string) => void;
}

export const CustomTextInput = ({ input, onChange }: CustomProps) => {
    console.log(input);
    return (
        <View>
            <Text>Name</Text>
            <TextInput
                placeholder="Input your name"
                style={styles.textInput}
                onChangeText={onChange}
            />
        </View>
    );
};

export const NIMInput = ({ input, onChange }: CustomProps) => {
    console.log(input);
    return (
        <View style={{ width: 200 }}>
            <Text>NIM</Text>
            <TextInput
                placeholder="Input your NIM/Student ID"
                style={styles.textInput}
                onChangeText={onChange}
                keyboardType="numeric"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    textInput: {
        borderColor: "black",
        borderWidth: 1,
        padding: 10,
        borderRadius: 8,
    },
});