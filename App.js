import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView
} from 'react-native';

export default function App() {
  const [personagem, setPersonagem] = useState('');
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function buscarPersonagem() 
  { try { 
    setCarregando(true); 
    setErro(''); 
    setDados(null); 
    
    const resposta = await fetch( `https://rickandmortyapi.com/api/character/?name=${personagem}` );

    const json = await resposta.json();

    if (json.results) {
      setDados(json.results[0]);
    } else {
      setErro('Personagem não encontrado');
    }
} catch (error) {
  setErro('Erro ao buscar dados da API');
} finally {
  setCarregando(false);
  }
}

return (
  <ScrollView contentContainerStyle={styles.container}> 
  <Text style={styles.titulo}> 
    Busca de Personagens
     </Text> 

     <TextInput 
     style={styles.input} 
     placeholder="Digite o nome" 
     value={personagem} onChangeText={setPersonagem} 
     /> 

     <Button 
     title="Buscar" 
     onPress={buscarPersonagem} 
     /> 

     {carregando && ( 
      <ActivityIndicator 
      size="large" 
      style={{ marginTop: 20 }} 
       /> 
      )} 

      {erro !== '' && ( 
        <Text style={styles.erro}> 
        {erro} 
         </Text> 
        )} 

        {dados && ( 
          <View style={styles.card}> 

          <Image 
          source={{ uri: dados.image }} 
          style={styles.imagem} 
          /> 

          <Text 
          style={styles.nome}> 
          {dados.name} 
          </Text> 
          
          <Text 
          style={styles.info}> 
          Espécie: {dados.species}
           </Text> 
           
           <Text 
           style={styles.info}> 
           Status: {dados.status} 
           </Text> 
           
           <Text 
           style={styles.info}> 
           Gênero: {dados.gender} 
           </Text> 

           </View> 
           
          )} 
          
          </ScrollView> 
          ); 
        }


        const styles = StyleSheet.create({ 

            container: { 
              flexGrow: 1, 
              justifyContent: 'center', 
              alignItems: 'center', 
              padding: 20, 
              backgroundColor: '#f2f2f2' 
          
            }, 
            
            titulo: { 
              fontSize: 28, 
              fontWeight: 'bold', 
              marginBottom: 20  
            
            }, 
              input: { 
                width: '100%', 
                borderWidth: 1, 
                borderColor: '#ccc', 
                backgroundColor: '#fff', 
                borderRadius: 10, 
                padding: 10, 
                marginBottom: 15 
              
              }, card: { 
                marginTop: 30, 
                alignItems: 'center', 
                backgroundColor: '#fff', 
                padding: 20, 
                borderRadius: 15, 
                width: '100%', 
                elevation: 5 
              
              }, imagem: { 
                width: 200, 
                height: 200, 
                borderRadius: 10 
              
              }, nome: { 
                fontSize: 24, 
                fontWeight: 'bold', 
                marginTop: 15 
              
              }, info: { 
                fontSize: 18, 
                marginTop: 5 
              
              }, erro: { 
                marginTop: 20, 
                color: 'red', 
                fontSize: 16 
              
              } 
            
            });