import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  /* ===== BASE ===== */
  container: {
    flex: 1,
    backgroundColor: "#EEF4FF",
  },

  /* ===== MENU ===== */
  menuContainer: {
    position: "absolute",
    zIndex: 20,
    height: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },

  menuBox: {
    width: 260,
    height: "100%",
    backgroundColor: "#A7C7E7",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  menuLogo: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 40,
  },

  menuItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },

  menuItemActive: {
    backgroundColor: "#3A5A85",
    borderLeftWidth: 4,
    borderLeftColor: "#5DB1FF",
  },

  menuText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  /* ===== OVERLAY ===== */
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 15,
  },

  /* ===== CONTEÚDO ===== */
  content: {
    flex: 1,
  },

  body: {
    flex: 1,
    padding: 20,
  },

  /* ===== TOPO ===== */
  header: {
    width: "100%",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#A7C7E7",
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E1E8EE",
  },

  menuIcon: {
    fontSize: 28,
    color: "#1A2F4B",
    marginRight: 20,
  },

  title: {
    color: "#1A2F4B",
    fontSize: 18,
    fontWeight: "700",
  },

  /* ===== TELAS ===== */
  screenContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  screenText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1A2F4B",
    textAlign: "center",
    marginBottom: 10,
  },

  screenSubText: {
    fontSize: 15,
    color: "#5A6B7B",
    textAlign: "center",
    lineHeight: 20,
  },

  /* ===== CARD ===== */
  cardCenter: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
});
