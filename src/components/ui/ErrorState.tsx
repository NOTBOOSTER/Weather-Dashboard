import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <AlertCircle className="text-muted w-5 h-5" />
      <p className="font-mono text-sm text-muted mt-3 max-w-sm">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 border border-border rounded-xl text-xs font-mono text-white hover:bg-elevated transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
