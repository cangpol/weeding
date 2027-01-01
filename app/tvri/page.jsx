import '../invitation.css';
import Invitation from '../Invitation';

const title = 'Pemberitahuan Pernikahan Kenedy & Fera';
const description = "Pemberitahuan pemberkatan secara intimate, Jum'at, 22 Januari 2027.";

export const metadata = {
  title,
  description,
  openGraph: { type: 'website', title, description, images: [{ url: '/thumb.jpg', width: 1200, height: 630 }] },
};

export default function Page() {
  return <Invitation tvri />;
}
