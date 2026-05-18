'use client';

interface Props {
  labelId: string;
  labelEn: string;
  valueId: string;
  valueEn: string;
  onChangeId: (v: string) => void;
  onChangeEn: (v: string) => void;
  textarea?: boolean;
}

export default function BilingualInput({ labelId, labelEn, valueId, valueEn, onChangeId, onChangeEn, textarea }: Props) {
  const Input = textarea ? 'textarea' : 'input';
  const cls = `w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-[#6B6B80]
               outline-none focus:ring-2 focus:ring-[#C8FF00]/50 transition-all`;
  const style = { backgroundColor: '#1A1A22', border: '1px solid #2A2A3A' };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">🇮🇩 {labelId}</label>
        <Input value={valueId} onChange={(e: any) => onChangeId(e.target.value)}
          className={cls} style={style} rows={textarea ? 3 : undefined} />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1.5 text-[#9B9BAE]">🇬🇧 {labelEn}</label>
        <Input value={valueEn} onChange={(e: any) => onChangeEn(e.target.value)}
          className={cls} style={style} rows={textarea ? 3 : undefined} />
      </div>
    </div>
  );
}
