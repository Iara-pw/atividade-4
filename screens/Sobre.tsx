import { View, Text } from "react-native";
import Layout from "../components/Layout";
import { styles } from "../components/Styles";

export default function Sobre({ navigation }: any) {
  return (
    <Layout title="Sobre" navigation={navigation}>
      <View style={styles.screenContainer}>
        <View style={styles.cardCenter}>
          <Text style={styles.screenText}>ℹ️ Sobre</Text>
          <Text style={styles.screenSubText}>
            Este aplicativo foi criado para ajudar leitores a encontrar,
            organizar e acompanhar seus livros favoritos. Aqui você pode
            explorar novas histórias, salvar leituras e tornar sua experiência
            com livros ainda melhor.
          </Text>
        </View>
      </View>
    </Layout>
  );
}
