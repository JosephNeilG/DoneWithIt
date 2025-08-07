import { useFormikContext } from "formik";

import TextInput from "../TextInput";
import ErrorMessage from "./ErrorMessage";

/**
 * DOCU: A form field component with Formik.
 * It handles value changes, blur events, and error display in a field.
 * @param {string} name The name of the field.
 * @param {number} [width] Optional width passed to TextInput component.
 * @param {object} otherProps Other props that can be passed to TextInput component.
 * @returns {JSX.Element} A text input with error message.
 */
export default function AppFormField({ name, width, ...otherProps }) {
  // Access Formik helpers and state
  const { setFieldTouched, handleChange, errors, touched } = useFormikContext();
  return (
    <>
      <TextInput
        onBlur={() => setFieldTouched(name)}
        onChangeText={handleChange(name)}
        {...otherProps}
        width={width}
      />
      {/* Show error message only if field has been touched and has an error message. */}
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </>
  );
}
