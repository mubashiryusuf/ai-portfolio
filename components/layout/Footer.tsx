import { profile } from "@/data/profile";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted">
        <p>
          © <CurrentYear /> {profile.name}
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
