import type { Profile } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';


export function ProfileDisplay({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-col items-center p-6 text-center">
      <Avatar className="w-24 h-24 mb-4">
        <Image
          src={profile.avatarUrl}
          alt={profile.displayName}
          width={96}
          height={96}
          className="rounded-full object-cover"
          data-ai-hint="person portrait"
        />
        <AvatarFallback>{profile.displayName.charAt(0)}</AvatarFallback>
      </Avatar>
      <h1 className="text-2xl font-bold font-headline">{profile.displayName}</h1>
      <p className="mt-2 text-md text-muted-foreground">{profile.bio}</p>
    </div>
  );
}
