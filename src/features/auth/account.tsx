'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { AuthError, Session } from '@supabase/supabase-js';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { authConfigured, getSupabaseBrowserClient } from '@/lib/supabase/browser';

const credentialsSchema = z.object({
  email: z.email({ error: 'Nhập địa chỉ email hợp lệ.' }),
  password: z.string().min(1, 'Nhập mật khẩu.'),
});

function authMessage(error: AuthError) {
  switch (error.code) {
    case 'invalid_credentials': return 'Email hoặc mật khẩu không đúng.';
    case 'email_not_confirmed': return 'Bạn cần xác nhận địa chỉ email trước khi đăng nhập.';
    case 'weak_password': return 'Mật khẩu chưa đáp ứng yêu cầu. Hãy chọn mật khẩu mạnh hơn.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit': return 'Bạn đã gửi quá nhiều yêu cầu. Hãy thử lại sau.';
    case 'signup_disabled': return 'Đăng ký tài khoản mới đang tắt.';
    case 'email_address_not_authorized': return 'Supabase chưa được cấu hình để gửi email đến địa chỉ này.';
    default: return 'Không thể hoàn tất yêu cầu. Hãy thử lại.';
  }
}

export function Account() {
  const [session, setSession] = useState<Session | null>();
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in');
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const registering = mode === 'sign-up';

  useEffect(() => {
    if (!authConfigured) return;
    const redirect = new URL(window.location.href);
    const invalidLink = redirect.searchParams.has('error_code') || new URLSearchParams(redirect.hash.slice(1)).has('error_code');
    try {
      const auth = getSupabaseBrowserClient().auth;
      const { data } = auth.onAuthStateChange((event, current) => {
        setSession(current);
        if (event === 'INITIAL_SESSION' && !current && invalidLink) {
          setError('Liên kết xác nhận không hợp lệ hoặc đã hết hạn.');
        }
      });
      return () => data.subscription.unsubscribe();
    } catch {
      const timer = window.setTimeout(() => {
        setSession(null);
        setError('Không thể khởi tạo đăng nhập. Kiểm tra cấu hình Supabase.');
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError('');
    setNotice('');
    const fields = new FormData(event.currentTarget);
    const credentials = credentialsSchema.safeParse({
      email: String(fields.get('email') ?? '').trim(),
      password: fields.get('password'),
    });
    if (!credentials.success) {
      setError(credentials.error.issues[0].message);
      return;
    }
    if (registering && credentials.data.password.length < 8) {
      setError('Mật khẩu cần ít nhất 8 ký tự.');
      return;
    }
    setPending(true);
    try {
      const auth = getSupabaseBrowserClient().auth;
      const result = registering
        ? await auth.signUp({
          ...credentials.data,
          options: { emailRedirectTo: new URL('/account', window.location.origin).href },
        })
        : await auth.signInWithPassword(credentials.data);
      if (result.error) {
        setError(authMessage(result.error));
        return;
      }
      if (result.data.session) setSession(result.data.session);
      if (registering && !result.data.session) {
        setNotice('Kiểm tra hộp thư và mở liên kết xác nhận trên trình duyệt này.');
      }
      formRef.current?.reset();
    } catch {
      setError('Không kết nối được Supabase. Hãy thử lại.');
    } finally {
      setPending(false);
    }
  }

  async function signOut() {
    setPending(true);
    setError('');
    try {
      const result = await getSupabaseBrowserClient().auth.signOut({ scope: 'local' });
      if (result.error) setError(authMessage(result.error));
      else {
        setSession(null);
        setMode('sign-in');
        setNotice('Đã đăng xuất trên trình duyệt này.');
      }
    } catch {
      setError('Không thể đăng xuất. Hãy thử lại.');
    } finally {
      setPending(false);
    }
  }

  return <section className="panel account-panel" aria-labelledby="account-title">
    <h2 id="account-title">{session ? 'Phiên đăng nhập' : registering ? 'Đăng ký' : 'Đăng nhập'}</h2>
    {!authConfigured ? <p>Đăng nhập chưa khả dụng vì ứng dụng chưa được cấu hình Supabase.</p> : session === undefined
      ? <p role="status">Đang kiểm tra phiên đăng nhập…</p> : session
      ? <>
        <p>Bạn đã đăng nhập bằng <strong>{session.user.email}</strong>.</p>
        <p>Tiến độ và ghi chú hiện được lưu trên trình duyệt này.</p>
        <Button disabled={pending} onClick={signOut}>{pending ? 'Đang đăng xuất…' : 'Đăng xuất'}</Button>
      </> : <>
        <form ref={formRef} className="account-form" onSubmit={submit}>
          <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
          <label>Mật khẩu<input type="password" name="password" autoComplete={registering ? 'new-password' : 'current-password'} required minLength={registering ? 8 : undefined} /></label>
          <Button type="submit" variant="primary" disabled={pending}>
            {pending ? 'Đang xử lý…' : registering ? 'Tạo tài khoản' : 'Đăng nhập'}
          </Button>
        </form>
        <button type="button" className="account-switch text-link" disabled={pending} onClick={() => {
          setMode(registering ? 'sign-in' : 'sign-up');
          setError('');
          setNotice('');
          formRef.current?.reset();
        }}>{registering ? 'Quay lại đăng nhập' : 'Tạo tài khoản mới'}</button>
      </>}
    {notice ? <p role="status">{notice}</p> : null}
    {error ? <p role="alert">{error}</p> : null}
  </section>;
}
