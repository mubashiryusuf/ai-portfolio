import { ui } from "@/data/ui";

type Props = { href: string; children: React.ReactNode; className?: string };

export function ExternalLink({ href, children, className }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {ui.newTab}</span>
    </a>
  );
}
