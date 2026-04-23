import { View, Text } from "react-native";
import Layout from "../components/Layout";
import { styles } from "../components/Styles";

export default function Contato({ navigation }: any) {
  return (
    <Layout title="Contato" navigation={navigation}>
      <View style={styles.screenContainer}>
        <View style={styles.cardCenter}>
          <Text style={styles.screenText}>📞 Contato</Text>
          <Text style={styles.screenSubText}>
            Tem alguma sugestão de livro ou ideia para melhorar o app? Entre em
            contato com a gente:
            {"\n\n"}📧 contato@meulivroapp.com
          </Text>
        </View>
      </View>
    </Layout>
  );
}
