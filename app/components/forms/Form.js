import { Formik } from "formik";

/**
 * Custom form wrapper around Formik to avoid code duplication.
 * @param {Object} initialValues - default values for each field
 * @param {Function} onSubmit - Callback when form is submitted
 * @param {Object} validationSchema - Yup validation rules
 * @param {React.ReactNode} children - Fields and button to render inside the form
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
