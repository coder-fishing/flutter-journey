'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Circle, ClipboardList, CloudOff, Code2, LogOut, Map, Menu, Moon, NotebookPen, Search, Settings, Sun, UserRound, X } from 'lucide-react';
import { lessonById, searchLessons, stages } from '@/features/lessons/curriculum';
import { useAccountSession } from '@/features/auth/session';
import { retryCloudProgress } from '@/features/progress/cloud-progress';
import { continueId, nextLesson, openStage, setPreferences, statusOf, useJourney } from '@/features/progress/store';
import { Button } from '@/components/ui/button';
import { statusLabels } from '@/lib/storage/model';
import { getSupabaseBrowserClient } from '@/lib/supabase/browser';

export function Shell({ children }: { children: ReactNode }) {
  const { data, save, progressSource, progressSave, cloudLoaded } = useJourney();
  const { account, status: authStatus } = useAccountSession();
  const path = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [stageExpansion, setStageExpansion] = useState<Record<string, boolean>>({});
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [accountMenuBusy, setAccountMenuBusy] = useState(false);
  const [accountMenuError, setAccountMenuError] = useState('');
  const menuOpen = menuPath === path;
  const searchOpen = searchPath === path;
  const [section, pageId] = path.split('/').slice(1);
  const activeStage = (section === 'quiz' ? pageId : lessonById.get(pageId)?.stageId) ?? nextLesson(data)?.stageId;
  const theme = data.preferences.theme;
  const results = searchOpen && query.trim() ? searchLessons(query).slice(0, 8) : null;
  const accountStatus = account ? 'Đã đăng nhập' : authStatus === 'loading' ? 'Đang kiểm tra phiên…'
    : authStatus === 'ready' ? 'Chưa đăng nhập' : 'Đăng nhập chưa khả dụng';
  const accountLabel = account?.email ? `Tài khoản ${account.email} · ${accountStatus}` : `Tài khoản · ${accountStatus}`;
  const saveLabel = progressSource === 'cloud'
    ? { loading: 'Đang tải tiến độ…', saved: 'Tiến độ đã lưu trên Supabase', saving: 'Đang lưu tiến độ…', error: cloudLoaded ? 'Chưa lưu được tiến độ' : 'Chưa tải được tiến độ' }[progressSave]
    : { loading: 'Đang tải dữ liệu…', saved: 'Đã lưu cục bộ', saving: 'Đang lưu…', error: 'Chưa lưu được' }[save];

  async function signOutFromHeader() {
    if (accountMenuBusy) return;
    setAccountMenuBusy(true);
    setAccountMenuError('');
    try {
      const { error } = await getSupabaseBrowserClient().auth.signOut({ scope: 'local' });
      if (error) setAccountMenuError('Không thể đăng xuất. Hãy thử lại.');
      else setAccountMenuOpen(false);
    } catch {
      setAccountMenuError('Không thể đăng xuất. Hãy thử lại.');
    } finally {
      setAccountMenuBusy(false);
    }
  }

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
        <span className={`save-status ${progressSave === 'error' ? 'error-text' : ''}`} role="status" title={saveLabel}>
          {progressSave === 'error' ? <CloudOff aria-hidden="true" /> : progressSave === 'saved' ? <Check aria-hidden="true" /> : <Circle aria-hidden="true" />}
          <span>{saveLabel}</span>
        </span>
        {progressSource === 'cloud' && progressSave === 'error' && !cloudLoaded
          ? <Button type="button" variant="ghost" onClick={retryCloudProgress}>Tải lại tiến độ</Button> : null}
        <Button variant="ghost" className="icon-button" aria-label="Đổi giao diện sáng hoặc tối" onClick={() => {
          const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
          setPreferences({ theme: dark ? 'light' : 'dark' });
        }}>{theme === 'dark' ? <Sun /> : <Moon />}</Button>
        <div className="header-account-menu-wrap" onMouseEnter={() => setAccountMenuOpen(true)} onMouseLeave={() => setAccountMenuOpen(false)}
          onFocus={() => setAccountMenuOpen(true)} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setAccountMenuOpen(false);
          }} onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setAccountMenuOpen(false);
              event.currentTarget.querySelector<HTMLButtonElement>('.header-account')?.focus();
            }
          }}>
          <button type="button" className={`header-account ${account ? 'header-account-signed-in' : ''}`}
            aria-label={accountLabel} title={accountLabel} aria-expanded={accountMenuOpen} aria-controls="header-account-menu"
            onClick={() => {
              if (window.matchMedia('(hover: none)').matches) setAccountMenuOpen((open) => !open);
            }}>
            <span className="header-account-avatar" aria-hidden="true">
              {account?.email ? account.email.slice(0, 1).toUpperCase() : <UserRound />}
            </span>
            <span className="header-account-copy" aria-hidden="true">
              <strong>{account?.email || 'Tài khoản'}</strong>
              <span>{accountStatus}</span>
            </span>
          </button>
          <nav id="header-account-menu" className="header-account-menu" aria-label="Tùy chọn tài khoản" hidden={!accountMenuOpen}>
            <Link href="/account" aria-current={path === '/account' ? 'page' : undefined} onClick={() => setAccountMenuOpen(false)}><UserRound aria-hidden="true" />Trang tài khoản</Link>
            <Link href="/settings" aria-current={path === '/settings' ? 'page' : undefined} onClick={() => setAccountMenuOpen(false)}><Settings aria-hidden="true" />Cài đặt</Link>
            {account ? <button type="button" disabled={accountMenuBusy} onClick={signOutFromHeader}><LogOut aria-hidden="true" />{accountMenuBusy ? 'Đang đăng xuất…' : 'Đăng xuất'}</button> : null}
            {accountMenuError ? <p role="alert">{accountMenuError}</p> : null}
          </nav>
        </div>
      </div>
    </header>
    {menuOpen ? <button className="mobile-overlay" aria-label="Đóng menu điều hướng" onClick={() => setMenuPath(null)} /> : null}
    <aside id="sidebar" className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
      <nav aria-label="Điều hướng chính">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href.startsWith('/learn/') ? path.startsWith('/learn/') : path === href;
          return <Link key={label} href={href} className={active ? 'nav-active' : ''} aria-current={active ? 'page' : undefined} onClick={() => setMenuPath(null)}>
            <Icon aria-hidden="true" /><span>{label}</span>
            {href === '/account' && account ? <span className="nav-session">Đã đăng nhập</span> : null}
          </Link>;
        })}
      </nav>
      <details open className="sidebar-stages">
        <summary>Chặng học <ChevronDown /></summary>
        <nav aria-label="Các chặng học">
          {stages.map((stage, index) => {
            const completed = stage.lessons.filter((lesson) => statusOf(data, lesson.id) === 'completed').length;
            const expanded = stageExpansion[stage.id] ?? (activeStage === stage.id);
            const listId = `sidebar-lessons-${stage.id}`;
            const quizHref = `/quiz/${stage.id}`;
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
                {expanded && <li className="sidebar-stage-quiz">
                  <Link href={quizHref} prefetch={false} aria-current={path === quizHref ? 'page' : undefined}
                    onClick={() => setMenuPath(null)}>
                    <ClipboardList aria-hidden="true" /><span>Trắc nghiệm cuối chặng</span>
                  </Link>
                </li>}
              </ul>
            </div>;
          })}
        </nav>
      </details>
    </aside>
    <main id="main" tabIndex={-1} className="main"><div className="page-wrap">{children}</div></main>
  </>;
}
