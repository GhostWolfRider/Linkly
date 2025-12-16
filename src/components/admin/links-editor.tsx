"use client";

import { useState, useMemo } from 'react';
import type { Link } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { LinkCard } from './link-card';
import { AddLinkDialog } from './add-link-dialog';

type LinksEditorProps = {
  links: Link[];
  setLinks: React.Dispatch<React.SetStateAction<Link[]>>;
};

export function LinksEditor({ links, setLinks }: LinksEditorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [linkToEdit, setLinkToEdit] = useState<Link | null>(null);

  const pinnedLinks = useMemo(() => links.filter(link => link.isPinned), [links]);
  const otherLinks = useMemo(() => links.filter(link => !link.isPinned), [links]);

  const handleAddNew = () => {
    setLinkToEdit(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (link: Link) => {
    setLinkToEdit(link);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setLinks(prev => prev.filter(l => l.id !== id));
  };
  
  const handleTogglePin = (id: string) => {
    setLinks(prev => prev.map(l => (l.id === id ? { ...l, isPinned: !l.isPinned } : l)));
  };

  const handleSaveLink = (link: Link) => {
    setLinks(prev => {
      const exists = prev.some(l => l.id === link.id);
      if (exists) {
        return prev.map(l => (l.id === link.id ? link : l));
      }
      return [...prev, link];
    });
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newLinks = [...links];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= newLinks.length) return;
    [newLinks[index], newLinks[newIndex]] = [newLinks[newIndex], newLinks[index]];
    setLinks(newLinks);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Links</CardTitle>
        <Button onClick={handleAddNew}>
          <Plus className="-ml-1 mr-2 h-4 w-4" />
          Add Link
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {links.length > 0 ? (
           <div className="space-y-4">
             {links.map((link, index) => (
               <LinkCard
                 key={link.id}
                 link={link}
                 onEdit={() => handleEdit(link)}
                 onDelete={() => handleDelete(link.id)}
                 onTogglePin={() => handleTogglePin(link.id)}
                 onMoveUp={() => handleMove(index, 'up')}
                 onMoveDown={() => handleMove(index, 'down')}
                 isFirst={index === 0}
                 isLast={index === links.length - 1}
               />
             ))}
           </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <p>No links yet.</p>
            <p>Add your first link to get started!</p>
          </div>
        )}
      </CardContent>
      <AddLinkDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveLink}
        linkToEdit={linkToEdit}
      />
    </Card>
  );
}
