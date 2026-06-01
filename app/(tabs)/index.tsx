import { Image } from 'expo-image';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const timesDaCopa = [
  'Alemanha',
  'Africa do Sul',
  'Argelia',
  'Arabia Saudita',
  'Argentina',
  'Australia',
  'Austria',
  'Belgica',
  'Bosnia e Herzegovina',
  'Brasil',
  'Cabo Verde',
  'Canada',
  'Colombia',
  'Coreia do Sul',
  'Costa do Marfim',
  'Croacia',
  'Curacao',
  'Egito',
  'Equador',
  'Escocia',
  'Espanha',
  'Estados Unidos',
  'Franca',
  'Gana',
  'Haiti',
  'Holanda',
  'Inglaterra',
  'Ira',
  'Iraque',
  'Japao',
  'Jordania',
  'Marrocos',
  'Mexico',
  'Noruega',
  'Nova Zelandia',
  'Panama',
  'Paraguai',
  'Portugal',
  'Qatar',
  'RD Congo',
  'Republica Tcheca',
  'Senegal',
  'Suecia',
  'Suica',
  'Tunisia',
  'Turquia',
  'Uruguai',
  'Uzbequistao',
];

export default function HomeScreen() {
  const [nome, setNome] = useState('');
  const [timeEscolhido, setTimeEscolhido] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [mensagem, setMensagem] = useState('');
  function enviarPalpite() {
    if (!nome.trim() || !timeEscolhido) {
      setMensagem('Preencha seu nome e escolha uma selecao.');
      return;
    }

    setMensagem(`Palpite enviado! ${nome.trim()} escolheu ${timeEscolhido}.`);
  }

  function escolherTime(time: string) {
    setTimeEscolhido(time);
    setModalAberto(false);
    setMensagem('');
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Palpite da Copa do Mundo</Text>
          <Text style={styles.subtitle}>Quem voce acha que vai levantar a taça?</Text>
        </View>

        {mensagem ? <Text style={styles.topMessage}>{mensagem}</Text> : null}

        <Image
          source={require('../../assets/images/copa26.png')}
          style={styles.trophyImage}
          contentFit="contain"
        />

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            placeholderTextColor="#737373"
            value={nome}
            onChangeText={setNome}
          />

          <Pressable style={styles.select} onPress={() => setModalAberto(true)}>
            <Text style={timeEscolhido ? styles.selectText : styles.selectPlaceholder}>
              {timeEscolhido || 'Escolha a selecao campea'}
            </Text>
            <Text style={styles.selectArrow}>⌄</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={enviarPalpite}>
            <Text style={styles.buttonText}>Enviar</Text>
          </Pressable>
        </View>

        <Modal visible={modalAberto} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Selecione o campeao</Text>
                <Pressable style={styles.closeButton} onPress={() => setModalAberto(false)}>
                  <Text style={styles.closeButtonText}>X</Text>
                </Pressable>
              </View>

              <ScrollView contentContainerStyle={styles.teamList}>
                {timesDaCopa.map((time) => (
                  <Pressable
                    key={time}
                    style={[
                      styles.teamOption,
                      timeEscolhido === time && styles.teamOptionSelected,
                    ]}
                    onPress={() => escolherTime(time)}>
                    <Text
                      style={[
                        styles.teamOptionText,
                        timeEscolhido === time && styles.teamOptionTextSelected,
                      ]}>
                      {time}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 64,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    color: '#102C24',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  subtitle: {
    color: '#3D3D3D',
    fontSize: 16,
    lineHeight: 22,
    marginTop: 8,
  },
  trophyImage: {
    width: '100%',
    height: 300,
    marginBottom: 24,
  },
  trophyFallback: {
    alignItems: 'center',
    backgroundColor: '#123F33',
    borderColor: '#D4AF37',
    borderWidth: 2,
    flex: 1,
    justifyContent: 'center',
  },
  trophyIcon: {
    fontSize: 86,
  },
  trophyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 10,
  },
  form: {
    gap: 14,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D4AF37',
    borderRadius: 8,
    borderWidth: 2,
    color: '#1D1D1D',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  select: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#D4AF37',
    borderRadius: 8,
    borderWidth: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: 16,
  },
  selectText: {
    color: '#1D1D1D',
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  selectPlaceholder: {
    color: '#737373',
    flex: 1,
    fontSize: 16,
  },
  selectArrow: {
    color: '#102C24',
    fontSize: 24,
    fontWeight: '800',
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    borderRadius: 8,
    paddingVertical: 16,
  },
  buttonText: {
    color: '#102C24',
    fontSize: 18,
    fontWeight: '800',
  },
  topMessage: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D4AF37',
    borderRadius: 8,
    borderWidth: 2,
    color: '#102C24',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    textAlign: 'center',
  },
  modalOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    maxHeight: '82%',
    padding: 18,
  },
  modalHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  modalTitle: {
    color: '#102C24',
    fontSize: 20,
    fontWeight: '800',
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: '#102C24',
    borderRadius: 8,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  teamList: {
    gap: 10,
    paddingBottom: 18,
  },
  teamOption: {
    backgroundColor: '#F4F4F4',
    borderColor: '#E1E1E1',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  teamOptionSelected: {
    backgroundColor: '#D4AF37',
    borderColor: '#102C24',
  },
  teamOptionText: {
    color: '#1D1D1D',
    fontSize: 16,
    fontWeight: '600',
  },
  teamOptionTextSelected: {
    color: '#102C24',
    fontWeight: '800',
  },
});
