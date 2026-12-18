import type { Locale } from "@/i18n/translations";
import { homePath, interfaceCopy } from "@/i18n/interface";
import AnalyticsChoice from "@/components/AnalyticsChoice";
import Link from "next/link";

export default function CookiesClient({ locale }: { locale: Locale }) {
  return (
    <main style={{ minHeight: "100vh", background: "var(--color-cream)", padding: "2rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#fff", padding: "clamp(1.25rem, 5vw, 3rem)", borderRadius: "2px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)", color: "#242424" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--color-deep)", marginBottom: "1rem" }}>{interfaceCopy[locale].cookies}</h1>
        <AnalyticsChoice preferences locale={locale} />
        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <Link href={homePath(locale)} style={{ color: "var(--color-teal)", textDecoration: "none" }}>← {interfaceCopy[locale].home}</Link>
        </div>
      </div>
    </main>
  );
}
