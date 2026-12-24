'use client';

import { useEffect, useState } from 'react';
import { fundamentalsEntrypoints } from './dartpad-catalog';

export function DartPadExample({ lessonId, title }: { lessonId: string; title: string }) {
  const [pad, setPad] = useState<{ embedded: string; standalone: string } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadExample() {
      try {
        const archivePath = lessonId in fundamentalsEntrypoints
          ? '/dartpad/flutter-fundamentals.tar.gz'
          : '/dartpad/flutter-journey.tar.gz';
        const response = await fetch(archivePath, { signal: controller.signal });
        if (!response.ok) throw new Error('Example archive unavailable');
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (controller.signal.aborted) return;
        // Give DartPad the archive bytes so the iframe needs no access to the host origin.
        const archive = `data:application/gzip;base64,${btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''))}`;
        const entrypoint = fundamentalsEntrypoints[lessonId] ?? `lib/${lessonId.replaceAll('-', '_')}.dart`;
        const url = new URL('https://dartpad.dev/');
        url.search = new URLSearchParams({ url: archive, file: entrypoint, entrypoint, sdk: 'flutter' }).toString();
        const standalone = url.href;
        url.searchParams.set('embed', 'true');
        setPad({ embedded: url.href, standalone });
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }

    void loadExample();
    return () => controller.abort();
  }, [lessonId]);

  return <div className="dartpad-example">
    <h3>Chạy thử với DartPad</h3>
    {lessonId === 'hot-reload' ? <p>Sửa nhãn bộ đếm rồi bấm Run để xem mã mới. Để quan sát trạng thái được giữ qua hot reload, hãy chạy ví dụ bằng Flutter SDK trên máy.</p>
      : <p>Chỉnh mã trong trình soạn thảo rồi bấm Run để xem kết quả.</p>}
    {pad ? <>
      <a className="text-link" href={pad.standalone} target="_blank" rel="noreferrer">Mở DartPad trong tab mới</a>
      <iframe loading="lazy" src={pad.embedded} title={`DartPad · ${title}`} allow="clipboard-read; clipboard-write" referrerPolicy="no-referrer" />
    </> : error
      ? <p className="error-text" role="alert">Chưa tải được mã ví dụ. Hãy tải lại trang để thử lại.</p>
      : <p role="status">Đang tải DartPad…</p>}
  </div>;
}
