import { site, logoLabel } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p className="footer-brand">{logoLabel()}</p>
        <p className="copyright">
          © {year} {site.legalName}
        </p>
        <a className="to-top" href="#content">
          Top
        </a>
      </div>
    </footer>
  );
}
