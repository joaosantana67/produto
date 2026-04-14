import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={estilos.container}>

      <Image source={require('./assets/loja_icone2.png')} style={estilos.Logo}/>

      <View style={estilos.containerCabecalho}>
        <Text style={estilos.textoTitulo}>Novo Produto</Text>
        <Text style={estilos.textoSubtitulo}>Preencha os dados do inventário</Text>
      </View>

      <View style={estilos.containerFormulario}>

        <Text style={estilos.textodoform}>Nome do Produto</Text>
        <TextInput placeholder="Ex: Teclado Mecânico" style={estilos.Input}/>
        <Text style={estilos.textoErro}>O nome deve ter pelo menos 3 caracteres.</Text>

        <View style={estilos.linha}>
          <View style={estilos.coluna}>
            <Text style={estilos.textodoform}>Preço (R$)</Text>
            <TextInput placeholder="0.00" style={estilos.Input}/>
            <Text style={estilos.textoErro}>O preço deve ser maior que zero.</Text>
          </View>

          <View style={estilos.coluna}>
            <Text style={estilos.textodoform}>Estoque</Text>
            <TextInput placeholder="0" style={estilos.Input}/>
            <Text style={estilos.textoErro}>A quantidade não pode ser negativa.</Text>
          </View>
        </View>

        <Text style={estilos.textodoform}>Código Identificador</Text>
        <TextInput placeholder="ABC1234" style={estilos.Input}/>
        <Text style={estilos.textoErro}>Formato inválido. Use 3 letras e 4 números.</Text>

        <TouchableOpacity style={estilos.botaoSalvar}>
          <Text style={estilos.textoBotao}>Gravar Produto</Text>
        </TouchableOpacity>

      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },

  containerCabecalho: {
    alignItems: 'center',
    marginBottom: 20,
  },

  textoTitulo: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
  },

  textoSubtitulo: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },

  Logo: {
    width: 60,
    height: 60,
    alignSelf: 'center',
    marginBottom: 10,
  },

  containerFormulario: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },

  textodoform: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 5,
  },

  Input: {
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 10,
    padding: 12,
    marginBottom: 5,
  },

  textoErro: {
    color: '#EF4444',
    fontSize: 12,
    marginBottom: 10,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  coluna: {
    width: '48%',
  },

  botaoSalvar: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    color: 'white',
    fontWeight: '600',
  },
});