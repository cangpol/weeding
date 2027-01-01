import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, validSession } from '../../lib/auth';
import '../admin.css';
import Dashboard from './Dashboard';

export const metadata = { title: 'Dashboard Undangan' };

export default async function Admin() {
  if (!validSession((await cookies()).get(COOKIE)?.value)) redirect('/login');
  return <Dashboard />;
}
