import { StyleSheet } from "react-native";
import { useFormikContext } from "formik";

import Picker from "../Picker";
import ErrorMessage from "./ErrorMessage";

export default function AppFormPicker({
  items,
  name,
  numberOfColumns,
  PickerItemComponent,
  placeholder,
  width,
}) {
  const { errors, setFieldValue, touched, values } = useFormikContext();

  return (
    <>
      <Picker
        items={items}
        numberOfColumns={numberOfColumns}
        onSelectItem={(item) => setFieldValue(name, item)} // update field named name with the selected item.
        PickerItemComponent={PickerItemComponent} // Forwards PickerItemComponent to AppPicker so it can be customized.
        placeholder={placeholder}
        selectedItem={values[name]} // Shows currently selected item based on Formik's values.
        width={width}
      />
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </>
  );
}

const styles = StyleSheet.create({});
