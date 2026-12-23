'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/button';
import { lessonById, stages } from '@/features/lessons/curriculum';
import { addNote, deleteNote, editNote, useLocalJourney } from '@/features/progress/store';
import type { PersonalNote } from '@/lib/storage/model';

const formatter = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' });

function NoteCard({ note, lessonId, open, select }: { note: PersonalNote; lessonId?: string; open: boolean; select: () => void }) {
  const [preview, setPreview] = useState(false);
  const lesson = lessonById.get(note.lessonId);
  return <article className="note-card">
    <div className="note-heading">
      <button className="note-title" aria-expanded={open} aria-controls={`editor-${note.id}`} onClick={select}>{note.title || 'Ghi chú chưa có tiêu đề'}</button>
      <Button variant="ghost" className="icon-button" aria-label={`Xóa ${note.title || 'ghi chú chưa có tiêu đề'}`} onClick={() => {
        if (window.confirm('Xóa ghi chú này?')) deleteNote(note.id);
      }}><Trash2 /></Button>
    </div>
    {!lessonId && lesson ? <Link className="text-link" href={`/learn/${lesson.id}#notes`}>{lesson.title}</Link> : null}
    <p className="note-date">Tạo <time dateTime={note.createdAt}>{formatter.format(new Date(note.createdAt))}</time> · Cập nhật <time dateTime={note.updatedAt}>{formatter.format(new Date(note.updatedAt))}</time></p>
    <div className="note-editor" id={`editor-${note.id}`} hidden={!open}>
      <label>Tiêu đề<input name="note-title" autoComplete="off" value={note.title} maxLength={200} onChange={(event) => editNote(note.id, { title: event.target.value })} /></label>
      <div className="filters" role="group" aria-label="Chế độ soạn ghi chú">
        <button aria-pressed={!preview} onClick={() => setPreview(false)}>Soạn Markdown</button>
        <button aria-pressed={preview} onClick={() => setPreview(true)}>Xem trước</button>
      </div>
      {preview ? <div className="markdown note-preview">{note.content ? <ReactMarkdown skipHtml disallowedElements={['img']} remarkPlugins={[remarkGfm]}>{note.content}</ReactMarkdown> : 'Ghi chú chưa có nội dung.'}</div>
        : <label>Nội dung<textarea name="note-content" rows={8} value={note.content} maxLength={100000} spellCheck={false} onChange={(event) => editNote(note.id, { content: event.target.value })} /></label>}
    </div>
  </article>;
}

export function Notes({ lessonId }: { lessonId?: string }) {
  const { data, save } = useLocalJourney();
  const [editing, setEditing] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState('');
  const [newest, setNewest] = useState(true);
  const query = search.trim().toLocaleLowerCase('vi');
  const notes = data.notes.filter((note) =>
    (!lessonId || note.lessonId === lessonId) &&
    (!stage || lessonById.get(note.lessonId)?.stageId === stage) &&
    (note.id === editing || `${note.title} ${note.content}`.toLocaleLowerCase('vi').includes(query))
  ).toSorted((a, b) => newest ? b.updatedAt.localeCompare(a.updatedAt) : a.updatedAt.localeCompare(b.updatedAt));

  return <div className="notes">
    {lessonId ? <Button variant="primary" disabled={save === 'loading'} onClick={() => setEditing(addNote(lessonId))}><Plus /> Tạo ghi chú</Button> :
      <div className="notes-toolbar">
        <label className="field-search"><Search aria-hidden="true" /><input aria-label="Tìm ghi chú" placeholder="Tìm tiêu đề hoặc nội dung…" value={search} onChange={(event) => { setSearch(event.target.value); setEditing(null); }} /></label>
        <select aria-label="Lọc ghi chú theo chặng" value={stage} onChange={(event) => setStage(event.target.value)}><option value="">Tất cả chặng</option>{stages.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
        <select aria-label="Sắp xếp ghi chú" value={newest ? 'new' : 'old'} onChange={(event) => setNewest(event.target.value === 'new')}><option value="new">Cập nhật gần nhất</option><option value="old">Cập nhật cũ nhất</option></select>
      </div>}
    {notes.length === 0 ? <p className="empty">{save === 'loading' ? 'Đang tải ghi chú…' : search || stage ? 'Không có ghi chú phù hợp.' : 'Chưa có ghi chú. Bạn có thể tạo ghi chú trong từng bài học.'}</p> : null}
    {notes.map((note) => <NoteCard key={note.id} note={note} lessonId={lessonId} open={editing === note.id}
      select={() => setEditing(editing === note.id ? null : note.id)} />)}
  </div>;
}
