import type { Profile, Link } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const avatar = PlaceHolderImages.find(p => p.id === 'avatar')?.imageUrl ?? "https://picsum.photos/seed/avatar/200/200";

export const initialProfile: Profile = {
  username: 'janedoe',
  displayName: 'Jane Doe',
  bio: 'Digital creator and entrepreneur. Sharing my favorite tools and resources!',
  avatarUrl: avatar,
  totalClicks: 1234,
};

export const initialLinks: Link[] = [
  {
    id: '1',
    title: 'My Personal Website',
    url: 'https://example.com/jane-doe',
    isPinned: true,
    clicks: 456,
  },
  {
    id: '2',
    title: 'Follow me on Twitter',
    url: 'https://twitter.com/janedoe',
    isPinned: false,
    clicks: 312,
  },
  {
    id: '3',
    title: 'Check out my latest YouTube video',
    url: 'https://youtube.com/watch?v=abcdef123',
    isPinned: false,
    clicks: 250,
  },
  {
    id: '4',
    title: 'My Favorite Design Tool',
    url: 'https://figma.com',
    isPinned: false,
    clicks: 216,
  },
];
