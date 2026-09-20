import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../store/store";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import { loginAuth, type login } from "../../slices/auth/thunk";
import {
  clearError,
  setError,
  type AuthState,
} from "../../slices/auth/authSlice";
import { validateEmail, validatePassword } from "../../Validation/basic";
import ErrorMessage from "../../Error/ErrorMessage";
import "../../styles/Auth/Register.css";
import { socialAuth } from "../../slices/auth/socialAuth";
import { useGoogleLogin } from "@react-oauth/google";

const Authindex = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { auth, error, loading } = useSelector(
    (state: { authlogin: AuthState }) => state.authlogin,
  );

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => dispatch(clearError()), 2000);
    return () => clearTimeout(timer);
  }, [error, dispatch]);

  useEffect(() => {
    if (auth?.status) navigate("/dashboard", { replace: true });
  }, [auth, navigate]);

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    onSuccess: ({ code }) => {
      dispatch(socialAuth({ provider: "google", code }));
    },
    onError: () => {
      dispatch(setError("Google sign-in was cancelled"));
    },
  });

  return (
    <div className="login-container">
      <Formik
        initialValues={{ password: "", email: "" }}
        onSubmit={async (values) => {
          const credentials: login = {
            username: values.email,
            password: values.password,
          };

          await dispatch(loginAuth(credentials));
        }}
      >
        {({ errors, touched }) => (
          <Form className="login-form">
            <h2>Sign In</h2>
            <ErrorMessage message={error} />
            <label htmlFor="email">Email</label>
            <Field name="email" validate={validateEmail} />
            {touched.email && errors.email && (
              <ErrorMessage message={errors.email} />
            )}
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <Field
                name="password"
                type={showPassword ? "text" : "password"}
                validate={validatePassword}
              />

              <span
                className="toggle-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {touched.password && errors.password && (
              <ErrorMessage message={errors.password} />
            )}
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? (
                <>
                  <span className="spinner" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
            <p className="divider">or continue with</p>
            <div className="social-buttons">
              <button
                type="button"
                disabled={loading}
                onClick={() => googleLogin()}
              >
                Google
              </button>
              <button type="button" disabled title="Coming soon">
                GitHub
              </button>
              <button type="button" disabled title="Coming soon">
                Facebook
              </button>
            </div>
            <p className="register">
              I don't have an account?{" "}
              <a href="/register-newuser">Register for free</a>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Authindex;
