"use client"
import type { Profile } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type ProfileDisplayProps = {
  profile: Profile;
};

export function ProfileDisplay({ profile }: ProfileDisplayProps) {
    return (
      <div className="p-4 pt-8 flex flex-col items-center text-center">
        <Avatar className="w-24 h-24 mb-4">
            <img 
                src={profile.avatarUrl} 
                alt={profile.displayName} 
                className="rounded-full object-cover w-full h-full"
                data-ai-hint="person portrait"
            />
          <AvatarFallback>{profile.displayName.charAt(0)}</AvatarFallback>
        </Avatar>
        <h2 className="text-xl font-bold font-headline">{profile.displayName}</h2>
        <p className="text-muted-foreground">{profile.bio}</p>
      </div>
    );
}
