import Image from "next/image";
import Link from "next/link";

const pageNames: Record<string, string> = {
  rings: "Wedding Rings",
  watches: "Watches",
  services: "Services",
  brands: "Watch Brands",
  legal: "Legal Notice",
  privacy: "Privacy",
};

export default async function PlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = pageNames[slug] ?? "Rehn Trauringe";

  return (
    <main className="placeholder-page">
      <Link href="/" className="placeholder-page__brand" aria-label="Rehn Trauringe home">
        <Image
          src="/media/rehn-trauringe-logo.png"
          alt="Rehn Trauringe"
          width={300}
          height={97}
          priority
        />
      </Link>
      <div className="placeholder-page__content">
        <p className="section-label">{title}</p>
        <h1>This chapter is being prepared.</h1>
        <p>
          The homepage is ready to explore. Detailed collection and information
          pages can be added here when their verified content is available.
        </p>
        <Link className="button button--primary" href="/#contact">
          <span>Return to Rehn</span>
        </Link>
      </div>
    </main>
  );
}
