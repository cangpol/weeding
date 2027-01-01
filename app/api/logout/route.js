import { NextResponse } from 'next/server';
import { COOKIE } from '../../../lib/auth';

// Location relatif: tidak bergantung pada host yang dilihat server
const to = (location) => new NextResponse(null, { status: 303, headers: { location } });

export async function POST(request) {
  const res = to('/login');
  res.cookies.delete(COOKIE);
  return res;
}
