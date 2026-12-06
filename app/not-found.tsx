import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page missing">
      <div className="wrap">
        <p className="chip">404</p>
        <h1>Not on the reel</h1>
        <p>That page is not here.</p>
        <Link className="btn btn-cobalt" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
