"use client";

import { useState, useEffect, useMemo } from 'react';
import { useAuth, useUser, useFirestore, useFirestoreDocData, useFirestoreCollectionData } from 'reactfire';
import { doc, setDoc, collection, query, orderBy } from 'firebase/firestore';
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
import { AnalyticsDashboard } from '@/components/admin/analytics-dashboard';

export default function AdminPage() {
  const { data: user, status: userStatus } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const firestore = useFirestore();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<LinkType[]>([]);
  const { toast } = useToast();

  const userDocRef = user ? doc(firestore, 'users', user.uid) : null;
  const { data: userProfile, status: profileStatus } = useFirestoreDocData(userDocRef!, { idField: 'uid' });

  const linksCollectionRef = user ? collection(firestore, 'users', user.uid, 'links') : null;
  const linksQuery = linksCollectionRef ? query(linksCollectionRef, orderBy('order')) : null;
  const { data: userLinks, status: linksStatus } = useFirestoreCollectionData(linksQuery!, { idField: 'id' });

  const debouncedProfile = useDebounce(profile, 1000);
  const debouncedLinks = useDebounce(links, 1000);

  const isLoading = useMemo(() => {
    return userStatus === 'loading' || profileStatus === 'loading' || linksStatus === 'loading';
  }, [userStatus, profileStatus, linksStatus]);

  useEffect(() => {
    if (userStatus === 'error' || (userStatus === 'success' && !user)) {
      router.push('/login');
    }
  }, [user, userStatus, router]);

  useEffect(() => {
    if (userProfile) {
      setProfile(userProfile as Profile);
    } else if (profileStatus === 'success' && !userProfile && user) {
      // Create initial profile for new user
      const newProfile: Profile = {
        uid: user.uid,
        username: user.email!.split('@')[0].toLowerCase(),
        displayName: user.displayName || user.email!.split('@')[0],
        bio: 'Welcome to my Linkly page!',
        avatarUrl: user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`,
      };
      setProfile(newProfile);
    }
  }, [userProfile, profileStatus, user]);

  useEffect(() => {
    if (userLinks) {
      setLinks(userLinks as LinkType[]);
    }
  }, [userLinks]);

  // Auto-save debounced profile changes
  useEffect(() => {
    if (debouncedProfile && debouncedProfile.uid && userDocRef) {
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
    if (debouncedLinks && user) {
        debouncedLinks.forEach((link, index) => {
            const linkDocRef = doc(firestore, 'users', user.uid, 'links', link.id);
            const { id, ...linkData } = link;
            setDoc(linkDocRef, { ...linkData, order: index }, { merge: true });
        });
        if (debouncedLinks.length > 0) {
            console.log('Links saved');
            toast({
                title: 'Saved',
                description: 'Your link changes have been saved.',
            });
        }
    }
  }, [debouncedLinks, user, firestore, toast]);

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };

  if (isLoading || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LinklyLogo className="h-10 w-10 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-2">
          <LinklyLogo className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Linkly</h1>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="outline">
            <Link href={`/u/${profile.username}`} target="_blank">
              <Eye className="mr-2 h-4 w-4" />
              View Public Page
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut />
          </Button>
        </div>
      </header>
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <EditorPanel
          profile={profile}
          setProfile={setProfile}
          links={links}
          setLinks={setLinks}
        />
        <PreviewPanel profile={profile} links={links} isLoading={isLoading} />
      </div>
    </div>
  );
}
