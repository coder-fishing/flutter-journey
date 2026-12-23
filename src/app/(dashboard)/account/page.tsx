import { Account } from '@/features/auth/account';

export const metadata = { title: 'Tài khoản' };

export default function AccountPage() {
  return <>
    <h1>Tài khoản</h1>
    <p className="page-intro">Đăng nhập hoặc tạo tài khoản Flutter Journey.</p>
    <Account />
  </>;
}
