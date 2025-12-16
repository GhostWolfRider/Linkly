import type { Link as LinkType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Pin } from 'lucide-react';
import { cn } from '@/lib/utils';

type LinkItemProps = {
  link: LinkType;
};

export function LinkItem({ link }: LinkItemProps) {
  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        'h-auto w-full text-left justify-start p-4 bg-card hover:bg-muted/50 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]',
        link.isPinned && 'ring-2 ring-primary'
      )}
    >
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        <div className="flex items-center w-full">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{link.title}</h3>
            <p className="text-sm text-muted-foreground truncate">{link.url}</p>
          </div>
          {link.isPinned && (
            <Pin className="w-4 h-4 text-primary ml-4 shrink-0" />
          )}
        </div>
      </a>
    </Button>
  );
}
