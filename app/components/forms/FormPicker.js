import { useFormikContext } from "formik";

import Picker from "../Picker";
import ErrorMessage from "./ErrorMessage";

/**
 * DOCU: This function renders a wrapper that integrates a Picker with Formik form state.
 * @param {Array} items List of options to display in the Picker.
 * @param {string} name The name of the form field.
 * @param {number} [numberOfColumns] Optional number of columns on how items should be laid out (grid view).
 * @param {JSX.Element} [PickerItemComponent] Optional custom component for rendering each item.
 * @param {string} placeholder Placeholder text for the Picker.
 * @param {number | string} [width] Optional width to apply to the Picker.
 * @returns {JSX.Element} A Picker with error message component.
 */
export default function AppFormPicker({
  items,
  name,
  numberOfColumns,
  PickerItemComponent,
  placeholder,
  width,
}) {
  // Get Formik state and helpers
  const { errors, setFieldValue, touched, values } = useFormikContext();

  return (
    <>
      <Picker
        items={items} //
        numberOfColumns={numberOfColumns}
        onSelectItem={(item) => setFieldValue(name, item)} // Update Formik's field value on selection
        PickerItemComponent={PickerItemComponent}
        placeholder={placeholder}
        selectedItem={values[name]} // Current selected item from Formik values
        width={width}
      />
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </>
  );
}
