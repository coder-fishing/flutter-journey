import { JourneySettings } from '@/features/settings/settings';

export const metadata = { title: 'Cài đặt' };

export default function SettingsPage() {
  return <><h1>Cài đặt</h1><p className="page-intro">Tùy chỉnh giao diện và quản lý dữ liệu học tập.</p><JourneySettings /></>;
}
