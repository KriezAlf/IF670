import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Counter from './components/Counter';
import Profile from './components/Profile';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const [submittedName, setSubmittedName] = useState("");
  const [submittedAge, setSubmittedAge] = useState(null);

  const handleIncrement = () => {
    setCount(count + 1);
  };
  const handleDecrement = () => {
    setCount(count - 1);
  }
  const handlePassValue = () => {
    setSubmittedName(name);
    setSubmittedAge(count);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nama"
        value={name}
        onChangeText={setName}
      />
      <Counter value={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement} 
        handlePassValue={handlePassValue}
        />
      <Profile name={submittedName} age={submittedAge} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    width: 200,
    padding: 8,
    marginBottom: 20,
  }
});
