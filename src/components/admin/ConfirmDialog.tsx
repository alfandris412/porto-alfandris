'use client';

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm p-6 rounded-2xl" style={{ backgroundColor: '#1F1F2A', border: '1px solid #2A2A3A' }}>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm mb-6" style={{ color: '#9B9BAE' }}>{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[#9B9BAE] hover:text-white transition-colors"
                  style={{ border: '1px solid #2A2A3A' }}>
            Batal
          </button>
          <button onClick={onConfirm}
                  className="px-4 py-2 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors">
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
