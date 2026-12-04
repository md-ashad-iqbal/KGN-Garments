import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-10 text-center shadow-card">
      <SearchX className="mx-auto h-12 w-12 text-[#777168]" />
      <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-[#777168]">404</p>
      <h1 className="mt-2 text-2xl font-bold text-[#292722]">We could not find that page</h1>
      <p className="mt-2 text-sm text-[#777168]">The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  );
}
