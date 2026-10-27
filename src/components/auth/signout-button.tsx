'use client';

import { authClient } from '@/lib/auth-client';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export function SignOutButton() {
  const router = useRouter();

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="destructive" size="icon" aria-label="Sign out" />
        }
      >
        <LogOut />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sign out?</DialogTitle>
          <DialogDescription>
            Your solves, progress and other data is saved and will be loaded the
            next time you sign in.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose
            render={
              <Button
                variant="destructive"
                onClick={async () => {
                  await authClient.signOut();
                  router.refresh();
                  router.push('/');
                }}
              />
            }
          >
            Sign out
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
