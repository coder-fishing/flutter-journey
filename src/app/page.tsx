import Link from 'next/link';
import { ArrowDownRight, ArrowRight, BookOpen, ChevronDown, Code2 } from 'lucide-react';
import { lessons, stages } from '@/features/lessons/curriculum';

export default function HomePage() {
  return <main className="public-home">
    <header className="public-header">
      <Link className="brand" href="/" aria-label="Flutter Journey, trang chủ">
        <span className="brand-icon"><Code2 aria-hidden="true" /></span>Flutter Journey
      </Link>
      <nav aria-label="Điều hướng chính">
        <Link className="public-header-link" href="/account">Đăng nhập</Link>
        <Link className="button button-primary" href="/roadmap">Vào lộ trình <ArrowRight aria-hidden="true" /></Link>
      </nav>
    </header>

    <section className="public-hero" aria-labelledby="home-title">
      <div className="public-hero-copy">
        <p className="hero-label">LỘ TRÌNH FLUTTER BẰNG TIẾNG VIỆT</p>
        <h1 id="home-title">Từng bước xây ứng dụng Flutter vững chắc.</h1>
        <p>Từ widget đầu tiên đến kiểm thử và phát hành. Xem toàn bộ bản đồ bài học, chọn một chặng rồi bắt đầu theo nhịp của bạn.</p>
        <div className="public-hero-actions">
          <Link className="button button-primary" href="/roadmap">Bắt đầu học <ArrowRight aria-hidden="true" /></Link>
          <a className="public-secondary-link" href="#lesson-map">Xem sơ đồ bài học <ArrowDownRight aria-hidden="true" /></a>
        </div>
        <div className="public-hero-meta"><BookOpen aria-hidden="true" /><span>{stages.length} chặng học</span><span aria-hidden="true">·</span><span>{lessons.length} bài học</span></div>
      </div>
      <aside className="public-hero-note" aria-label="Nội dung lộ trình">
        <span className="public-note-eyebrow">BẠN SẼ ĐI QUA</span>
        <strong>Giao diện</strong><span className="public-note-line" />
        <strong>State & kiến trúc</strong><span className="public-note-line" />
        <strong>Kiểm thử & phát hành</strong>
      </aside>
    </section>

    <section className="public-map-section" id="lesson-map" aria-labelledby="lesson-map-title">
      <div className="public-map-heading">
        <div><p className="public-kicker">BẢN ĐỒ HỌC TẬP</p><h2 id="lesson-map-title">Các bài học nối tiếp nhau</h2>
          <p>Mở một chặng để xem từng bài. Chọn tên bài để vào thẳng nội dung.</p></div>
        <Link className="public-map-cta" href="/roadmap">Theo dõi tiến độ <ArrowRight aria-hidden="true" /></Link>
      </div>
      <ol className="public-lesson-map">
        {stages.map((stage, index) => <li className="public-map-stage" key={stage.id}>
          <details>
            <summary aria-label={`${String(index + 1).padStart(2, '0')} ${stage.title}, ${stage.lessons.length} bài học`}>
              <span className="public-map-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="public-map-stage-copy"><strong>{stage.title}</strong><span>{stage.lessons.length} bài học</span></span>
              <ChevronDown className="public-map-chevron" aria-hidden="true" />
            </summary>
            <p className="public-map-description">{stage.description}</p>
            <ul className="public-map-lessons">
              {stage.lessons.map((lesson) => <li key={lesson.id}><Link href={`/learn/${lesson.id}`}><span>{lesson.title}</span><ArrowDownRight aria-hidden="true" /></Link></li>)}
            </ul>
          </details>
        </li>)}
      </ol>
    </section>

    <footer className="public-footer"><span>Flutter Journey</span><Link href="/roadmap">Mở lộ trình học <ArrowRight aria-hidden="true" /></Link></footer>
  </main>;
}
