import { View } from "react-native";

export default function App() {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        flex: 1,
        flexDirection: "row",
        justifyContent: "center", // primary axis - horizontal
        alignItems: "center", // secondary axis - vertical
      }}
    >
      <View
        style={{
          backgroundColor: "dodgerblue",
          // flexBasis: "100", // can map to width or height
          // flexGrow: 1, // fill available space
          width: 400,
          flex: -1, // if overflowing, this can get shrunk to get items fit on screen
          height: 100,
        }}
      />
      <View
        style={{
          backgroundColor: "gold",
          width: 100,
          height: 100,
        }}
      />
      <View
        style={{
          backgroundColor: "tomato",
          width: 100,
          height: 100,
        }}
      />
    </View>
  );
}
