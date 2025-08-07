import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable } from "react-native-gesture-handler";

import colors from "../config/colors";

/**
 * DOCU: This function renders a pressable delete action used in list items.
 * Displays a red background with a trash icon that triggers a callback when pressed.
 * @param {Function} onPress Callback to be called when the delete action is pressed.
 * @returns {JSX.Element} The delete action component.
 */
export default function ListItemDeleteAction({ onPress }) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <MaterialCommunityIcons
          name="trash-can"
          size={35}
          style={styles.icon}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.danger,
    width: 70,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  icon: {
    fontSize: 30,
    color: colors.white,
  },
});
