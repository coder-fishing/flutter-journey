'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, Laptop, LockKeyhole, UserRound } from 'lucide-react';
import type { AuthError } from '@supabase/supabase-js';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { getSupabaseBrowserClient } from '@/lib/supabase/browser';
import { finishRecovery, useAccountSession } from './session';
import { useJourney, useLocalJourney } from '@/features/progress/store';
import { importLocalProgress } from '@/features/progress/cloud-progress';

const emailSchema = z.email();
type FormMode = 'sign-in' | 'sign-up' | 'forgot' | 'password';

const formLabels = {
  'sign-in': { title: 'Đăng nhập', detail: 'Dùng email và mật khẩu của bạn.', submit: 'Đăng nhập' },
  'sign-up': { title: 'Tạo tài khoản', detail: 'Đăng ký bằng email để có tài khoản Flutter Journey.', submit: 'Tạo tài khoản' },
  forgot: { title: 'Khôi phục mật khẩu', detail: 'Nhập email để nhận liên kết đặt lại mật khẩu.', submit: 'Gửi liên kết' },
  password: { title: 'Đặt mật khẩu mới', detail: 'Chọn mật khẩu mới gồm ít nhất 8 ký tự.', submit: 'Lưu mật khẩu' },
} as const;

function authMessage(error: AuthError) {
  switch (error.code) {
    case 'invalid_credentials': return 'Email hoặc mật khẩu không đúng.';
    case 'email_not_confirmed': return 'Bạn cần xác nhận địa chỉ email trước khi đăng nhập.';
    case 'same_password': return 'Mật khẩu mới cần khác mật khẩu hiện tại.';
    case 'weak_password': return 'Mật khẩu chưa đáp ứng yêu cầu. Hãy chọn mật khẩu mạnh hơn.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit': return 'Bạn đã gửi quá nhiều yêu cầu. Hãy thử lại sau.';
    case 'signup_disabled': return 'Đăng ký tài khoản mới đang tắt.';
    case 'email_address_not_authorized': return 'Dịch vụ email chưa hỗ trợ địa chỉ này.';
    default: return 'Không thể hoàn tất yêu cầu. Hãy thử lại.';
  }
}

function AccountForm({ mode, setMode, invalidLink, onPasswordSaved }: {
  mode: FormMode;
  setMode?: (mode: FormMode) => void;
  invalidLink?: boolean;
  onPasswordSaved?: () => void;
}) {
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const [sent, setSent] = useState(false);
  const labels = formLabels[mode];
  const newPassword = mode === 'sign-up' || mode === 'password';
  const error = (text: string) => setFeedback({ text, error: true });
  const success = (text: string) => setFeedback({ text, error: false });

  function switchMode(next: FormMode) {
    setFeedback(null);
    setSent(false);
    setShowPassword(false);
    setMode?.(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const address = email.trim();
    const password = String(fields.get('password') ?? '');
    if (mode !== 'password' && !emailSchema.safeParse(address).success) {
      error('Nhập địa chỉ email hợp lệ.');
      return;
    }
    if (newPassword && (password.length < 8 || password !== fields.get('confirm-password'))) {
      error('Nhập mật khẩu từ 8 ký tự và xác nhận lại đúng mật khẩu.');
      return;
    }
    setPending(true);
    setFeedback(null);
    try {
      const auth = getSupabaseBrowserClient().auth;
      const redirectTo = new URL('/account', window.location.origin).href;
      if (mode === 'forgot') {
        const result = await auth.resetPasswordForEmail(address, { redirectTo });
        if (result.error) return error(authMessage(result.error));
        setSent(true);
        success('Nếu email đã có tài khoản, bạn sẽ nhận được liên kết đặt lại mật khẩu. Hãy mở liên kết trên trình duyệt này.');
      } else if (mode === 'password') {
        const result = await auth.updateUser({ password });
        if (result.error) return error(authMessage(result.error));
        onPasswordSaved?.();
      } else if (mode === 'sign-up') {
        const result = await auth.signUp({ email: address, password, options: { emailRedirectTo: redirectTo } });
        if (result.error) return error(authMessage(result.error));
        if (!result.data.session) {
          setSent(true);
          success('Kiểm tra hộp thư và mở liên kết xác nhận trên trình duyệt này.');
        }
      } else {
        const result = await auth.signInWithPassword({ email: address, password });
        if (result.error) return error(authMessage(result.error));
      }
      form.reset();
    } catch {
      error('Không kết nối được Supabase. Hãy thử lại.');
    } finally {
      setPending(false);
    }
  }

  return <>
    <h1>{labels.title}</h1>
    <p className="account-description">{labels.detail}</p>
    {invalidLink && !feedback ? <p role="alert" className="account-feedback error-text">Liên kết email không hợp lệ hoặc đã hết hạn. Hãy gửi lại yêu cầu.</p> : null}
    {!sent ? <form className="account-form" onSubmit={submit} aria-busy={pending}>
      {mode !== 'password' ? <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254}
        placeholder="ban@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></label> : null}
      {mode !== 'forgot' ? <>
        <div className="account-field" key={mode}>
          <div className="account-field-heading">
            <label htmlFor="account-password">{mode === 'password' ? 'Mật khẩu mới' : 'Mật khẩu'}</label>
            {mode === 'sign-in' ? <button type="button" className="account-link" onClick={() => switchMode('forgot')}>Quên mật khẩu?</button> : null}
          </div>
          <div className="account-password">
            <input id="account-password" type={showPassword ? 'text' : 'password'} name="password"
              autoComplete={newPassword ? 'new-password' : 'current-password'} required minLength={newPassword ? 8 : undefined}
              aria-describedby={newPassword ? 'account-password-hint' : undefined} />
            <button type="button" aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} aria-controls="account-password"
              className="account-password-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </button>
          </div>
          {newPassword ? <p id="account-password-hint">Tối thiểu 8 ký tự</p> : null}
        </div>
        {newPassword ? <label>Xác nhận mật khẩu<input type="password" name="confirm-password" autoComplete="new-password" required minLength={8} /></label> : null}
      </> : null}
      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? 'Đang xử lý…' : labels.submit}<ArrowRight aria-hidden="true" />
      </Button>
    </form> : null}
    {feedback ? <p className={`account-feedback ${feedback.error ? 'error-text' : ''}`} role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p> : null}
    {setMode ? <div className="account-footer">
      {mode === 'sign-in' ? <>
        <span>Chưa có tài khoản?</span>
        <button type="button" className="account-link" disabled={pending} onClick={() => switchMode('sign-up')}>Tạo tài khoản mới</button>
      </> : <button type="button" className="account-link" disabled={pending} onClick={() => switchMode('sign-in')}>Quay lại đăng nhập</button>}
    </div> : null}
  </>;
}

function ProgressImport({ accountId }: { accountId: string }) {
  const { data: local } = useLocalJourney();
  const { data, progressWritable, cloudLoaded } = useJourney();
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const count = Object.values(local.progress)
    .filter((entry) => entry.status !== 'not_started' && !data.progress[entry.lessonId]).length;

  async function copyProgress() {
    if (!window.confirm(`Nhập tiến độ của ${count} bài từ trình duyệt vào tài khoản này?`)) return;
    setError('');
    setNotice('');
    if (await importLocalProgress(accountId, local.progress)) setNotice('Đã nhập tiến độ từ trình duyệt.');
    else setError('Chưa nhập được tiến độ. Hãy thử lại.');
  }

  return <section className="account-progress-import" aria-labelledby="account-progress-title">
    <h2 id="account-progress-title">Tiến độ học</h2>
    <p>Tiến độ được lưu theo tài khoản Supabase. Bạn có thể nhập các bài chưa có trên cloud từ trình duyệt này.</p>
    {cloudLoaded && count > 0 ? <Button type="button" onClick={copyProgress} disabled={!progressWritable}>Nhập tiến độ cục bộ ({count})</Button> : null}
    {notice ? <p role="status" className="account-feedback">{notice}</p> : null}
    {error ? <p role="alert" className="account-feedback error-text">{error}</p> : null}
  </section>;
}

export function Account() {
  const { account, status, recovering, redirectError } = useAccountSession();
  const [mode, setMode] = useState<FormMode>('sign-in');
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  async function signOut(scope: 'local' | 'global') {
    if (pending || (scope === 'global' && !window.confirm('Đăng xuất tài khoản khỏi tất cả thiết bị?'))) return;
    setPending(true);
    setError('');
    setNotice('');
    try {
      const result = await getSupabaseBrowserClient().auth.signOut({ scope });
      if (result.error) setError(authMessage(result.error));
      else {
        setMode('sign-in');
        setNotice(scope === 'local' ? 'Đã đăng xuất trên trình duyệt này.' : 'Đã yêu cầu đăng xuất khỏi tất cả thiết bị.');
      }
    } catch {
      setError('Không thể đăng xuất. Hãy thử lại.');
    } finally {
      setPending(false);
    }
  }

  const lastSignIn = account?.lastSignIn ? new Date(account.lastSignIn) : null;
  return <div className="account-layout">
    <aside className="account-aside" aria-label="Thông tin tài khoản">
      <Link href="/roadmap" className="account-back"><ArrowRight aria-hidden="true" /> Về lộ trình</Link>
      <div className="account-aside-copy">
        <div className="account-aside-icon"><UserRound aria-hidden="true" /></div>
        <h2>Tài khoản<br />Flutter Journey</h2>
        <p>Quản lý email, mật khẩu và phiên đăng nhập của bạn.</p>
      </div>
      <div className="account-local-note"><Laptop aria-hidden="true" /><span>{account ? 'Ghi chú được lưu trên trình duyệt này.' : 'Tiến độ và ghi chú được lưu trên trình duyệt khi chưa đăng nhập.'}</span></div>
    </aside>
    <section className="account-panel" aria-label="Đăng nhập và quản lý phiên">
      {status === 'disabled' || status === 'error' ? <>
        <h1>Tài khoản</h1><p className="account-description">Đăng nhập chưa khả dụng. Kiểm tra cấu hình Supabase.</p>
      </> : status === 'loading' ? <>
        <h1>Tài khoản</h1><p role="status" className="account-description">Đang kiểm tra phiên đăng nhập…</p>
      </> : recovering ? <AccountForm key="password" mode="password" onPasswordSaved={() => {
        setNotice('Đã cập nhật mật khẩu.');
        finishRecovery();
      }} />
        : account ? <>
          <h1>Phiên đăng nhập</h1>
          <div className="account-identity">
            <div className="account-avatar">{account.email?.slice(0, 1).toUpperCase() || <UserRound aria-hidden="true" />}</div>
            <div><strong>{account.email || 'Tài khoản của bạn'}</strong><span>Đang đăng nhập</span></div>
          </div>
          <dl className="account-session-info">
            <div><dt>Thiết bị</dt><dd>Trình duyệt này</dd></div>
            {lastSignIn && Number.isFinite(lastSignIn.getTime()) ? <div><dt>Đăng nhập gần nhất</dt><dd><time dateTime={lastSignIn.toISOString()}>{new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' }).format(lastSignIn)}</time></dd></div> : null}
          </dl>
          <div className="account-actions">
            <Button disabled={pending} onClick={() => signOut('local')}>Đăng xuất</Button>
            <Button variant="danger" disabled={pending} onClick={() => signOut('global')}><LockKeyhole aria-hidden="true" />Đăng xuất mọi thiết bị</Button>
          </div>
          <ProgressImport key={account.id} accountId={account.id} />
        </> : <AccountForm key="guest" mode={mode} setMode={setMode} invalidLink={redirectError} />}
      {notice ? <p role="status" className="account-feedback">{notice}</p> : null}
      {error ? <p role="alert" className="account-feedback error-text">{error}</p> : null}
    </section>
  </div>;
}
