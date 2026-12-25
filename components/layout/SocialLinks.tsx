import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";

const links = [
  { label: ui.linkedin, href: profile.linkedin, Icon: LinkedInIcon },
  { label: ui.instagram, href: profile.instagram, Icon: InstagramIcon },
  { label: ui.github, href: profile.github, Icon: GitHubIcon },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(
        ({ label, href, Icon }) =>
          href && (
            <li key={label}>
              <ExternalLink href={href} className="btn btn-ghost min-h-11 px-5 text-sm">
                <Icon className="size-4" />
                {label}
              </ExternalLink>
            </li>
          ),
      )}
    </ul>
  );
}
