import { StyleSheet, View } from "react-native";

import colors from "../config/colors";

/**
 * DOCU: This function renders a visual separator between items in a FlatList.
 * This component can be used as the FlatList's prop ItemSeparatorComponent.
 * @returns {JSX.Element} A thin horizontal line as a separator.
 */
export default function ListItemSeparator({ style }) {
  return <View style={[styles.separator, style]} />;
}

const styles = StyleSheet.create({
  separator: {
    flex: 1,
    height: 1,
    backgroundColor: colors.light,
  },
});
