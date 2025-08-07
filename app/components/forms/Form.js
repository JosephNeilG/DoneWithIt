import { Formik } from "formik";

/**
 * DOCU: This function renders a wrapper component around Formik that set up
 * form context and handles validation and submission.
 * @param {Object} initialValues The initial values for the form fields.
 * @param {Function} onSubmit Function to call when the form is sumitted.
 * @param {Object} validationSchema Yup validation schema for form validation.
 * @param {React.ReactNode} children The form fields or components to be rendered inside the form.
 * @returns
 */
export default function AppForm({
  initialValues,
  onSubmit,
  validationSchema,
  children,
}) {
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {() => <>{children}</>}
    </Formik>
  );
}
