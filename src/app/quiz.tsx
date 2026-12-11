
import { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { router } from 'expo-router';

const perguntas = [
  {
    pergunta: 'Qual é o maior oceano do planeta?',
    alternativas: ['Atlântico', 'Índico', 'Pacífico', 'Ártico'],
    correta: 2,
  },
  {
    pergunta: 'Em que país foram realizados os primeiros Jogos Olímpicos?',
    alternativas: ['Itália', 'Grécia', 'França', 'Egito'],
    correta: 1,
  },
  {
    pergunta: 'Qual é o elemento químico representado pela letra O?',
    alternativas: ['Ouro', 'Oxigênio', 'Ósmio', 'Prata'],
    correta: 1,
  },
  {
    pergunta: 'Quem pintou a obra Mona Lisa?',
    alternativas: [
      'Vincent van Gogh',
      'Pablo Picasso',
      'Leonardo da Vinci',
      'Michelangelo',
    ],
    correta: 2,
  },
  {
    pergunta: 'Qual é o maior país do mundo em extensão territorial?',
    alternativas: ['China', 'Canadá', 'Estados Unidos', 'Rússia'],
    correta: 3,
  },
  {
    pergunta: 'Quantos ossos possui, normalmente, o corpo humano adulto?',
    alternativas: ['186', '206', '226', '246'],
    correta: 1,
  },
  {
    pergunta: 'Qual é o idioma com mais falantes nativos no mundo?',
    alternativas: ['Inglês', 'Espanhol', 'Mandarim', 'Hindi'],
    correta: 2,
  },
  {
    pergunta: 'Em que ano o homem chegou à Lua pela primeira vez?',
    alternativas: ['1959', '1965', '1969', '1972'],
    correta: 2,
  },
  {
    pergunta: 'Qual destes animais é um mamífero que põe ovos?',
    alternativas: ['Morcego', 'Ornitorrinco', 'Golfinho', 'Canguru'],
    correta: 1,
  },
  {
    pergunta: 'Qual é a capital da Austrália?',
    alternativas: ['Sydney', 'Melbourne', 'Perth', 'Canberra'],
    correta: 3,
  },
];

export default function QuizScreen() {

  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [pontuacao, setPontuacao] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] =
    useState<number | null>(null);

  const [feedback, setFeedback] = useState('');

  const pergunta = perguntas[questaoAtual];

  useEffect(() => {
  setRespostaSelecionada(null);
  setFeedback('');
}, [questaoAtual]);

  function responder(indice: number) {

    if (respostaSelecionada !== null) {
      return;
    }

    setRespostaSelecionada(indice);

    if (indice === pergunta.correta) {
      setPontuacao(pontuacao + 1);
      setFeedback('Resposta correta!');
    } else {
      setFeedback('Resposta incorreta!');
    }
  }

function proximaPergunta() {

  if (questaoAtual < perguntas.length - 1) {
    setRespostaSelecionada(null);
    setFeedback('');
    setQuestaoAtual(questaoAtual + 1);
  } else {
    router.replace({
      pathname: '/result',
      params: {
        score: String(pontuacao),
        total: String(perguntas.length),
      },
    });
  }
}

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>O Quanto Você Sabe?</Text>

      <Text style={styles.progresso}>
        Pergunta {questaoAtual + 1} de {perguntas.length}
      </Text>

      <View style={styles.barraFundo}>
  <View
    style={[
      styles.barraPreenchida,
      {
        width: `${((questaoAtual + 1) / perguntas.length) * 100}%`,
      },
    ]}
  />
</View>

      <View style={styles.card}>

        <Text style={styles.pergunta}>
          {pergunta.pergunta}
        </Text>

        {pergunta.alternativas.map((alternativa, indice) => {

          const selecionada = respostaSelecionada === indice;

          return (
            <TouchableOpacity
              key={indice}
             style={[
                styles.alternativa,
                respostaSelecionada !== null &&
                indice === pergunta.correta &&
                styles.correta,

                selecionada &&
                indice !== pergunta.correta && styles.incorreta,
]}

              onPress={() => responder(indice)}
            >
              <Text style={styles.textoAlternativa}>
                {alternativa}
              </Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.feedback}>
          {feedback}
        </Text>

        <TouchableOpacity
          style={[
            styles.botao,
            respostaSelecionada === null && styles.botaoDesativado,
          ]}
          disabled={respostaSelecionada === null}
          onPress={proximaPergunta}
        >
          <Text style={styles.textoBotao}>
            {questaoAtual === perguntas.length - 1
              ? 'FINALIZAR'
              : 'PRÓXIMA PERGUNTA'}
          </Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.pontuacao}>
        Pontuação: {pontuacao}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#09090B',
    justifyContent: 'center',
    padding: 25,
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  progresso: {
    color: '#A855F7',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#17121F',
    padding: 22,
    borderRadius: 18,
  },

  pergunta: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  alternativa: {
    backgroundColor: '#292333',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#453653',
  },

  selecionada: {
    backgroundColor: '#6521A5',
    borderColor: '#A855F7',
  },

  textoAlternativa: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },

  feedback: {
    color: '#D8B4FE',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  botao: {
    backgroundColor: '#9333EA',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoDesativado: {
    opacity: 0.4,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  pontuacao: {
    color: '#A1A1AA',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 16,
  },

  barraFundo: {
  width: '100%',
  height: 9,
  backgroundColor: '#292333',
  borderRadius: 10,
  marginBottom: 25,
  overflow: 'hidden',
},

barraPreenchida: {
  height: '100%',
  backgroundColor: '#9333EA',
  borderRadius: 10,
},

correta: {
  backgroundColor: '#166534',
  borderColor: '#4ADE80',
},

incorreta: {
  backgroundColor: '#991B1B',
  borderColor: '#F87171',
},

});
