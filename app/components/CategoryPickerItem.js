import { Platform, StyleSheet, TouchableOpacity } from "react-native";

import Icon from "./Icon";
import Text from "./Text";

/**
 * DOCU: This function renders a single item in a category picker.
 * It displays an icon with a background color and label below it.
 * @param {Object} item The item to render.
 * @param {string} item.label The label to display under the icon.
 * @param {string} item.icon The icon name to display.
 * @param {string} item.backgroundColor The background color for the icon.
 * @param {Function} onPress Function to call when item is pressed.
 * @returns {JSX.Element} The category icon and label below it.
 */
export default function CategoryPickerItem({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Icon backgroundColor={item.backgroundColor} name={item.icon} size={75} />
      <Text style={styles.label}>{item.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    alignItems: "center",
    width: "33%",
  },
  label: {
    marginTop: 5,
    textAlign: "center",
    fontSize: Platform.OS === "ios" ? 17 : 18,
  },
});
