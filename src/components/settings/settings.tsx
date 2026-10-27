import { SettingsIcon } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { SignOutButton } from '../auth/signout-button';

export function Settings() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button size="icon" variant="outline" aria-label="Open settings" />
        }
      >
        <SettingsIcon />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
        </SheetHeader>

        <SheetFooter>
          <SignOutButton />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
