import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { rules } from "@/content/site";

export const metadata: Metadata = { title: "Community Guidelines" };

export default function GuidelinesPage() {
  return (
    <>
      <PageHead
        bn="আড্ডার নিয়মকানুন"
        en={rules.title}
        lead="A few simple rules to keep our WhatsApp group warm, useful and clutter-free."
      />

      <section className="section" aria-label="Rules">
        <div className="container reading">
          <ol className="rules">
            {rules.items.map((r) => (
              <li key={r.title} className="card">
                <h3 style={{ fontSize: 22 }}>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 32, fontSize: 18, textAlign: "center" }}>
            <span aria-hidden="true">🙏 </span>
            {rules.closing}
            <span aria-hidden="true"> 🤗</span>
          </p>
        </div>
      </section>
    </>
  );
}
