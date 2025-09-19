import React from "react";
import { AlertCircle, X } from "lucide-react"; // lightweight icon library

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="flex items-start gap-3 bg-red-100 border-l-4 border-red-500 p-4 rounded-xl shadow-sm mb-4">
      {/* Icon */}
      <AlertCircle className="text-red-600 w-6 h-6 mt-0.5" />

      {/* Message Content */}
      <div className="flex-1">
        <p className="text-sm font-medium text-red-800">{message}</p>
      </div>

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-red-200 text-red-700 transition"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
