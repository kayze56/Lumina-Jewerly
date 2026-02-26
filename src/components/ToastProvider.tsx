import { Toaster } from 'sonner';

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#1A1A1A',
          color: '#fff',
          border: 'none',
          borderRadius: '0',
        },
      }}
    />
  );
}
