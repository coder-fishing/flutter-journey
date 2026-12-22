import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return <section className="panel"><h1>Không tìm thấy bài học</h1><p>Kiểm tra đường dẫn hoặc chọn một bài trong lộ trình.</p>
    <Button asChild><Link href="/roadmap">Về lộ trình</Link></Button></section>;
}
