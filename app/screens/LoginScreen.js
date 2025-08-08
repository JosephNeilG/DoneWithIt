import { Image, Platform, StyleSheet, TouchableOpacity } from "react-native";
import * as Yup from "yup";

import Screen from "../components/Screen";
import { Form, FormField, SubmitButton } from "../components/forms";
import Text from "../components/Text";
import colors from "../config/colors";
import AuthenticationOptions from "../components/AuthenticationOptions";

/**
 * DOCU: Validation schema for the login form using Yup.
 * - Ensures email is valid and required.
 * - Ensures password is at least characters and required.
 */
const validationSchema = Yup.object().shape({
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().min(4).label("Password"),
});

/**
 * DOCU: This function renders the login screen with email and password fields,
 * using validation schema and custom reusable components.
 */
export default function LoginScreen() {
  return (
    <Screen style={styles.container}>
      <Image style={styles.logo} source={require("../assets/logo-red.png")} />
      <Form
        initialValues={{ email: "", password: "" }}
        onSubmit={(values) => console.log(values)}
        validationSchema={validationSchema}
      >
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="email"
          name="email"
          keyboardType="email-address"
          placeholder="Email"
          textContentType="emailAddress"
        />
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="lock"
          name="password"
          placeholder="Password"
          secureTextEntry={true}
          textContentType="password"
        />
        <TouchableOpacity>
          <Text style={styles.forgotPWText}>Forgot password?</Text>
        </TouchableOpacity>
        <SubmitButton title="Login" />
      </Form>
      <AuthenticationOptions actionText="Log In" style={styles.authContainer} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  authContainer: {},
  container: {
    padding: Platform.OS === "android" ? 5 : 10,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  forgotPWText: {
    color: colors.primary,
    textDecorationLine: "underline",
    fontSize: 15,
    marginTop: 5,
    marginBottom: 20,
    textAlign: "right",
  },
});
