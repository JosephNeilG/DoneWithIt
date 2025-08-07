import { Text } from "react-native";

import defaultStyles from "../config/styles";

/**
 * DOCU: This function renders a text that applies default text styles.
 * It allows custom styles and other Text props to be passed when needed.
 * @param {React.ReactNode} children The text content to display.
 * @param {Object} style Additional styles to override or add to default text styles.
 * @param {object} otherProps Other props that can be passed to Text component.
 * @returns {JSX.Element} A styled Text component.
 */
function AppText({ children, style, ...otherProps }) {
  return (
    <Text style={[defaultStyles.text, style]} {...otherProps}>
      {children}
    </Text>
  );
}

export default AppText;
