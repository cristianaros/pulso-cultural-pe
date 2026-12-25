import { pulsoContent } from "@/data/pulsoContent";

export function Footer() {
  return (
    <footer>
      {pulsoContent.footer.copyright}
      <a href="#top" aria-label={pulsoContent.footer.topAria}>
        ↑
      </a>
    </footer>
  );
}
