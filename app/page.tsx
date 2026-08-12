import Image from "next/image";
import Link from "next/link";
import { MaterialExplorer } from "./material-explorer";
import { RevealController } from "./reveal-controller";
import { ScrollVideoHero } from "./scroll-video-hero";
import { ServicesExplorer } from "./services-explorer";
import { SiteNavigation } from "./site-navigation";
import { brands, contactDetails } from "./site-content";

export default function Home() {
  return (
    <>
      <SiteNavigation />
      <RevealController />

      <main>
        <ScrollVideoHero />

        <section id="craft" className="craft section-shell" aria-labelledby="craft-title">
          <header className="craft-vision" data-reveal>
            <h1 id="craft-title">Your Vision. Our Craft.</h1>
            <span className="craft-vision__ornament" aria-hidden="true">
              <span />
            </span>
            <p>
              From the first pencil line to the final polish, every detail is
              shaped around you.
            </p>
          </header>

          <div data-reveal>
            <MaterialExplorer />
          </div>

          <ol className="craft-principles" data-reveal>
            <li>
              <button type="button">
                <span>01</span>
                <div>
                  <p>Designed for you</p>
                  <small>Form begins with your story, proportions and ideas.</small>
                </div>
              </button>
            </li>
            <li>
              <button type="button">
                <span>02</span>
                <div>
                  <p>Crafted by hand</p>
                  <small>Every surface is shaped with an experienced eye.</small>
                </div>
              </button>
            </li>
            <li>
              <button type="button">
                <span>03</span>
                <div>
                  <p>Finished with precision</p>
                  <small>The final polish resolves every line and reflection.</small>
                </div>
              </button>
            </li>
          </ol>
        </section>

        <section id="rings" className="shop-discovery" aria-labelledby="shop-title">
          <div className="section-shell">
            <header
              className="section-intro section-intro--split section-intro--showcase"
              data-reveal
            >
              <p className="section-label">Discover Rehn</p>
              <div>
                <h2 id="shop-title">Find Something Worth Keeping.</h2>
                <p>
                  From wedding rings made for a lifetime to watches built to
                  mark it.
                </p>
              </div>
            </header>

            <div className="shop-composition" data-reveal>
              <article className="shop-panel shop-panel--rings">
                <div className="shop-panel__image">
                  <Image
                    src="/media/made-to-be-yours.png"
                    alt="Yellow-gold ring with a pink centre stone"
                    fill
                    sizes="(max-width: 800px) 100vw, 60vw"
                    quality={92}
                  />
                </div>
                <div className="shop-panel__content">
                  <p>Wedding Rings</p>
                  <h3>Made to Be Yours.</h3>
                  <span>
                    Discover wedding rings crafted with care, precision and
                    character.
                  </span>
                  <Link className="button button--primary" href="/rings">
                    <span>Shop Rings</span>
                  </Link>
                </div>
              </article>

              <article id="watches" className="shop-panel shop-panel--watches">
                <div className="shop-panel__image shop-panel__image--watch">
                  <Image
                    src="/media/watchmaking.webp"
                    alt="Open antique pocket watch revealing its mechanical movement"
                    fill
                    sizes="(max-width: 800px) 100vw, 48vw"
                    quality={90}
                  />
                </div>
                <div className="shop-panel__content">
                  <p>Watches</p>
                  <h3>Time, Chosen Well.</h3>
                  <span>
                    Explore selected watchmakers and designs chosen for every
                    style.
                  </span>
                  <Link className="button button--primary" href="/watches">
                    <span>Shop Watches</span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="services" className="services section-shell" aria-labelledby="services-title">
          <header
            className="section-intro section-intro--split section-intro--services"
            data-reveal
          >
            <p className="section-label">Craft Beyond the Counter</p>
            <div>
              <h2 id="services-title">Expertise, Made Personal.</h2>
              <p>
                From consultation to ongoing care, discover the services that
                surround each piece.
              </p>
            </div>
          </header>
          <div data-reveal>
            <ServicesExplorer />
          </div>
        </section>

        <section id="brands" className="brands" aria-labelledby="brands-title">
          <div className="section-shell">
            <header className="brands__header" data-reveal>
              <p className="section-label">Selected Watch Brands</p>
              <h2 id="brands-title">Timepieces with Character.</h2>
              <p>
                From precise mechanical craftsmanship to distinctive everyday
                watches, discover selected names from our collection.
              </p>
            </header>

            <div className="brand-grid" data-reveal>
              {brands.map((brand) => (
                <Link
                  className="brand-tile"
                  key={brand.name}
                  href={`/brands?brand=${encodeURIComponent(brand.name)}`}
                  aria-label={`Ask about ${brand.name} watches at Rehn`}
                >
                  <Image
                    src={`/brands/${brand.file}`}
                    alt={`${brand.name} logo`}
                    width={brand.width}
                    height={brand.height}
                    sizes="(max-width: 520px) 44vw, (max-width: 900px) 30vw, 22vw"
                  />
                  <span>Enquire</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="section-shell contact__shell">
            <div className="contact__lead" data-reveal>
              <p className="section-label">Visit Rehn</p>
              <h2 id="contact-title">Come In. Take Your Time.</h2>
              <p>
                Begin with a conversation. We&apos;ll make space for the details
                that matter to you.
              </p>
              <a
                className="button button--primary"
                href={`mailto:${contactDetails.email}?subject=Consultation%20Request`}
              >
                <span>Book a Consultation</span>
              </a>
            </div>

            <div id="contact-details" className="contact__details" data-reveal>
              <dl>
                <div>
                  <dt>Address</dt>
                  <dd>
                    <a href={contactDetails.directions} target="_blank" rel="noreferrer">
                      {contactDetails.address}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Telephone</dt>
                  <dd>
                    <a href={`tel:${contactDetails.phoneHref}`}>{contactDetails.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
                  </dd>
                </div>
              </dl>
              <div className="contact__hours">
                <h3>Business Hours</h3>
                {contactDetails.hours.map(([day, hours]) => (
                  <p key={day}>
                    <span>{day}</span>
                    <span>{hours}</span>
                  </p>
                ))}
              </div>
              <a
                className="text-link contact__directions"
                href={contactDetails.directions}
                target="_blank"
                rel="noreferrer"
              >
                Plan your visit
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-shell footer__inner">
          <div className="footer__statement">
            <p>Landau in der Pfalz · Since 1869</p>
            <h2>Beautiful things become part of your story.</h2>
          </div>

          <div className="footer__directory">
            <div className="footer__identity">
              <a href="#home" className="footer__brand" aria-label="Back to home">
                <Image
                  src="/media/rehn-trauringe-logo.png"
                  alt="Rehn Trauringe"
                  width={300}
                  height={97}
                />
              </a>
              <p>Jewellery, wedding rings, watches and personal craftsmanship.</p>
            </div>

            <div className="footer__contact">
              <p>Visit</p>
              <a href={contactDetails.directions} target="_blank" rel="noreferrer">
                {contactDetails.address}
              </a>
              <a href={`tel:${contactDetails.phoneHref}`}>{contactDetails.phone}</a>
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            </div>

            <nav className="footer__nav" aria-label="Footer navigation">
              <p>Explore</p>
              <a href="#rings">Rings</a>
              <a href="#watches">Watches</a>
              <a href="#services">Services</a>
              <a href="#brands">Brands</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} Juwelier C. Rehn OHG</span>
            <Link href="/legal">Legal Notice</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
