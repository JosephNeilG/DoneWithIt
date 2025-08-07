import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Platform, StyleSheet, TextInput, View } from "react-native";

import defaultStyles from "../config/styles";

/**
 * DOCU: This function renders a text input with optional icon support.
 * This wraps a TextInput with styling and and layout, and optionally display a
 * MaterialCommunityIcon to the left of the input field.
 * @param {string} [icon] Optional name of the icon to display from icon library.
 * @param {string | number} [width] Optional width of the input container. Defaults to 100%
 * @param {Object} otherProps Additional props passed directly to TextInput from react-native.
 * @returns {JSX.Element} The input field with optional icon.
 */
export default function AppTextInput({ icon, width = "100%", ...otherProps }) {
  return (
    <View style={[styles.container, { width: width }]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={defaultStyles.colors.medium}
          style={styles.icon}
        />
      )}
      <TextInput
        placeholderTextColor={defaultStyles.colors.medium}
        style={[defaultStyles.text, { width: "100%" }]}
        {...otherProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: defaultStyles.colors.light,
    borderRadius: 25,
    flexDirection: "row",
    padding: 15,
    paddingVertical: Platform.OS === "android" && 6,
    marginVertical: 10,
    alignItems: "center",
  },
  icon: {
    marginRight: 10,
  },
});
