import { View, Text } from 'react-native';

interface iProfile {
    name: string;
    age: number | null;
}

const Profile = ({ name, age }: iProfile) => {
    return (
        <View style={{ marginTop: 20 }}>
            <Text>Halo namaku {name || "-"}</Text>
            <Text>Umur: {age !== null ? age : "-"}</Text>
    </View>
    );
};

export default Profile;