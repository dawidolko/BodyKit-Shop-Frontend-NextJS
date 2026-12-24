/* Link to the list of photo authors, kept next to the photos in the repository. */
import { site } from '@/lib/site';

export function CreditsLink({ label }: { label: string }) {
  return (
    <a
      href={`${site.repository}/blob/main/public/images/CREDITS.md`}
      className="link inline-flex min-h-11 items-center"
    >
      {label}
    </a>
  );
}
