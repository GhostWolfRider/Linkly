import type { z } from 'zod';
import { linkSchema } from './validations';

export type Link = {
  id: string;
  title: string;
  url: string;
  isPinned: boolean;
  clicks: number;
  order: number;
};

export type Profile = {
  uid: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
};

export type LinkValues = z.infer<typeof linkSchema>;
