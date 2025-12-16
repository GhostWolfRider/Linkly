"use client";

import { useState, useEffect, useMemo } from 'react';
import { useAuth, useUser, useFirestore, useFirestoreDocData, useFirestoreCollectionData } from 'reactfire';
import { doc, setDoc, collection, query, orderBy, type DocumentData } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

import type { Profile, Link as LinkType } from '@/lib/types';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import { EditorPanel } from '@/components/admin/editor-panel';
import { PreviewPanel } from '@/components/admin/preview-panel';
import { LinklyLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Eye, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

// A separate component to handle data fetching once the user is authenticated.
function UserDashboard({ user, firestore, onProfileLoad }: { user: NonNullable<DocumentData>, firestore: any, onProfileLoad: (profile: Profile) => void }) {
  const userDocRef = useMemo(() => doc(firestore, 'users', user.uid), [user, firestore]);
  const { data: userProfile, status: profileStatus } = useFirestoreDocData(userDocRef, { idField: 'uid' });

  const linksCollectionRef = useMemo(() => collection(firestore, 'users', user.uid, 'links'), [user, firestore]);
  const linksQuery = useMemo(() => query(linksCollectionRef, orderBy('order')), [linksCollectionRef]);
  const { data: userLinks, status: linksStatus } = useFirestoreCollectionData(linksQuery, { idField: 'id' });

  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<LinkType[]>([]);
  const { toast } = useToast();

  const debouncedProfile = useDebounce(profile, 1000);
  const debouncedLinks = useDebounce(links, 1000);
  
  const isLoading = useMemo(() => {
    return profileStatus === 'loading' || linksStatus === 'loading';
  }, [profileStatus, linksStatus]);

  // Effect to initialize or set profile from Firestore
  useEffect(() => {
    if (userProfile) {
      setProfile(userProfile as Profile);
      onProfileLoad(userProfile as Profile);
    } else if (profileStatus === 'success' && !userProfile) {
      // Create initial profile for new user if it doesn't exist
      const newProfile: Profile = {
        uid: user.uid,
        username: user.email!.split('@')[0].toLowerCase(),
        displayName: user.displayName || user.email!.split('@')[0],
        bio: 'Welcome to my Linkly page!',
        avatarUrl: user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`,
      };
      setProfile(newProfile);
      onProfileLoad(newProfile);
    }
  }, [userProfile, profileStatus, user, onProfileLoad]);

  // Effect to set links from Firestore
  useEffect(() => {
    if (userLinks) {
      setLinks(userLinks as LinkType[]);
    }
  }, [userLinks]);

  // Auto-save debounced profile changes
  useEffect(() => {
    if (debouncedProfile && debouncedProfile.uid) {
      const { uid, ...profileData } = debouncedProfile;
      setDoc(userDocRef, profileData, { merge: true }).then(() => {
        console.log('Profile saved');
        toast({
            title: 'Saved',
            description: 'Your profile changes have been saved.',
        });
      });
    }
  }, [debouncedProfile, userDocRef, toast]);

  // Auto-save debounced links changes
  useEffect(() => {
    if (debouncedLinks.length > 0) {
        debouncedLinks.forEach((link, index) => {
            const linkDocRef = doc(firestore, 'users', user.uid, 'links', link.id);
            const { id, ...linkData } = link;
            setDoc(linkDocRef, { ...linkData, order: index }, { merge: true });
        });
        console.log('Links saved');
        toast({
            title: 'Saved',
            description: 'Your link changes have been saved.',
        });
    }
  }, [debouncedLinks, user, firestore, toast]);

  if (isLoading || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LinklyLogo className="h-10 w-10 animate-pulse" />
      </div>
    );
  }

  return (
    <>
      <EditorPanel
        profile={profile}
        setProfile={setProfile}
        links={links}
        setLinks={setLinks}
      />
      <PreviewPanel profile={profile} links={links} isLoading={isLoading} />
    </>
  );
}

export default function AdminPage() {
  const { data: user, status: userStatus } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const firestore = useFirestore();
  const [headerProfile, setHeaderProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (userStatus === 'success' && !user) {
      router.push('/login');
    }
  }, [user, userStatus, router]);

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };

  const showLoadingSpinner = userStatus === 'loading' || (userStatus === 'success' && !user);

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-2">
          <LinklyLogo className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Linkly</h1>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {headerProfile && (
            <Button asChild variant="outline">
              <Link href={`/u/${headerProfile.username}`} target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                View Public Page
              </Link>
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut />
          </Button>
        </div>
      </header>
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {showLoadingSpinner ? (
          <div className="flex w-full h-full items-center justify-center">
            <LinklyLogo className="h-10 w-10 animate-pulse" />
          </div>
        ) : user ? (
          <UserDashboard user={user} firestore={firestore} onProfileLoad={setHeaderProfile} />
        ) : null}
      </div>
    </div>
  );
}
