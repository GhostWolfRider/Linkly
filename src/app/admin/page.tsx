"use client";

import { useState, useEffect, useRef } from 'react';
import { initialProfile, initialLinks } from '@/lib/data';
import type { Profile, Link } from '@/lib/types';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import { EditorPanel } from '@/components/admin/editor-panel';
import { PreviewPanel } from '@/components/admin/preview-panel';
import { LinklyLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import LinkNext from 'next/link';
import { Eye } from 'lucide-react';

export default function AdminPage() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [links, setLinks] = useState<Link[]>(initialLinks);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const debouncedProfile = useDebounce(profile, 1000);
  const debouncedLinks = useDebounce(links, 1000);

  const isMounted = useRef(false);

  useEffect(() => {
    // Simulate initial data fetch
    setTimeout(() => {
      setProfile(initialProfile);
      setLinks(initialLinks);
      setIsLoading(false);
      // Set mount status after initial "fetch" to avoid save toast on load
      setTimeout(() => {
        isMounted.current = true;
      }, 100);
    }, 800);
  }, []);

  useEffect(() => {
    if (isMounted.current) {
      // In a real app, you would save `debouncedProfile` and `debouncedLinks` to your database here.
      console.log('Auto-saving data...');
      toast({
        title: 'Saved',
        description: 'Your changes have been automatically saved.',
      });
    }
  }, [debouncedProfile, debouncedLinks, toast]);

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-2">
          <LinklyLogo className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Linkly</h1>
        </div>
        <Button asChild variant="outline">
          <LinkNext href={`/u/${profile.username}`} target="_blank">
            <Eye className="mr-2 h-4 w-4" />
            View Public Page
          </LinkNext>
        </Button>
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
