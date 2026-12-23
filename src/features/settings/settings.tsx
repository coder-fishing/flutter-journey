'use client';

import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { initialData, parseBackup, type UserData, type UserPreferences } from '@/lib/storage/model';
import { restoreData, setPreferences, useLocalJourney } from '@/features/progress/store';

export function JourneySettings() {
  const { data, save } = useLocalJourney();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<UserData>();
  const [message, setMessage] = useState('');

  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flutter-journey-backup.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="settings">
    <section className="panel"><h2>Giao diện</h2>
      <label>Chế độ hiển thị<select value={data.preferences.theme} disabled={save === 'loading'} onChange={(event) => setPreferences({ theme: event.target.value as UserPreferences['theme'] })}>
        <option value="system">Theo hệ thống</option><option value="light">Sáng</option><option value="dark">Tối</option>
      </select></label>
    </section>
    <section className="panel"><h2>Sao lưu và khôi phục</h2>
      <p>Tiến độ, ghi chú và tùy chọn được lưu trên trình duyệt này.</p>
      <div className="button-row">
        <Button disabled={save === 'loading'} onClick={exportData}><Download /> Xuất JSON</Button>
        <Button disabled={save === 'loading'} onClick={() => input.current?.click()}><Upload /> Chọn tệp JSON</Button>
      </div>
      <input ref={input} type="file" hidden accept=".json,application/json" onChange={async (event) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        setPending(undefined);
        setMessage('');
        if (!file) return;
        try {
          if (file.size > 10_000_000) throw new Error('File too large');
          setPending(parseBackup(await file.text()));
        } catch {
          setMessage('Tệp sao lưu không hợp lệ hoặc vượt quá 10 MB.');
        }
      }} />
      {pending ? <div className="restore-confirm"><p>Thay thế dữ liệu hiện tại bằng bản sao lưu có {Object.keys(pending.progress).length} mục tiến độ và {pending.notes.length} ghi chú?</p>
        <div className="button-row"><Button variant="primary" onClick={() => { restoreData(pending); setPending(undefined); setMessage('Đã nạp bản sao lưu. Xem trạng thái lưu trên thanh điều hướng.'); }}>Xác nhận thay thế</Button>
          <Button onClick={() => setPending(undefined)}>Hủy</Button></div></div> : null}
      <p role="status">{message}</p>
    </section>
    <section className="panel"><h2>Xóa dữ liệu</h2><p>Xóa tiến độ, ghi chú và tùy chọn trên trình duyệt này.</p>
      <Button variant="danger" disabled={save === 'loading'} onClick={() => {
        if (window.confirm('Xóa toàn bộ dữ liệu học tập trên trình duyệt này?')) { restoreData(initialData(false)); setPending(undefined); setMessage(''); }
      }}>Xóa toàn bộ dữ liệu</Button>
    </section>
  </div>;
}
