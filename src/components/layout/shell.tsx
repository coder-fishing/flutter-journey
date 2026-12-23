'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Circle, CloudOff, Code2, Map, Menu, Moon, NotebookPen, Search, Settings, Sun, UserRound, X } from 'lucide-react';
import { lessonById, searchLessons, stages } from '@/features/lessons/curriculum';
import { continueId, nextLesson, openStage, setPreferences, statusOf, useJourney } from '@/features/progress/store';
import { Button } from '@/components/ui/button';
import { statusLabels } from '@/lib/storage/model';

export function Shell({ children }: { children: ReactNode }) {
  const { data, save } = useJourney();
  const path = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [stageExpansion, setStageExpansion] = useState<Record<string, boolean>>({});
  const menuOpen = menuPath === path;
  const searchOpen = searchPath === path;
  const activeStage = lessonById.get(path.split('/')[2])?.stageId ?? nextLesson(data)?.stageId;
  const theme = data.preferences.theme;
  const results = searchOpen && query.trim() ? searchLessons(query).slice(0, 8) : null;

  useEffect(() => {
    if (save !== 'loading') document.documentElement.dataset.theme = theme;
  }, [save, theme]);

  useEffect(() => {
    if (!menuOpen) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setMenuPath(null);
      document.getElementById('mobile-menu-toggle')?.focus();
    }
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [menuOpen]);

  const nav = [
    { href: '/roadmap', label: 'Lộ trình', icon: Map },
    { href: `/learn/${continueId(data)}`, label: 'Tiếp tục học', icon: BookOpen },
    { href: '/notes', label: 'Tất cả ghi chú', icon: NotebookPen },
    { href: '/settings', label: 'Cài đặt', icon: Settings },
    { href: '/account', label: 'Tài khoản', icon: UserRound },
  ];

  return <>
    <a className="skip-link" href="#main">Bỏ qua điều hướng</a>
    <header className="topbar">
      <Button id="mobile-menu-toggle" variant="ghost" className="icon-button mobile-menu" aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={menuOpen} aria-controls="sidebar" onClick={() => setMenuPath(menuOpen ? null : path)}>
        {menuOpen ? <X /> : <Menu />}
      </Button>
      <Link href="/roadmap" className="brand" translate="no"><span className="brand-icon"><Code2 /></span><span>Flutter Journey</span></Link>
      <div className="header-actions">
        <div className="global-search" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setSearchPath(null);
        }} onKeyDown={(event) => { if (event.key === 'Escape') setSearchPath(null); }}>
          <Search aria-hidden="true" />
          <input type="search" name="lesson-search" autoComplete="off" aria-label="Tìm trong giáo trình" placeholder="Tìm bài học…" value={query}
            onFocus={() => setSearchPath(path)} onChange={(event) => { setQuery(event.target.value); setSearchPath(path); }} />
          {results ? <div className="search-results">
            {results.map((lesson) => <Link key={lesson.id} href={`/learn/${lesson.id}`}
              onClick={() => { setSearchPath(null); setQuery(''); }}>{lesson.title}<ArrowRight /></Link>)}
            {results.length === 0 ? <p role="status">Không tìm thấy bài học</p> : null}
          </div> : null}
        </div>
        <span className={`save-status ${save === 'error' ? 'error-text' : ''}`} role="status">
          {save === 'error' ? <CloudOff /> : <Check />}
          <span>{save === 'loading' ? 'Đang tải dữ liệu…' : save === 'saved' ? 'Đã lưu cục bộ' : 'Chưa lưu được'}</span>
        </span>
        <Button variant="ghost" className="icon-button" aria-label="Đổi giao diện sáng hoặc tối" onClick={() => {
          const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
          setPreferences({ theme: dark ? 'light' : 'dark' });
        }}>{theme === 'dark' ? <Sun /> : <Moon />}</Button>
      </div>
    </header>
    {menuOpen ? <button className="mobile-overlay" aria-label="Đóng menu điều hướng" onClick={() => setMenuPath(null)} /> : null}
    <aside id="sidebar" className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
      <nav aria-label="Điều hướng chính">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href.startsWith('/learn/') ? path.startsWith('/learn/') : path === href;
          return <Link key={label} href={href} className={active ? 'nav-active' : ''} aria-current={active ? 'page' : undefined} onClick={() => setMenuPath(null)}><Icon />{label}</Link>;
        })}
      </nav>
      <details open className="sidebar-stages">
        <summary>Chặng học <ChevronDown /></summary>
        <nav aria-label="Các chặng học">
          {stages.map((stage, index) => {
            const completed = stage.lessons.filter((lesson) => statusOf(data, lesson.id) === 'completed').length;
            const expanded = stageExpansion[stage.id] ?? (activeStage === stage.id);
            const listId = `sidebar-lessons-${stage.id}`;
            return <div key={stage.id}>
              <div className={`sidebar-stage-row ${activeStage === stage.id ? 'stage-active' : ''}`}>
                <Link href={`/roadmap#${stage.id}`} onClick={() => { openStage(stage.id); setMenuPath(null); }}>
                  <span className="stage-index">{String(index + 1).padStart(2, '0')}</span><span>{stage.title}</span><span className="stage-count">{completed}/{stage.lessons.length}</span>
                </Link>
                <button type="button" className="sidebar-stage-toggle" aria-label={`Bài học của ${stage.title}`} aria-expanded={expanded}
                  aria-controls={listId} onClick={() => setStageExpansion((previous) => ({ ...previous, [stage.id]: !expanded }))}>
                  <ChevronDown className={expanded ? 'rotated' : ''} aria-hidden="true" />
                </button>
              </div>
              <ul id={listId} className="sidebar-lessons" hidden={!expanded}>
                {expanded ? stage.lessons.map((lesson) => {
                  const href = `/learn/${lesson.id}`;
                  const status = statusOf(data, lesson.id);
                  const Marker = status === 'completed' ? Check : Circle;
                  return <li key={lesson.id}>
                    <Link href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setMenuPath(null)}>
                      <Marker className={`status-${status}`} fill={status === 'in_progress' ? 'currentColor' : 'none'} aria-hidden="true" />
                      <span>{lesson.title}</span><span className="sr-only"> ({statusLabels[status]})</span>
                    </Link>
                  </li>;
                }) : null}
              </ul>
            </div>;
          })}
        </nav>
      </details>
    </aside>
    <main id="main" tabIndex={-1} className="main"><div className="page-wrap">{children}</div></main>
  </>;
}
