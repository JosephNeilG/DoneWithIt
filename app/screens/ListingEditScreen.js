import { Platform, StyleSheet } from "react-native";
import * as Yup from "yup";

import { Form, FormField, FormPicker, SubmitButton } from "../components/forms";
import Screen from "../components/Screen";
import CategoryPickerItem from "../components/CategoryPickerItem";

/** DOCU:Define a validation schema using Yup. */
const validationSchema = Yup.object().shape({
  title: Yup.string().required().min(1).label("Title"),
  price: Yup.number().required().min(1).max(10000).label("Price"),
  description: Yup.string().label("Description"),
  category: Yup.object().nullable().required().label("Category"),
});

/**
 * DOCU: This constant holds the list of product categories.
 * Each category contains a label for display, a unique value identifier,
 * a backgroun color for styling, and icon name used for the icon library.
 */
const categories = [
  {
    label: "Furniture",
    value: 1,
    backgroundColor: "#F57466",
    icon: "floor-lamp",
  },
  {
    label: "Cars",
    value: 2,
    backgroundColor: "#F89E53",
    icon: "car",
  },
  {
    label: "Cameras",
    value: 3,
    backgroundColor: "#FDD04F",
    icon: "camera",
  },
  {
    label: "Games",
    value: 4,
    backgroundColor: "#63CC88",
    icon: "cards",
  },
  {
    label: "Clothing",
    value: 5,
    backgroundColor: "#59BEBB",
    icon: "shoe-heel",
  },
  {
    label: "Sports",
    value: 6,
    backgroundColor: "#59A6F0",
    icon: "basketball",
  },
  {
    label: "Movies & Music",
    value: 7,
    backgroundColor: "#507FE9",
    icon: "headphones",
  },
  {
    label: "Books",
    value: 8,
    backgroundColor: "#9D72E8",
    icon: "book-open-blank-variant",
  },
  {
    label: "Other",
    value: 9,
    backgroundColor: "#798CA3",
    icon: "application-outline",
  },
];

/**
 * DOCU: This function renders a form where users can create or edit product listing.
 * The form captures input values and validated using Yup.
 */
export default function ListingEditScreen() {
  return (
    <Screen style={styles.container}>
      <Form
        initialValues={{
          title: "",
          price: "",
          description: "",
          category: null,
        }}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={validationSchema}
      >
        <FormField maxLength={255} name="title" placeholder="Title" />
        <FormField
          keyboardType="numeric"
          maxLength={8}
          name="price"
          placeholder="Price"
          width={120}
        />
        <FormPicker
          items={categories}
          name="category"
          numberOfColumns={3}
          PickerItemComponent={CategoryPickerItem}
          placeholder="Category"
          width="50%"
        />
        <FormField
          maxLength={255}
          multiline={true}
          name="description"
          numberOfLines={3}
          placeholder="Description"
        />
        <SubmitButton title="Post" />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Platform.OS === "android" ? 5 : 10,
  },
});
