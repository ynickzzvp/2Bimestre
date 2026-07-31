import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Button,
  TextInput,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text>Lorem Ipsum is simply dummy text of the printing and</Text>
        <Text>typesetting industry. Lorem Ipsum has been the industry's</Text>
        <Text>standard dummy text ever since 1966, when designers at</Text>

        <Image
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
          style={styles.image}
        />

        <Text style={styles.title}>Digite seu nome:</Text>

        <TextInput
          style={styles.input}
          placeholder="Seu nome"
        />

        <Button
          title="Enviar"
          onPress={() => alert('Botão clicado!')}
        />
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
});