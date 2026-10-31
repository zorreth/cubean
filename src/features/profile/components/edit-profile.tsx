'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Edit } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from '@/components/ui/field';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox';
import { authClient } from '@/features/auth/auth-client';
import type { Puzzle } from '@/db/schema';

import { updateProfile } from '../actions';
import { type ProfileInputs, profileSchema } from '../schema';

export function EditProfile({
  profile,
  puzzles,
}: {
  profile: ProfileInputs;
  puzzles: Puzzle[];
}) {
  const [open, setOpen] = useState(false);
  const { refetch } = authClient.useSession();

  const router = useRouter();
  const puzzleNames = new Map(
    puzzles.map((puzzle) => [String(puzzle.id), puzzle.name]),
  );

  const anchor = useComboboxAnchor();

  const {
    handleSubmit,
    register,
    setError,
    control,
    formState: { errors },
  } = useForm<ProfileInputs>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const result = await updateProfile(data);

      if (!result.ok) {
        setError(result.field, { type: 'server', message: result.message });
        return;
      }

      setOpen(false);
      router.replace(`/profile/${result.user.username || result.user.id}`);
      router.refresh();
      refetch();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button size="lg" variant="outline" className="flex-1" />}
      >
        <Edit /> Edit profile
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={onSubmit} className="flex flex-col flex-1">
          <FieldSet className="px-6">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Name*</FieldLabel>
                <Input
                  id="name"
                  placeholder="Name"
                  autoComplete="off"
                  {...register('name')}
                />
                {errors.name && <FieldError errors={[errors.name]} />}
              </Field>

              <Field>
                <FieldLabel htmlFor="username">Username</FieldLabel>
                <Input
                  id="username"
                  placeholder="Username"
                  autoComplete="off"
                  {...register('username')}
                />
                <FieldDescription>
                  Displayed in the public URL of your profile
                </FieldDescription>
                {errors.username && <FieldError errors={[errors.username]} />}
              </Field>

              <Field>
                <FieldLabel htmlFor="bio">Bio</FieldLabel>
                <Input
                  id="bio"
                  placeholder="Bio"
                  autoComplete="off"
                  {...register('bio')}
                />
                {errors.bio && <FieldError errors={[errors.bio]} />}
              </Field>

              <Controller
                name="puzzles"
                control={control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Puzzles</FieldLabel>
                    <Combobox
                      value={field.value}
                      onValueChange={field.onChange}
                      items={puzzles}
                      multiple
                    >
                      <ComboboxChips ref={anchor}>
                        <ComboboxValue>
                          {(values) => (
                            <>
                              {values.map((value: string) => (
                                <ComboboxChip key={value}>
                                  {puzzleNames.get(value) ?? value}
                                </ComboboxChip>
                              ))}
                              <ComboboxChipsInput />
                            </>
                          )}
                        </ComboboxValue>
                      </ComboboxChips>
                      <ComboboxContent anchor={anchor}>
                        <ComboboxEmpty>No puzzles found.</ComboboxEmpty>
                        <ComboboxList>
                          {(item: Puzzle) => (
                            <ComboboxItem key={item.id} value={String(item.id)}>
                              <div
                                className="size-2 rounded-xs"
                                style={{ backgroundColor: item.color }}
                              ></div>
                              {item.name}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                    <FieldDescription>
                      Select puzzles that will be displayed on your profile.
                    </FieldDescription>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </FieldSet>

          <SheetFooter>
            <Button type="submit">Save changes</Button>
            <SheetClose render={<Button variant="outline">Close</Button>} />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
