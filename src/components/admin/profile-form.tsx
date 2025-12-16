"use client";

import type { Profile } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { useRef } from 'react';
import { useUser, useStorage } from 'reactfire';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

type ProfileFormProps = {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
};

export function ProfileForm({ profile, setProfile }: ProfileFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: user } = useUser();
  const storage = useStorage();
  const [isUploading, setIsUploading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => prev ? ({ ...prev, [name]: value }) : null);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && user) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const dataUrl = reader.result as string;
        const storageRef = ref(storage, `avatars/${user.uid}`);
        try {
          await uploadString(storageRef, dataUrl, 'data_url');
          const downloadUrl = await getDownloadURL(storageRef);
          setProfile(prev => prev ? ({ ...prev, avatarUrl: downloadUrl }) : null);
        } catch (error) {
          console.error("Error uploading image:", error);
        } finally {
          setIsUploading(false);
        }
      };
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Customize your public profile.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
            <div className="relative cursor-pointer" onClick={handleAvatarClick}>
              <Avatar className="w-16 h-16">
                  {profile.avatarUrl && 
                    <Image
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      width={64}
                      height={64}
                      className="rounded-full object-cover"
                      data-ai-hint="person portrait"
                    />
                  }
                  <AvatarFallback>{profile.displayName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center rounded-full opacity-0 hover:opacity-100 transition-opacity">
                {isUploading ? (
                    <Loader2 className="text-white animate-spin" />
                ) : (
                    <span className="text-white text-xs font-bold">Change</span>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
                disabled={isUploading}
              />
            </div>
            <div className="text-sm text-muted-foreground">
                <p>Click on the avatar to upload a new photo.</p>
                <p>Your username is <span className="font-semibold text-foreground">/u/{profile.username}</span></p>
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="displayName">Display Name</Label>
          <Input
            id="displayName"
            name="displayName"
            value={profile.displayName}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  );
}
