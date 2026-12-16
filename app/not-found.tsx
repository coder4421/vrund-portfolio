import { base } from "@/lib/portfolio";

export default function NotFound() {
  return <main className="shell home" id="main-content" tabIndex={-1}>
    <section>
      <h1>Page not found</h1>
      <a href={`${base}/`}>Return to Vrund Patel’s portfolio →</a>
    </section>
  </main>;
}
