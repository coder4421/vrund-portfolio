import { CopyEmail } from "@/components/copy-email";
import { Button } from "@/components/ui/button";

const linkedInUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL;
const contactEmail = "pvrund32@gmail.com";

export function Contact() {
  return <section id="contact" className="glass discuss" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title">Contact</h2>
      <p>Email me for resume requests or hiring inquiries.</p>
      <a className="contact-email" href={`mailto:${contactEmail}?subject=Resume%20Request%20%E2%80%94%20Healthcare%20IT%20%2F%20AI%20Engineering`}>{contactEmail}</a>
      <CopyEmail email={contactEmail} />
    </div>
    <div className="hero-actions">
      <Button asChild variant="outline"><a href="https://github.com/coder4421" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a></Button>
      {linkedInUrl && <Button asChild variant="outline"><a href={linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></Button>}
    </div>
  </section>;
}
