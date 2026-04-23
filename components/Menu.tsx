import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./Styles";

export default function Menu({ navigation, current }: any) {
  const Item = ({ label, screen }: any) => (
    <TouchableOpacity
      style={[styles.menuItem, current === screen && styles.menuItemActive]}
      onPress={() => navigation.navigate(screen)}
    >
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.menuBox}>
      <Text style={styles.menuLogo}>Meu App</Text>

      <Item label="🏠 Home" screen="Home" />
      <Item label="📞 Contato" screen="Contato" />
      <Item label="ℹ️ Sobre" screen="Sobre" />
    </View>
  );
}
