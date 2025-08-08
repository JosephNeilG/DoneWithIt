import { StyleSheet, View } from "react-native";

import Text from "./Text";
import Icon from "./Icon";
import colors from "../config/colors";

export default function Header({ title, iconName, iconSize, iconColor }) {
  return (
    <View style={styles.container}>
      <Icon
        name={iconName}
        size={iconSize}
        iconColor={iconColor}
        style={styles.closeIcon}
        backgroundColor="transparent"
      />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
  },
  closeIcon: {
    position: "absolute",
    left: 0,
  },
  menuText: {
    color: colors.primary,
  },
  title: {
    fontWeight: "700",
    fontSize: 20,
    color: colors.dark,
  },
});
