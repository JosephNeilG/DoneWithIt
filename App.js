import {
  SafeAreaView,
  View,
  StyleSheet,
  Text,
  Image,
  ImageBackground,
  Platform,
  StatusBar,
} from "react-native";

import WelcomeScreen from "./app/screens/WelcomeScreen";

export default function App() {
  return <WelcomeScreen />;
}

const ViewImageScreen = () => {
  return (
    <SafeAreaView style={viewImageStyles.container}>
      <View style={viewImageStyles.navButtonsContainer}>
        <View
          style={[viewImageStyles.navButtons, { backgroundColor: "#F57468" }]}
        />
        <View
          style={[viewImageStyles.navButtons, { backgroundColor: "#6CC3C6" }]}
        />
      </View>
      <Image
        style={viewImageStyles.productImage}
        source={require("./assets/product-image.png")}
      />
    </SafeAreaView>
  );
};

const viewImageStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  productImage: {
    width: "100%",
    height: "80%",
    resizeMode: "contain",
  },
  navButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  navButtons: {
    width: 50,
    height: 50,
  },
});
