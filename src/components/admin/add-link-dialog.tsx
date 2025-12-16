"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { validateLink } from '@/app/actions';
import type { Link, LinkValues } from '@/lib/types';
import { linkSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';

type AddLinkDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (link: Link) => void;
  linkToEdit?: Link | null;
};

export function AddLinkDialog({ open, onOpenChange, onSave, linkToEdit }: AddLinkDialogProps) {
  const [isChecking, setIsChecking] = useState(false);
  const [spamWarning, setSpamWarning] = useState<{ isSafe: boolean; reason?: string } | null>(null);

  const form = useForm<LinkValues>({
    resolver: zodResolver(linkSchema),
    defaultValues: {
      title: '',
      url: '',
    },
  });
  
  useEffect(() => {
    if (linkToEdit) {
      form.reset({
        title: linkToEdit.title,
        url: linkToEdit.url,
      });
    } else {
      form.reset({
        title: '',
        url: '',
      });
    }
  }, [linkToEdit, form, open]);


  const handleDialogClose = () => {
    form.reset({ title: '', url: '' });
    onOpenChange(false);
  };

  const onSubmit = async (values: LinkValues) => {
    setIsChecking(true);
    const validationResult = await validateLink({ url: values.url });
    setIsChecking(false);

    if (!validationResult.isSafe) {
      setSpamWarning(validationResult);
      return;
    }

    const newLink: Link = {
      id: linkToEdit?.id || new Date().toISOString(),
      title: values.title,
      url: values.url,
      isPinned: linkToEdit?.isPinned || false,
      clicks: linkToEdit?.clicks || 0,
      order: linkToEdit?.order || 0,
    };

    onSave(newLink);
    handleDialogClose();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{linkToEdit ? 'Edit link' : 'Add new link'}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="My personal website" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="ghost" onClick={handleDialogClose}>Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={isChecking}>
                  {isChecking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isChecking ? 'Checking...' : 'Save'}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={!!spamWarning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Potential Risk Detected</AlertDialogTitle>
            <AlertDialogDescription>
              {spamWarning?.reason || 'The provided URL might be unsafe.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSpamWarning(null)}>
              Got it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
