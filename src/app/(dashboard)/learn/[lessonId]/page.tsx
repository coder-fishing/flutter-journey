import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, ClipboardList } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/features/lessons/code-block';
import { DartPadExample } from '@/features/lessons/dartpad-example';
import { hasDartPadExample } from '@/features/lessons/dartpad-catalog';
import { lessonById, lessons, stageById } from '@/features/lessons/curriculum';
import { materials } from '@/features/lessons/materials';
import { LessonControls } from '@/features/lessons/lesson-controls';
import { NextLesson } from '@/features/lessons/next-lesson';
import { Notes } from '@/features/notes/notes';

const sections = [
  ['overview', 'Tổng quan'], ['theory', 'Lý thuyết'], ['examples', 'Ví dụ'],
  ['comparison', 'So sánh React Native'], ['practice', 'Thực hành'], ['notes', 'Ghi chú của tôi'],
];

type LessonPageProps = { params: Promise<{ lessonId: string }> };

export function generateStaticParams() {
  return lessons.map(({ id }) => ({ lessonId: id }));
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { lessonId } = await params;
  return { title: lessonById.get(lessonId)?.title ?? 'Không tìm thấy bài học' };
}

export default function LessonPage({ params }: LessonPageProps) {
  return <Suspense fallback={<p className="panel" role="status">Đang tải bài học…</p>}>
    <LessonContent params={params} />
  </Suspense>;
}

async function LessonContent({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = lessonById.get(lessonId);
  const content = materials.get(lessonId);
  if (!lesson || !content) notFound();
  const index = lessons.findIndex(({ id }) => id === lessonId);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const stage = stageById.get(lesson.stageId)!;
  return <>
    <nav className="breadcrumb" aria-label="Bạn đang ở"><Link href="/roadmap">Lộ trình</Link><ChevronRight /><Link href={`/roadmap#${stage.id}`}>{stage.title}</Link></nav>
    <div className="lesson-heading"><h1>{lesson.title}</h1><LessonControls lessonId={lessonId} /></div>
    <div className="lesson-grid">
      <div className="lesson-body">
        <section id="overview" className="lesson-section markdown"><h2>Tổng quan</h2><ReactMarkdown>{content.definition}</ReactMarkdown><h3>Ứng dụng</h3><ReactMarkdown>{content.scenario}</ReactMarkdown></section>
        <section id="theory" className="lesson-section markdown"><h2>Lý thuyết</h2><ReactMarkdown>{content.theory}</ReactMarkdown><h3>Lỗi thường gặp</h3><ReactMarkdown>{content.mistake}</ReactMarkdown></section>
        <section id="examples" className="lesson-section"><h2>Ví dụ</h2><p>{content.scenario}</p><CodeBlock example={content.example} />
          <p>{content.explanation}</p><h3>Kết quả mong đợi</h3><p>{content.result}</p>
          {hasDartPadExample(lesson.id) ? <DartPadExample key={lesson.id} lessonId={lesson.id} title={lesson.title} /> : null}
        </section>
        {content.comparison ? <section id="comparison" className="lesson-section"><h2>So sánh React Native</h2>
          <p>{content.comparison.analogy}</p><p>{content.comparison.difference}</p>
          <div className="compare-grid"><CodeBlock example={content.example} /><CodeBlock example={content.comparison.example} /></div>
        </section> : null}
        <section id="practice" className="lesson-section"><h2>Thực hành</h2><p>{content.exercise.task}</p><h3>Kết quả mong đợi</h3><p>{content.exercise.expected}</p>
          <details><summary>Lời giải gợi ý</summary><p>{content.exercise.solution}</p></details>
          <h3>Tóm tắt</h3><p>{content.summary}</p><a className="text-link" href={content.source}>Tài liệu chính thức</a>
        </section>
        <section id="notes" className="lesson-section"><h2>Ghi chú của tôi</h2><Notes lessonId={lessonId} /></section>
        {stage.lessons.at(-1)?.id === lessonId && <section className="panel quiz-lesson-cta" aria-labelledby="chapter-quiz-title">
          <div><h2 id="chapter-quiz-title">Trắc nghiệm cuối chặng</h2><p>Ôn lại kiến thức của chặng {stage.title}.</p></div>
          <Button asChild><Link href={`/quiz/${stage.id}`}><ClipboardList aria-hidden="true" /> Làm trắc nghiệm</Link></Button>
        </section>}
        <nav className="lesson-pager" aria-label="Các bài liền kề">
          <Button asChild><Link href={previous ? `/learn/${previous.id}` : '/roadmap'}><ArrowLeft />{previous ? 'Bài trước' : 'Về lộ trình'}</Link></Button>
          {previous ? <Button asChild variant="ghost"><Link href="/roadmap">Về lộ trình</Link></Button> : null}
          {next ? <NextLesson lessonId={lessonId} lessonTitle={lesson.title} nextId={next.id} nextTitle={next.title} /> : null}
        </nav>
      </div>
      <nav aria-label="Nội dung bài học" className="lesson-outline">{sections.filter(([id]) => id !== 'comparison' || content.comparison).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    </div>
  </>;
}
