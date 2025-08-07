import { TouchableOpacity, StyleSheet, Text } from "react-native";

import colors from "../config/colors";

/**
 * DOCU: This function renders a button. It wraps a TouchableOpacity and
 * displays a customizable button with a title and background color.
 * @param {string} title The text displayed inside the button.
 * @param {Function} onPress The function to call when the button is pressed.
 * @param {string} color The background color the button will use. Defaults to "primary" from colors.js config.
 * @returns {JSX.Element} A button component.
 */
export default function AppButton({ title, onPress, color = "primary" }) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: colors[color] }]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    width: "100%",
    marginVertical: 10,
  },
  text: {
    color: colors.white,
    fontSize: 18,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
});
