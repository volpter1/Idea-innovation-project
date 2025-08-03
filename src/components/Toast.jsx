import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

const Toast = () => {
  const { messages, removeToast } = useToast();

  if (messages.length === 0) return null;

  return (
    <div className="fixed top-24 right-4 z-50 space-y-2">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`max-w-sm p-4 rounded-lg shadow-lg bg-white dark:bg-gray-800 border-l-4 ${
            message.type === 'success' ? 'border-green-500' :
            message.type === 'error' ? 'border-red-500' :
            'border-blue-500'
          } animate-slide-in`}
        >
          <div className="flex items-start space-x-3">
            {message.type === 'success' && <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />}
            {message.type === 'error' && <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />}
            {message.type === 'info' && <Info className="h-5 w-5 text-blue-500 mt-0.5" />}
            
            <div className="flex-1">
              <p className="text-sm text-gray-900 dark:text-white">{message.message}</p>
            </div>
            
            <button
              onClick={() => removeToast(message.id)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Toast;