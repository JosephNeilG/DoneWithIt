import { Platform, StyleSheet } from "react-native";
import * as Yup from "yup";

import {
  AppForm,
  AppFormField,
  AppFormPicker,
  SubmitButton,
} from "../components/forms";
import Screen from "../components/Screen";
import CategoryPickerItem from "../components/CategoryPickerItem";

// Define validation rules for each form field
const validationSchema = Yup.object().shape({
  title: Yup.string().required().min(1).label("Title"),
  price: Yup.number().required().min(1).max(10000).label("Price"),
  description: Yup.string().label("Description"),
  category: Yup.object().nullable().required().label("Category"),
});

const categories = [
  {
    label: "Furniture",
    value: 1,
    backgroundColor: "#F57466",
    icon: "floor-lamp",
  },
  { label: "Cars", value: 2, backgroundColor: "#F89E53", icon: "car" },
  { label: "Cameras", value: 3, backgroundColor: "#FDD04F", icon: "camera" },
  { label: "Games", value: 4, backgroundColor: "#63CC88", icon: "cards" },
  {
    label: "Clothing",
    value: 5,
    backgroundColor: "#59BEBB",
    icon: "shoe-heel",
  },
  { label: "Sports", value: 6, backgroundColor: "#59A6F0", icon: "basketball" },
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

export default function ListingEditScreen() {
  return (
    <Screen style={styles.container}>
      <AppForm
        initialValues={{
          title: "",
          price: "",
          description: "",
          category: null,
        }}
        onSubmit={(values) => console.log(values)}
        validationSchema={validationSchema}
      >
        <AppFormField maxLength={255} name="title" placeholder="Title" />
        <AppFormField
          keyboardType="numeric"
          maxLength={8}
          name="price"
          placeholder="Price"
          width={120}
        />
        <AppFormPicker
          items={categories}
          name="category"
          numberOfColumns={3}
          PickerItemComponent={CategoryPickerItem}
          placeholder="Category"
          width="50%"
        />
        <AppFormField
          maxLength={255}
          multiline={true}
          name="description"
          numberOfLines={3}
          placeholder="Description"
        />
        <SubmitButton title="Post" />
      </AppForm>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Platform.OS === "android" ? 5 : 10,
  },
});
