import React from "react";
import { Formik, Form, Field } from "formik";
import { contactSchema, type ContactFormValues } from "../schemas/validationSchemas";
import FormField from "../components/FormField";

const Dashboard: React.FC = () => {
  const initialValues: ContactFormValues = {
    name: '',
    email: '',
    message: '',
  };

  const handleSubmit = (values: ContactFormValues, { setSubmitting, resetForm }: any) => {
    console.log('Form submitted:', values);
    // Simulate API call
    setTimeout(() => {
      alert('Form submitted successfully!');
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-surface rounded-xl shadow-theme p-6 border border-border hover:shadow-theme-lg transition-shadow duration-300 mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Dashboard
          </h1>
          <p className="text-muted text-lg">
            Welcome to your modern dashboard with Tailwind CSS!
          </p>
        </div>

        <div className="bg-surface rounded-xl shadow-theme p-6 border border-border hover:shadow-theme-lg transition-shadow duration-300 mt-8">
          <h3 className="text-2xl font-semibold text-primary mb-4">
            Contact Form
          </h3>
          <Formik
            initialValues={initialValues}
            validationSchema={contactSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, resetForm }) => (
              <Form className="space-y-4">
                <Field name="name">
                  {(fieldProps: any) => (
                    <FormField
                      {...fieldProps}
                      label="Name"
                      placeholder="Enter your name"
                    />
                  )}
                </Field>
                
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
                
                <Field name="message">
                  {(fieldProps: any) => (
                    <FormField
                      {...fieldProps}
                      label="Message"
                      type="textarea"
                      placeholder="Enter your message"
                      rows={4}
                    />
                  )}
                </Field>
                
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:opacity-80 disabled:opacity-50 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => resetForm()}
                    className="bg-primary hover:opacity-80 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    Cancel
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
