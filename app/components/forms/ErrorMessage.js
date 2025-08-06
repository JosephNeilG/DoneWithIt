import { StyleSheet } from "react-native";

import Text from "../Text";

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
