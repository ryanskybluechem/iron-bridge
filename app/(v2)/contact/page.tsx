import type { Metadata } from "next";
import { Subpage, SpSection, SpProse } from "../components/Subpage";
import ContactForm from "../components/ContactForm";
import { buildPageMetadata, ORG_ID, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Free Tax Strategy Review | Ogden, Utah",
  description:
    "Contact Iron Bridge Solutions in Ogden, Utah (205 26th St STE 24). Call David Young (801-389-6558) or David Edwards (801-499-6824), or request a free initial tax projection review.",
  path: "/contact",
  keywords: [
    "free tax review Ogden Utah",
    "contact Iron Bridge Solutions",
    "business tax strategist consultation",
    "tax projection review",
  ],
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Iron Bridge Solutions",
  url: `${SITE_URL}/contact`,
  description:
    "Request a free initial tax strategy review or contact Iron Bridge Solutions in Ogden, Utah.",
  mainEntity: { "@id": ORG_ID },
};

export default function ContactPage() {
  return (
    <Subpage
      eyebrow="Contact"
      jsonLd={contactJsonLd}
      title={
        <>
          Start with a <em className="serif">conversation.</em>
        </>
      }
      lede="Call or email either partner directly, or send the form and we will reply within two business days."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact" },
      ]}
    >
      <SpSection>
        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-row">
              <div className="contact-row-k">David Young</div>
              <div className="contact-row-v">
                <a href="mailto:dyoung@ironbridgesolution.com">
                  dyoung@ironbridgesolution.com
                </a>
                <a href="tel:8013896558">801-389-6558</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="contact-row-k">David Edwards</div>
              <div className="contact-row-v">
                <a href="mailto:dedwards@ironbridgesolution.com">
                  dedwards@ironbridgesolution.com
                </a>
                <a href="tel:8014996824">801-499-6824</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="contact-row-k">Office</div>
              <div className="contact-row-v">
                <span>
                  205 26th Street STE 24
                  <br />
                  Ogden, UT 84401
                </span>
              </div>
            </div>

            <SpProse>
              <p>
                Not sure where to start? Send the form with whatever you know
                about this year&apos;s numbers. The first review is free, and
                if there is not a meaningful planning opportunity, we will say
                so plainly.
              </p>
            </SpProse>
          </div>

          <ContactForm />
        </div>
      </SpSection>
    </Subpage>
  );
}
