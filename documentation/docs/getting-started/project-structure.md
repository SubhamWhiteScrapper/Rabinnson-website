---
id: project-structure
title: Project Structure
sidebar_label: Project Structure
---

# 📘 Project Structure

The project uses **React + TypeScript + Vite**.  
Below is the folder and file structure inside the `src/` directory:

---

### Explanation

- **`assets/`** → Static files such as images, fonts, SVGs.  
- **`components/`** → Small, reusable UI parts (button, input, card).  
- **`context/`** → Global state management using React Context API.  
- **`hooks/`** → Custom reusable hooks for logic separation.  
- **`layouts/`** → Common page wrappers (e.g., DashboardLayout, AuthLayout).  
- **`page-section/`** → Larger UI sections for building pages.  
- **`pages/`** → Route-level components (`/home`, `/about`, `/login`).  
- **`routes/`** → Centralized routes config (React Router v6 recommended).  
- **`theme/`** → Configurable theme values (colors, fonts, spacing).  
- **`utils/`** → Helper functions and constants used across the app.  
- **`main.tsx`** → App entry point, renders the React app.  
- **`App.tsx`** → Root component with global layout (router, providers).  

---