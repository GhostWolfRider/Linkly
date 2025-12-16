import type { Profile, Link as LinkType } from '@/lib/types';
import { ProfileDisplay } from '@/components/public/profile-display';
import { LinkItem } from '@/components/public/link-item';
import { Skeleton } from '@/components/ui/skeleton';
import { LinklyLogo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

type PreviewPanelProps = {
  profile: Profile;
  links: LinkType[];
  isLoading: boolean;
};

export function PreviewPanel({ profile, links, isLoading }: PreviewPanelProps) {
  
  const pinnedLinks = links.filter(link => link.isPinned);
  const otherLinks = links.filter(link => !link.isPinned);

  const PreviewContent = () => (
    <>
      <ProfileDisplay profile={profile} />
      <div className="p-4 space-y-3">
         {pinnedLinks.map((link) => (
          <LinkItem key={link.id} link={link} />
        ))}
        {pinnedLinks.length > 0 && otherLinks.length > 0 && (
          <Separator />
        )}
        {otherLinks.map((link) => (
          <LinkItem key={link.id} link={link} />
        ))}
        {links.length === 0 && (
          <div className="text-center text-muted-foreground pt-8">
            <p>Your links will appear here.</p>
          </div>
        )}
      </div>
    </>
  );

  const LoadingSkeleton = () => (
    <div className="p-4 pt-8">
      <div className="flex flex-col items-center text-center">
        <Skeleton className="w-24 h-24 rounded-full mb-4" />
        <Skeleton className="h-7 w-48 mb-2" />
        <Skeleton className="h-5 w-64" />
      </div>
      <div className="space-y-3 mt-8">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    </div>
  );

  return (
    <div className="w-full lg:w-2/5 xl:w-1/2 p-4 md:p-6 lg:p-8 flex items-center justify-center bg-muted/30 h-full">
      <div className="w-full max-w-[375px] h-[750px] bg-background rounded-[40px] shadow-2xl overflow-hidden border-8 border-gray-800 flex flex-col">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-gray-800 rounded-b-xl z-10"></div>
        <main className="flex-grow overflow-y-auto">
          {isLoading ? <LoadingSkeleton /> : <PreviewContent />}
        </main>
        <footer className="p-4 flex-shrink-0 flex justify-center items-center gap-2 text-muted-foreground bg-background border-t">
          <LinklyLogo className="w-5 h-5"/>
          <span className="font-semibold text-sm">Linkly</span>
        </footer>
      </div>
    </div>
  );
}
