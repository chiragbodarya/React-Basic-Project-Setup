import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { loginSchema, type LoginFormValues } from '../schemas/validationSchemas';
import FormField from '../components/FormField';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const initialValues: LoginFormValues = {
    email: '',
    password: '',
  };

  const handleLogin = (values: LoginFormValues, { setSubmitting }: any) => {
    console.log('Login attempt:', values);
    // Simulate API call
    setTimeout(() => {
      // Simple login logic - just navigate to dashboard
      navigate('/dashboard');
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="bg-surface p-8 rounded-xl shadow-theme border border-border w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-primary">Login</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={loginSchema}
          onSubmit={handleLogin}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-4">
                <Field name="email">
                  {(fieldProps: any) => (
                    <FormField
                      {...fieldProps}
                      label="Email"
                      type="email"
                      placeholder="Enter your email"
                    />
                  )}
                </Field>
              </div>
              <div className="mb-6">
                <Field name="password">
                  {(fieldProps: any) => (
                    <FormField
                      {...fieldProps}
                      label="Password"
                      type="password"
                      placeholder="Enter your password"
                    />
                  )}
                </Field>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent hover:opacity-80 disabled:opacity-50 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                {isSubmitting ? 'Logging in...' : 'Login'}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
