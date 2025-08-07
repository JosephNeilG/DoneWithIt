import { useFormikContext } from "formik";

import Button from "../Button";

/**
 * DOCU: This function renders a button that triggers Formik's form submission.
 * @param {string} title The text to display on the button.
 * @returns {JSX.Element} A button that calls Formik's handleSubmit when pressed.
 */
export default function SubmitButton({ title }) {
  const { handleSubmit } = useFormikContext();

  return <Button title={title} onPress={handleSubmit} />;
}
