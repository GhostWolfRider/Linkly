"use client";

import type { Link } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { GripVertical, BarChart2, Pin, Trash2, Edit, ArrowUp, ArrowDown } from 'lucide-react';
import { Label } from '../ui/label';

type LinkCardProps = {
  link: Link;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
};

export function LinkCard({ link, onEdit, onDelete, onTogglePin, onMoveUp, onMoveDown, isFirst, isLast }: LinkCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-4 bg-card">
      <div className="flex items-start gap-2">
        <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
        <div className="flex-grow">
          <p className="font-semibold text-foreground truncate">{link.title}</p>
          <p className="text-sm text-muted-foreground truncate">{link.url}</p>
        </div>
        <div className="flex flex-col items-center gap-1">
           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onMoveUp} disabled={isFirst} aria-label="Move up">
            <ArrowUp className="h-4 w-4" />
          </Button>
           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onMoveDown} disabled={isLast} aria-label="Move down">
            <ArrowDown className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <BarChart2 className="h-4 w-4" />
          <span>{link.clicks.toLocaleString()} clicks</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor={`pin-switch-${link.id}`} className="flex items-center gap-2 cursor-pointer">
              <Pin className="h-4 w-4" />
              <span>Pin</span>
            </Label>
            <Switch id={`pin-switch-${link.id}`} checked={link.isPinned} onCheckedChange={onTogglePin} />
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onEdit}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
