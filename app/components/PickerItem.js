import { StyleSheet, TouchableOpacity } from "react-native";

import Text from "./Text";

/**
 * DOCU: This function renders a single item component.
 * This is the default item component passed on Picker.js.
 * @param {Object} item The data item used to display.
 * @param {Function} onPress The function to call when the item is pressed.
 * @returns {JSX.Element} A text only item.
 */
export default function PickerItem({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.text}>{item.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    padding: 20,
  },
});
