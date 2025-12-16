import { getDocs, collection, query, where, limit, orderBy } from 'firebase/firestore';
import { firestore } from '@/lib/firebase-admin';
import type { Profile, Link as LinkType } from '@/lib/types';
import { ProfileDisplay } from '@/components/public/profile-display';
import { LinkItem } from '@/components/public/link-item';
import { LinklyLogo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';
import { notFound } from 'next/navigation';

async function getUserData(username: string): Promise<{ profile: Profile; links: LinkType[] } | null> {
  const usersRef = collection(firestore, 'users');
  const q = query(usersRef, where('username', '==', username), limit(1));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    return null;
  }

  const userDoc = querySnapshot.docs[0];
  const profile = { uid: userDoc.id, ...userDoc.data() } as Profile;

  const linksRef = collection(firestore, `users/${userDoc.id}/links`);
  const linksQuery = query(linksRef, orderBy('order'));
  const linksSnapshot = await getDocs(linksQuery);
  const links = linksSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as LinkType[];
  
  return { profile, links };
}


export default async function UserPage({ params }: { params: { username: string } }) {
  const data = await getUserData(params.username);

  if (!data) {
    notFound();
  }
  
  const { profile, links } = data;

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
