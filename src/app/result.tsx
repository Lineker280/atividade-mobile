
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function ResultScreen() {

  const { score, total } = useLocalSearchParams();

  const pontuacao = Number(score) || 0;
  const quantidade = Number(total) || 5;

  const erros = quantidade - pontuacao;
  const porcentagem = Math.round((pontuacao / quantidade) * 100);

  function obterMensagem() {
    if (porcentagem === 100) {
      return 'Incrível! Você acertou tudo!';
    }

    if (porcentagem >= 70) {
      return 'Muito bem! Você conhece bastante!';
    }

    if (porcentagem >= 40) {
      return 'Bom trabalho! Continue praticando!';
    }

    return 'Não desanime! Tente novamente!';
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        QUIZ FINALIZADO!
      </Text>

      <Text style={styles.subtitulo}>
        Confira seu desempenho
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          SUA PONTUAÇÃO
        </Text>

        <Text style={styles.pontuacao}>
          {pontuacao}/{quantidade}
        </Text>

        <Text style={styles.porcentagem}>
          {porcentagem}% de aproveitamento
        </Text>

        <View style={styles.divisor} />

        <View style={styles.estatisticas}>

          <View style={styles.estatistica}>
            <Text style={styles.numeroAcertos}>
              {pontuacao}
            </Text>
            <Text style={styles.descricao}>
              Acertos
            </Text>
          </View>

          <View style={styles.estatistica}>
            <Text style={styles.numeroErros}>
              {erros}
            </Text>
            <Text style={styles.descricao}>
              Erros
            </Text>
          </View>

        </View>

      </View>

      <Text style={styles.mensagem}>
        {obterMensagem()}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.replace('/quiz')}
      >
        <Text style={styles.textoBotao}>
          JOGAR NOVAMENTE
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.textoBotaoSecundario}>
          VOLTAR AO INÍCIO
        </Text>
      </TouchableOpacity>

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

  titulo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitulo: {
    color: '#A1A1AA',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 35,
  },

  card: {
    width: '100%',
    backgroundColor: '#17121F',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#453653',
  },

  label: {
    color: '#A1A1AA',
    fontSize: 14,
    fontWeight: 'bold',
  },

  pontuacao: {
    color: '#A855F7',
    fontSize: 65,
    fontWeight: 'bold',
    marginTop: 10,
  },

  porcentagem: {
    color: '#D8B4FE',
    fontSize: 17,
  },

  divisor: {
    width: '100%',
    height: 1,
    backgroundColor: '#453653',
    marginVertical: 25,
  },

  estatisticas: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },

  estatistica: {
    alignItems: 'center',
  },

  numeroAcertos: {
    color: '#4ADE80',
    fontSize: 30,
    fontWeight: 'bold',
  },

  numeroErros: {
    color: '#F87171',
    fontSize: 30,
    fontWeight: 'bold',
  },

  descricao: {
    color: '#A1A1AA',
    fontSize: 15,
    marginTop: 5,
  },

  mensagem: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 30,
  },

  botao: {
    width: '100%',
    backgroundColor: '#9333EA',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  botaoSecundario: {
    width: '100%',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#9333EA',
  },

  textoBotaoSecundario: {
    color: '#D8B4FE',
    fontSize: 15,
    fontWeight: 'bold',
  },

});
