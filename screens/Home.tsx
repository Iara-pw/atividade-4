import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import Layout from "../components/Layout";
import { styles as globalStyles } from "../components/Styles";
import { buscarLivros } from "../services/api";

// Definição de Tipos para maior segurança
interface Livro {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail: string;
    };
  };
}

interface HomeProps {
  navigation: any;
}

export default function Home({ navigation }: HomeProps) {
  const [busca, setBusca] = useState("");
  const [livros, setLivros] = useState<Livro[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const pesquisar = async () => {
    const termo = busca.trim();
    if (!termo) return;

    setLoading(true);
    setErro("");

    try {
      const resultado = await buscarLivros(termo);
      setLivros(resultado || []);
    } catch (err) {
      setErro("Não foi possível carregar os livros. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // Componente de item isolado para limpeza visual
  const renderLivro = ({ item }: { item: Livro }) => {
    const { volumeInfo: info } = item;

    return (
      <View style={localStyles.cardLivro}>
        {info.imageLinks?.thumbnail && (
          <Image
            source={{ uri: info.imageLinks.thumbnail }}
            style={localStyles.capaLivro}
          />
        )}

        <View style={localStyles.infoContainer}>
          <Text style={localStyles.tituloLivro} numberOfLines={2}>
            {info.title}
          </Text>
          <Text style={localStyles.autorLivro}>
            {info.authors?.join(", ") || "Autor desconhecido"}
          </Text>
          <Text style={localStyles.rating}>⭐⭐⭐⭐⭐</Text>
        </View>
      </View>
    );
  };

  return (
    <Layout title="Home" navigation={navigation}>
      <FlatList
        data={livros}
        keyExtractor={(item) => item.id}
        contentContainerStyle={localStyles.listContainer}
        ListHeaderComponent={
          <>
            <View style={globalStyles.cardCenter}>
              <Text style={globalStyles.screenText}>🏠 Bem-vindo!</Text>
              <Text style={globalStyles.screenSubText}>
                Descubra novos livros e organize suas leituras.
              </Text>
            </View>

            <View style={localStyles.searchBar}>
              <Text style={localStyles.searchIcon}>🔍</Text>
              <TextInput
                placeholder="Buscar livros..."
                value={busca}
                onChangeText={setBusca}
                onSubmitEditing={pesquisar}
                style={localStyles.input}
                placeholderTextColor="#999"
              />
            </View>

            {loading && (
              <View style={localStyles.loaderContainer}>
                <ActivityIndicator size="large" color="#3A5A85" />
                <Text style={localStyles.loaderText}>Buscando livros...</Text>
              </View>
            )}

            {erro ? <Text style={localStyles.errorText}>{erro}</Text> : null}
          </>
        }
        renderItem={renderLivro}
      />
    </Layout>
  );
}

// Estilos organizados fora do componente
const localStyles = StyleSheet.create({
  listContainer: {
    padding: 20,
  },
  searchBar: {
    width: "100%",
    marginTop: 20,
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
  },
  cardLivro: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 16,
    marginBottom: 15,
    padding: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  capaLivro: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  tituloLivro: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#1A2F4B",
  },
  autorLivro: {
    color: "#5A6B7B",
    marginTop: 4,
  },
  rating: {
    marginTop: 8,
    color: "#F4B400",
  },
  loaderContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  loaderText: {
    marginTop: 8,
    color: "#666",
  },
  errorText: {
    color: "#D32F2F",
    marginTop: 10,
    textAlign: "center",
  },
});
