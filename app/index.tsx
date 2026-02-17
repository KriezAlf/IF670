import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const people = [
    {
      name: "Ignatius Steven",
      id: "00000070642",
      image: require("../assets/images/person1.jpeg"),
    },
    {
      name: "Farrelius Kevin",
      id: "00000081783",
      image: require("../assets/images/person2.jpeg"),
    },
    {
      name: "Hans Philemon Limanza",
      id: "00000070710",
      image: require("../assets/images/person3.jpeg"),
    },
    {
      name: "Caroline Susanto",
      id: "00000071280",
      image: require("../assets/images/person4.jpeg"),
    },
    {
      name: "Russel Shivah Budiarto",
      id: "00000070376",
      image: require("../assets/images/person5.jpeg"),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {people.map((person, index) => (
        <View key={index} style={styles.card}>
          <Image source={person.image} style={styles.image} />
          <Text style={styles.name}>{person.name}</Text>
          <Text style={styles.id}>{person.id}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    padding: 20,
  },
  card: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  id: {
    color: "#ccc",
  },
});
