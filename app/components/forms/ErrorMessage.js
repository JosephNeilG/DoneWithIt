import { StyleSheet } from "react-native";

import Text from "../Text";

/**
 * DOCU: This function displays validation error messages in red text.
 * @param {string} error The error message to display.
 * @param {boolean} visible Determines if the error should be shown.
 * @returns {JSX.Element | null } A Text component showing the error, or null.
 */
export default function ErrorMessage({ error, visible }) {
  // Show nothing if field is not touched or doesn't have errors.
  if (!visible || !error) return null;

  return <Text style={styles.error}>{error}</Text>;
}

const styles = StyleSheet.create({
  error: {
    color: "red",
  },
});
