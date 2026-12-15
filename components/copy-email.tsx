import { Button } from "@/components/ui/button";

const copyScript = `(() => {
  const button = document.querySelector(".email-copy button");
  const status = button.nextElementSibling;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      status.textContent = "Copied!";
    } catch {
      status.textContent = "Couldn’t copy. Select the email address to copy it manually.";
    }
  });
})();`;

export function CopyEmail({ email }: { email: string }) {
  return <div className="email-copy">
    <Button type="button" variant="outline" data-email={email}>Copy email</Button>
    <span role="status" aria-live="polite" />
    <script id="copy-email-script" dangerouslySetInnerHTML={{ __html: copyScript }} />
  </div>;
}
