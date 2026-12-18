import { Notes } from '@/features/notes/notes';

export const metadata = { title: 'Tất cả ghi chú' };

export default function NotesPage() {
  return <><h1>Tất cả ghi chú</h1><p className="page-intro">Tìm lại ghi chú cá nhân theo bài học hoặc chặng.</p><Notes /></>;
}
