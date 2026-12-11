
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        O QUANTO VOCÊ SABE?
      </Text>

      <Text style={styles.subtitulo}>
        Teste seus conhecimentos e descubra
        até onde vai sua inteligência!
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push('/quiz')}
      >
        <Text style={styles.textoBotao}>
          COMEÇAR QUIZ
        </Text>
      </TouchableOpacity>

      <Text style={styles.rodape}>
        Desafie seus conhecimentos.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  subtitulo: {
    color: '#A1A1AA',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 45,
  },

  botao: {
    backgroundColor: '#9333EA',
    paddingVertical: 18,
    paddingHorizontal: 45,
    borderRadius: 12,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  rodape: {
    color: '#71717A',
    fontSize: 13,
    marginTop: 35,
  },
});
