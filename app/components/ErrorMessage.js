import { StyleSheet } from "react-native";
import React from "react";
import AppText from "./AppText";

export default function ErrorMessage({ error, visible }) {
  // Show noting if field is not touched or doesn't have errors.
  if (!visible || !error) return null;

  return <AppText style={styles.error}>{error}</AppText>;
}

const styles = StyleSheet.create({
  error: {
    color: "red",
  },
});
