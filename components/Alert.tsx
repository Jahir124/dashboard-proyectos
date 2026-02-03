
interface AlertProps {
  type: 'success' | 'error';
  message: string;
  onClose?: () => void;
}

export default function Alert({ type, message, onClose }: AlertProps) {
  const styles = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
  };

  return (
    <div className={`p-4 rounded-lg border ${styles[type]} flex items-center justify-between`}>
      <p className="font-medium">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-xl font-bold hover:opacity-70"
          aria-label="Cerrar"
        >
          ×
        </button>
      )}
    </div>
  );
}