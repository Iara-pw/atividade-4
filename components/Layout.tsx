import { View, Animated } from "react-native";
import { useState, useRef } from "react";

import Topo from "./Topo";
import Menu from "./Menu";
import { styles } from "./Styles";

export default function Layout({ children, title, navigation }: any) {
  const [open, setOpen] = useState(false);
  const slide = useRef(new Animated.Value(-260)).current;

  const toggleMenu = () => {
    Animated.timing(slide, {
      toValue: open ? -260 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();

    setOpen(!open);
  };

  return (
    <View style={styles.container}>
      {/* MENU */}
      <Animated.View style={[styles.menuContainer, { left: slide }]}>
        <Menu navigation={navigation} current={title} />
      </Animated.View>

      {/* OVERLAY */}
      {open && <View style={styles.overlay} onTouchStart={toggleMenu} />}

      {/* CONTEÚDO */}
      <View style={styles.content}>
        <Topo title={title} toggleMenu={toggleMenu} />
        <View style={styles.body}>{children}</View>
      </View>
    </View>
  );
}
