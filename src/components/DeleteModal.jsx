
import { AlertTriangle, X } from "lucide-react";

function DeleteModal({ isOpen, onClose, onConfirm, tripTitle }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">

      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl">

        <div className="flex items-center justify-between mb-5">
          <div className="bg-red-100 dark:bg-red-950 p-3 rounded-full text-red-600">
            <AlertTriangle size={25} />
          </div>

          <button
            onClick={onClose}
            aria-label="Close confirmation"
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Delete this trip?
        </h2>

        <p className="text-slate-500 dark:text-slate-400 mt-3">
          Are you sure you want to delete
          <span className="font-semibold text-slate-900 dark:text-white">
            {" "}{tripTitle}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="flex gap-3 mt-7">

          <button
            onClick={onClose}
            className="flex-1 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition"
          >
            Delete Trip
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteModal;
