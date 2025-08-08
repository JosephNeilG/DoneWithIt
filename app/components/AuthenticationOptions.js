import { StyleSheet, TouchableOpacity, View } from "react-native";

import colors from "../config/colors";
import ListItemSeparator from "./ListItemSeparator";
import Text from "./Text";
import Icon from "./Icon";

export default function AuthenticationOptions({ actionText, style }) {
  return (
    <>
      <View style={[styles.container, style]}>
        <ListItemSeparator style={styles.line} />
        <Text style={styles.text}>Or {actionText} with</Text>
        <ListItemSeparator style={styles.line} />
      </View>
      <View style={styles.platformContainer}>
        <TouchableOpacity>
          <Icon
            name="google"
            size={50}
            iconColor={colors.primary}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon
            name="discord"
            size={50}
            iconColor={colors.primary}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon
            name="apple"
            size={50}
            iconColor={colors.primary}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    marginHorizontal: 13,
    marginVertical: 20,
    fontSize: 16,
    color: colors.medium,
  },
  line: {
    backgroundColor: "#ccc",
  },
  platformContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 30,
  },
  icon: {
    backgroundColor: colors.white,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 25,
  },
});
