import Link from 'next/link';
import { NOT_FOUND } from '@/lib/content';

export default function NotFound() {
  return (
    <main className="wrap not-found" id="main">
      <p className="eyebrow">{NOT_FOUND.code}</p>
      <h1>{NOT_FOUND.title}</h1>
      <p className="not-found-body">{NOT_FOUND.body}</p>
      <Link className="btn btn--ink" href="/">
        {NOT_FOUND.action}
      </Link>
    </main>
  );
}
