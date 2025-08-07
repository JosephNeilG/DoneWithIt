import { FlatList, Platform, StyleSheet } from "react-native";
import Screen from "../components/Screen";
import Card from "../components/Card";
import colors from "../config/colors";

/** Sample items to be rendered in the FlatList. */
const listings = [
  {
    id: 1,
    title: "Red jacket for sale",
    price: 100,
    image: require("../assets/jacket.jpg"),
  },
  {
    id: 2,
    title: "Watch Excellent Condition",
    price: 300,
    image: require("../assets/watch.jpg"),
  },
  {
    id: 3,
    title: "Laptop",
    price: 600,
    image: require("../assets/laptop.jpg"),
  },
];

/**
 * DOCU: This function renders the Listing Screen that displays a list of items for sale.
 * Each item is shown using a Card component within a FlatList.
 */
export default function ListingsScreen() {
  return (
    <Screen style={styles.screen}>
      <FlatList
        data={listings}
        keyExtractor={(listing) => listing.id.toString()}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            subTitle={"$" + item.price}
            image={item.image}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: Platform.OS === "android" ? 10 : 20,
    backgroundColor: colors.light,
  },
});
