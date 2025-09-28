import React from 'react';
import type { FieldInputProps, FormikProps } from 'formik';

interface FormFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  className?: string;
  rows?: number;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  type = 'text',
  placeholder,
  field,
  form,
  className = '',
  rows,
}) => {
  const { name } = field;
  const { errors, touched } = form;
  const hasError = errors[name] && touched[name];

  const baseInputClasses = `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 ${
    hasError
      ? 'border-red-500 bg-red-50'
      : 'border-border bg-surface'
  } text-primary`;

  const inputClasses = `${baseInputClasses} ${className}`;

  return (
    <div>
      <label className="block text-sm font-medium text-primary mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          {...field}
          rows={rows || 4}
          className={inputClasses}
          placeholder={placeholder}
        />
      ) : (
        <input
          {...field}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
        />
      )}
      {hasError && (
        <p className="mt-1 text-sm text-red-600">{errors[name] as string}</p>
      )}
    </div>
  );
};

export default FormField;
