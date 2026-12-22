'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CopyCode({ code }: { code: string }) {
  const [message, setMessage] = useState('');
  return <Button variant="ghost" onClick={async () => {
    try { await navigator.clipboard.writeText(code); setMessage('Đã sao chép'); }
    catch { setMessage('Không sao chép được'); }
  }}><Copy /><span aria-live="polite">{message || 'Sao chép'}</span></Button>;
}
