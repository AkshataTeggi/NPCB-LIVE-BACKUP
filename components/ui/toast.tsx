// app/components/ui/toast.tsx

"use client"

import { ToastContainer, toast as reactToast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css" // Import Toastify CSS

// This will wrap the React Toastify's ToastContainer to make it easier to use
export function Toast() {
  return <ToastContainer position="top-right" autoClose={5000} hideProgressBar newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
}

// Custom toast function to simplify usage
export const toast = {
  success: (message: string) => {
    reactToast.success(message)
  },
  error: (message: string) => {
    reactToast.error(message)
  },
  info: (message: string) => {
    reactToast.info(message)
  },
  warning: (message: string) => {
    reactToast.warning(message)
  },
}
