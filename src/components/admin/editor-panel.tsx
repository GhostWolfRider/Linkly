"use client";

import type { Profile, Link } from '@/lib/types';
import { ProfileForm } from './profile-form';
import { LinksEditor } from './links-editor';
import { AnalyticsDashboard } from './analytics-dashboard';

type EditorPanelProps = {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
  links: Link[];
  setLinks: React.Dispatch<React.SetStateAction<Link[]>>;
};

export function EditorPanel({ profile, setProfile, links, setLinks }: EditorPanelProps) {
  return (
    <div className="w-full lg:w-3/5 xl:w-1/2 p-4 md:p-6 lg:p-8 space-y-6 overflow-y-auto h-full">
      <AnalyticsDashboard links={links} />
      <ProfileForm profile={profile} setProfile={setProfile} />
      <LinksEditor links={links} setLinks={setLinks} />
    </div>
  );
}
