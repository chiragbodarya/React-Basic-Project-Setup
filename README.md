# 🚀 React TypeScript Starter Kit - Modern React 19 Template

A comprehensive, production-ready **React TypeScript boilerplate** that provides everything you need to start building modern web applications. This **React starter kit** eliminates the tedious setup process and gives you a solid foundation with best practices, modern tooling, and essential features pre-configured.

**Perfect for**: React developers, TypeScript projects, modern web apps, full-stack development, React tutorials, rapid prototyping, enterprise applications

## ✨ Why This React TypeScript Template?

Starting a new **React TypeScript project** from scratch can be time-consuming and error-prone. This **React boilerplate** saves you hours of setup time by providing:

- **Modern Tech Stack**: Latest React 19, TypeScript, Vite, and Tailwind CSS
- **Production-Ready**: ESLint, Prettier, and proper TypeScript configuration
- **Essential Features**: Routing, state management, theming, and form handling
- **Developer Experience**: Hot reload, type checking, and code formatting
- **Best Practices**: Organized folder structure and clean architecture

**Keywords**: React template, TypeScript React, React 2024, modern React setup, React starter kit, Vite React, Tailwind React, React boilerplate

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.1 | UI Library |
| **TypeScript** | 5.8.3 | Type Safety |
| **Vite** | 7.1.7 | Build Tool & Dev Server |
| **Tailwind CSS** | 4.1.13 | Styling Framework |
| **React Router** | 7.9.3 | Client-side Routing |
| **Redux Toolkit** | 2.9.0 | State Management |
| **Formik** | 2.4.6 | Form Handling |
| **Yup** | 1.7.1 | Form Validation |
| **ESLint** | 9.36.0 | Code Linting |
| **Prettier** | 3.6.2 | Code Formatting |

## 🎯 Features Included

### 🎨 **Modern UI & Styling**
- **Tailwind CSS 4** with custom theme configuration
- **Dark/Light Mode** with system preference detection
- **Responsive Design** utilities and components
- **Custom Color Palette** with semantic naming
- **Smooth Animations** and transitions

### 🧭 **Routing & Navigation**
- **React Router v7** with nested routes
- **Layout System** with header and sidebar
- **Protected Routes** structure ready
- **404 Handling** and error boundaries

### 📊 **State Management**
- **Redux Toolkit** configured with TypeScript
- **User Slice** example with actions and reducers
- **Type-safe** state management
- **DevTools** integration ready

### 📝 **Form Handling**
- **Formik** integration for form state
- **Yup** validation schemas
- **Reusable FormField** component
- **Error Handling** and validation display

### 🎭 **Theme System**
- **Context-based** theme management
- **LocalStorage** persistence
- **System Preference** detection
- **Smooth Transitions** between themes

### 🏗️ **Project Structure**
```
src/
├── components/          # Reusable UI components
│   ├── FormField.tsx   # Form input component
│   ├── ThemeDemo.tsx   # Theme showcase
│   └── ThemeSwitch.tsx # Theme toggle
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── layout/             # Layout components
│   ├── Header.tsx
│   ├── Layout.tsx
│   └── Sidebar.tsx
├── pages/              # Page components
│   ├── Dashboard.tsx
│   └── Login.tsx
├── routes/             # Routing configuration
│   └── index.tsx
├── schemas/            # Validation schemas
│   └── validationSchemas.ts
├── store/              # Redux store
│   ├── store.ts
│   └── userSlice.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/React-Basic-Project-Setup.git
   cd React-Basic-Project-Setup
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |
| `npm run format` | Format code with Prettier |

## 📖 Usage Guide

### 🎨 Using the Theme System

The project includes a comprehensive theme system with dark/light mode support:

```tsx
import { useTheme } from './contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}
```

### 📝 Creating Forms

Use the pre-configured Formik and Yup setup:

```tsx
import { Formik, Form } from 'formik';
import { loginSchema } from './schemas/validationSchemas';
import FormField from './components/FormField';

function LoginForm() {
  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={loginSchema}
      onSubmit={(values) => console.log(values)}
    >
      {({ field, form }) => (
        <Form>
          <FormField
            label="Email"
            type="email"
            field={field}
            form={form}
          />
          <FormField
            label="Password"
            type="password"
            field={field}
            form={form}
          />
          <button type="submit">Login</button>
        </Form>
      )}
    </Formik>
  );
}
```

### 🗂️ Adding New Routes

Extend the routing system:

```tsx
// src/routes/index.tsx
export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "new-page",
        element: <NewPage />, // Add your new page
      },
    ],
  },
  // ... other routes
];
```

### 🏪 State Management

Add new slices to Redux store:

```tsx
// src/store/newSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const newSlice = createSlice({
  name: 'newFeature',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setData, setLoading } = newSlice.actions;
export default newSlice.reducer;
```

## 🎨 Customization

### Tailwind Configuration

The project uses a custom Tailwind configuration with theme-aware colors:

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: '#000000',     // Black in light mode
      secondary: '#ffffff',   // White in light mode
      accent: '#1e3a8a',      // Navy blue
      // ... more colors
    }
  }
}
```

### Adding New Components

Follow the established patterns:

```tsx
// src/components/NewComponent.tsx
import React from 'react';

interface NewComponentProps {
  title: string;
  children?: React.ReactNode;
}

const NewComponent: React.FC<NewComponentProps> = ({ title, children }) => {
  return (
    <div className="bg-surface border border-border rounded-lg p-4">
      <h2 className="text-primary text-xl font-semibold mb-2">{title}</h2>
      {children}
    </div>
  );
};

export default NewComponent;
```

## 🔧 Configuration Files

### ESLint Configuration
- **TypeScript** support with strict rules
- **React Hooks** linting
- **React Refresh** for development
- **Customizable** rules for your team

### TypeScript Configuration
- **Strict mode** enabled
- **Path mapping** ready
- **Modern ES** features
- **React** JSX support

### Vite Configuration
- **React** plugin with Fast Refresh
- **Tailwind CSS** integration
- **Optimized** build settings
- **Development** server configuration

## 📦 Complete React TypeScript Package

### ✅ **Ready to Use - Modern React Stack**
- [x] **Modern React 19** setup with latest features
- [x] **TypeScript configuration** with strict mode
- [x] **Tailwind CSS** with custom theme
- [x] **React Router** for navigation
- [x] **Redux Toolkit** for state management
- [x] **Formik + Yup** for forms
- [x] **Dark/Light theme** system
- [x] **ESLint + Prettier** setup
- [x] **Responsive layout** components
- [x] **Form validation** schemas
- [x] **Example pages** and components

### 🚀 **Production Ready - Enterprise Grade**
- [x] **Optimized build** configuration
- [x] **Type safety** throughout
- [x] **Code quality** tools
- [x] **Modern browser** support
- [x] **Performance** optimizations
- [x] **SEO-friendly** structure
- [x] **Mobile responsive** design
- [x] **Accessibility** features
- [x] **Error handling** and boundaries

> **Perfect For**: React developers, TypeScript projects, modern web apps, full-stack development, React tutorials, rapid prototyping, enterprise applications, React boilerplate, React starter kit, React template, TypeScript React, Vite React, Tailwind React, React 2024, modern React setup

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The UI library
- [Vite](https://vitejs.dev/) - The build tool
- [Tailwind CSS](https://tailwindcss.com/) - The CSS framework
- [TypeScript](https://www.typescriptlang.org/) - The type system

## 📞 Support

If you have any questions or need help getting started:

- 📧 **Email**: your-email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/React-Basic-Project-Setup/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/your-username/React-Basic-Project-Setup/discussions)

---

**⭐ Star this repository if you find it helpful!**

*Happy coding! 🚀*