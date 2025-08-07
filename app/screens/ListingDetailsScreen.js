import { View, Image, StyleSheet } from "react-native";

import colors from "../config/colors";
import Text from "../components/Text";
import ListItem from "../components/ListItem";
import Screen from "../components/Screen";

/**
 * DOCU: This function renders the listing details screen.
 * It displays the product image, title, price, and seller information.
 */
export default function ListingDetailsScreen() {
  return (
    <Screen>
      <Image style={styles.image} source={require("../assets/jacket.jpg")} />
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>Red jacket for sale</Text>
        <Text style={styles.price}>$100</Text>
      </View>
      <View style={styles.userContainer}>
        <ListItem
          image={require("../assets/joseph.jpg")}
          title="Joseph Neil Gapuz"
          subTitle="5 Listings"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  detailsContainer: {
    padding: 20,
  },
  image: {
    width: "100%",
    height: 300,
  },
  price: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 20,
    marginVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "500",
  },
  userContainer: {
    marginVertical: 30,
  },
});
