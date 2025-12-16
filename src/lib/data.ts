// This file is no longer used for initial data, as data is now fetched from Firestore.
// It can be removed or kept for reference.

import type { Profile, Link } from '@/lib/types';

export const initialProfile: Profile = {
  uid: 'dummy-uid',
  username: 'janedoe',
  displayName: 'Jane Doe',
  bio: 'Digital creator and entrepreneur. Sharing my favorite tools and resources!',
  avatarUrl: 'https://picsum.photos/seed/avatar/200/200',
};

export const initialLinks: Link[] = [
  {
    id: '1',
    title: 'My Personal Website',
    url: 'https://example.com/jane-doe',
    isPinned: true,
    clicks: 456,
    order: 0,
  },
  {
    id: '2',
    title: 'Follow me on Twitter',
    url: 'https://twitter.com/janedoe',
    isPinned: false,
    clicks: 312,
    order: 1,
  },
  {
    id: '3',
    title: 'Check out my latest YouTube video',
    url: 'https://youtube.com/watch?v=abcdef123',
    isPinned: false,
    clicks: 250,
    order: 2,
  },
  {
    id: '4',
    title: 'My Favorite Design Tool',
    url: 'https://figma.com',
    isPinned: false,
    clicks: 216,
    order: 3,
  },
];
