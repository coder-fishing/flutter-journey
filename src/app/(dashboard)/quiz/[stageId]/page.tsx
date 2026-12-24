import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronRight } from 'lucide-react';
import { stageById, stages } from '@/features/lessons/curriculum';
import { publicQuestions } from '@/features/quizzes/bank';
import { Quiz } from '@/features/quizzes/quiz';

type QuizPageProps = { params: Promise<{ stageId: string }> };

export function generateStaticParams() {
  return stages.map(({ id }) => ({ stageId: id }));
}

export async function generateMetadata({ params }: QuizPageProps): Promise<Metadata> {
  const stage = stageById.get((await params).stageId);
  return { title: stage ? `Trắc nghiệm ${stage.title}` : 'Không tìm thấy trắc nghiệm' };
}

export default function QuizPage({ params }: QuizPageProps) {
  return <Suspense fallback={<p className="panel" role="status">Đang tải trắc nghiệm…</p>}>
    <StageQuiz params={params} />
  </Suspense>;
}

async function StageQuiz({ params }: QuizPageProps) {
  const { stageId } = await params;
  const stage = stageById.get(stageId);
  const questions = publicQuestions(stageId);
  if (!stage || !questions) notFound();

  return <div className="quiz-page">
    <nav className="breadcrumb" aria-label="Bạn đang ở">
      <Link href="/roadmap">Lộ trình</Link><ChevronRight aria-hidden="true" />
      <Link href={`/roadmap#${stage.id}`}>{stage.title}</Link><ChevronRight aria-hidden="true" />
      <span aria-current="page">Trắc nghiệm</span>
    </nav>
    <h1>Trắc nghiệm {stage.title}</h1>
    <p className="page-intro">Chọn một đáp án cho mỗi câu. Bạn có thể xem lời giải sau khi nộp bài.</p>
    <Quiz key={stageId} stageId={stageId} questions={questions} />
  </div>;
}
