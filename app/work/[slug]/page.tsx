import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Frame } from "@/components/Frame";
import { clients, getClient, isPlaceholderClient } from "@/lib/content";
import { safeLink } from "@/lib/media";
import { site, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return clients.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const client = getClient(slug);
  if (!client) return { title: "Work" };
  const url = `${siteUrl()}/work/${client.slug}`;
  return {
    title: client.name,
    description: client.summary,
    alternates: { canonical: `/work/${client.slug}` },
    openGraph: {
      title: `${client.name} · ${site.brandName}`,
      description: client.summary,
      url,
    },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const client = getClient(slug);
  if (!client) notFound();
  const siteLink = safeLink(client.url);
  const placeholder = isPlaceholderClient(client);

  return (
    <article className="page">
      <div className="wrap">
        <p className="back">
          <Link href="/#clients">All client work</Link>
        </p>
        {placeholder ? (
          <p className="banner" role="note">
            <strong>Placeholder.</strong>
            <span>These notes are not final. Replace them in content/clients.json.</span>
          </p>
        ) : null}
        <header className="case-hero">
          <p className="chip">Case</p>
          <h1>{client.name}</h1>
          <p className="lede">{client.summary}</p>
        </header>
        <dl className="meta-row case-meta">
          <div>
            <dt>Role</dt>
            <dd>{client.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{client.year}</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>{client.services.join(", ")}</dd>
          </div>
        </dl>
        {siteLink ? (
          <p className="email-line">
            <a className="arrow" href={siteLink}>
              Client site
            </a>
          </p>
        ) : null}
        <div className="story-grid">
          <Frame>
            <h2>Challenge</h2>
            <p>{client.challenge}</p>
          </Frame>
          <Frame>
            <h2>Approach</h2>
            <p>{client.approach}</p>
          </Frame>
          <Frame>
            <h2>Outcome</h2>
            <p>{client.outcome}</p>
          </Frame>
        </div>
      </div>
    </article>
  );
}
