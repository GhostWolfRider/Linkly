import { initialProfile, initialLinks } from '@/lib/data';
import { ProfileDisplay } from '@/components/public/profile-display';
import { LinkItem } from '@/components/public/link-item';
import { LinklyLogo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

export default function UserPage({ params }: { params: { username: string } }) {
  // In a real app, you'd fetch data based on `params.username`
  const profile = initialProfile;
  const links = initialLinks;

  const pinnedLinks = links.filter(link => link.isPinned);
  const otherLinks = links.filter(link => !link.isPinned);

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-full max-w-[420px] mx-auto flex flex-col">
        <main className="flex-grow">
          <ProfileDisplay profile={profile} />
          <div className="p-4 space-y-4">
            {pinnedLinks.map((link) => (
              <LinkItem key={link.id} link={link} />
            ))}
            {pinnedLinks.length > 0 && otherLinks.length > 0 && (
              <Separator />
            )}
            {otherLinks.map((link) => (
              <LinkItem key={link.id} link={link} />
            ))}
          </div>
        </main>
        <footer className="p-4 flex justify-center items-center gap-2 text-muted-foreground">
            <LinklyLogo className="w-5 h-5"/>
            <span className="font-semibold">Linkly</span>
        </footer>
      </div>
    </div>
  );
}
