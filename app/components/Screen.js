import Constants from "expo-constants";
import { SafeAreaView, StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

/**
 * DOCU: This function renders a base screen layout with safe area padding and gesture handler.
 * It ensures that content is placed below the status bar and is wrapped in a gesture handler root container.
 * @param {React.ReactNode} children The content to render inside the screen.
 * @param {Object} style Additional styles to apply to the screen.
 * @returns {JSX.Element} A screen layout component with safe area and gesture.
 */
function Screen({ children, style }) {
  return (
    <SafeAreaView style={[styles.screen, style]}>
      <GestureHandlerRootView style={style}>{children}</GestureHandlerRootView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingTop: Constants.statusBarHeight,
    flex: 1,
  },
});

export default Screen;
