import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpProse } from "../../components/Subpage";

export const metadata: Metadata = {
  title: "Request received | Iron Bridge",
  description:
    "Your free tax review request reached Iron Bridge Solutions. We reply within two business days.",
  alternates: { canonical: "/contact/thanks" },
  robots: { index: false, follow: true },
};

export default function ContactThanksPage() {
  return (
    <Subpage
      eyebrow="Request received"
      title={
        <>
          Thanks. We have <em className="serif">your numbers.</em>
        </>
      }
      lede="One of the partners will read this personally and reply within two business days."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact" },
        { label: "Request received", href: "/contact/thanks" },
      ]}
    >
      <SpSection>
        <SpProse>
          <p>
            If it is time sensitive, call either partner directly. David Young
            is at <a href="tel:8013896558">801-389-6558</a> and David Edwards
            is at <a href="tel:8014996824">801-499-6824</a>.
          </p>
          <p>
            While you wait, the{" "}
            <Link href="/process">four step process</Link> walks through what
            the first review actually covers, and the{" "}
            <Link href="/strategies">strategy library</Link> shows the kinds of
            positions we model.
          </p>
        </SpProse>
      </SpSection>
    </Subpage>
  );
}
