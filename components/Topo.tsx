import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./Styles";

export default function Topo({ title, toggleMenu }: any) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={toggleMenu}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
