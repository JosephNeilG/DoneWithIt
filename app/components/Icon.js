import { View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

/**
 * DOCU: This function renders a circular icon using MaterialCommunityIcons with
 * customizeable size, background color, and icon color.
 * @param {string} name The name of the icon from MaterialCommunityIcons.
 * @param {number} size Diameter of the icon container. Defaults to 40.
 * @param {string} backgroundColor Background color of the icon container. Defaults to "#000".
 * @param {string} iconColor Color of the icon inside the container.
 * @returns {JSX.Element} A styled circulat icon view.
 */
export default function Icon({
  name,
  size = 40,
  backgroundColor = "#000",
  iconColor = "#fff",
  style,
}) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: backgroundColor,
          justifyContent: "center",
          alignItems: "center",
        },
        style,
      ]}
    >
      <MaterialCommunityIcons name={name} color={iconColor} size={size * 0.5} />
    </View>
  );
}
