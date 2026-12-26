import { pulsoContent } from "@/data/pulsoContent";
import { BackToTopLink } from "@/components/ui/BackToTopLink";

export function Footer() {
  return (
    <footer>
      {pulsoContent.footer.copyright}
      <BackToTopLink />
    </footer>
  );
}
