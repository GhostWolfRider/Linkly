import type { z } from 'zod';
import { linkSchema } from './validations';

export type Link = {
  id: string;
  title: string;
  url: string;
  isPinned: boolean;
  clicks: number;
};

export type Profile = {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  totalClicks: number;
};

export type LinkValues = z.infer<typeof linkSchema>;
