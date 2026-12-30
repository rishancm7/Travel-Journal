
import { createContext, useContext, useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function showToast(message, type = "success") {
    setToast({
      message,
      type,
      id: Date.now(),
    });
  }

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  function closeToast() {
    setToast(null);
  }

  const isSuccess = toast?.type === "success";

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <div
          role="status"
          className="fixed top-5 right-5 z-[100] w-[calc(100%-2.5rem)] sm:w-auto sm:min-w-[320px] max-w-md"
        >
          <div
            className={`flex items-center gap-3 p-4 rounded-2xl shadow-xl border backdrop-blur-xl transition-all duration-300 ${
              isSuccess
                ? "bg-white dark:bg-slate-900 border-[#dce9df] dark:border-slate-700"
                : "bg-white dark:bg-slate-900 border-red-200 dark:border-red-900"
            }`}
          >
            <div
              className={`shrink-0 ${
                isSuccess
                  ? "text-[#315c43] dark:text-emerald-400"
                  : "text-red-500"
              }`}
            >
              {isSuccess ? (
                <CheckCircle2 size={25} />
              ) : (
                <AlertCircle size={25} />
              )}
            </div>

            <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100">
              {toast.message}
            </p>

            <button
              onClick={closeToast}
              aria-label="Close notification"
              className="shrink-0 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
