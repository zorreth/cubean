'use client';

import { useState, useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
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

import { updateProfile, updateProfilePrivacy } from '../actions';
import { type ProfileInputs, createProfileSchema } from '../schema';

export function EditProfile({
  profile,
  puzzles,
}: {
  profile: ProfileInputs;
  puzzles: Puzzle[];
}) {
  const [open, setOpen] = useState(false);

  const [isDisablingProfile, startDisableProfileTransition] = useTransition();

  const { refetch } = authClient.useSession();

  const router = useRouter();
  const anchor = useComboboxAnchor();

  const t = useTranslations('Profile.edit');
  const validationT = useTranslations('Profile.edit.validation');

  const schema = createProfileSchema(validationT);

  const {
    handleSubmit,
    register,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInputs>({
    resolver: zodResolver(schema),
    defaultValues: profile,
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const result = await updateProfile(data);

      if (!result.ok) {
        setError(result.field, {
          type: 'server',
          message: t(`errors.${result.code}`),
        });
        return;
      }

      setOpen(false);
      router.replace(`/profile/${result.user.username || result.user.id}`);
      router.refresh();
      refetch();
    } catch (error) {
      console.error('Failed to update profile', error);
      setError('root', {
        type: 'server',
        message: t('errors.GENERIC'),
      });
    }
  });

  const puzzleNames = new Map(
    puzzles.map((puzzle) => [String(puzzle.id), puzzle.name]),
  );

  const onDisableProfileClick = () => {
    startDisableProfileTransition(async () => {
      await updateProfilePrivacy(false);
      router.refresh();
    });
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button size="lg" variant="outline" className="flex-1" />}
      >
        <Edit /> {t('button')}
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{t('title')}</SheetTitle>
          <SheetDescription>{t('description')}</SheetDescription>
        </SheetHeader>

        <form onSubmit={onSubmit} className="flex flex-col flex-1">
          <FieldSet className="px-6">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">{t('nameLabel')}</FieldLabel>
                <Input
                  id="name"
                  placeholder={t('nameLabel')}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="off"
                  {...register('name')}
                />
                {errors.name && <FieldError errors={[errors.name]} />}
              </Field>

              <Field>
                <FieldLabel htmlFor="username">{t('usernameLabel')}</FieldLabel>
                <Input
                  id="username"
                  placeholder={t('usernameLabel')}
                  aria-invalid={Boolean(errors.username)}
                  autoComplete="off"
                  {...register('username')}
                />
                <FieldDescription>{t('usernameDescription')}</FieldDescription>
                {errors.username && <FieldError errors={[errors.username]} />}
              </Field>

              <Field>
                <FieldLabel htmlFor="bio">{t('bioLabel')}</FieldLabel>
                <Input
                  id="bio"
                  placeholder={t('bioLabel')}
                  aria-invalid={Boolean(errors.bio)}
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
                    <FieldLabel>{t('puzzlesLabel')}</FieldLabel>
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
                        <ComboboxEmpty>{t('noPuzzles')}</ComboboxEmpty>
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
                      {t('puzzlesDescription')}
                    </FieldDescription>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

            <FieldGroup>
              <Button
                type="button"
                variant="destructive"
                onClick={onDisableProfileClick}
                disabled={isDisablingProfile}
              >
                {t('disablePublicProfile')}
              </Button>
            </FieldGroup>

            {errors.root && (
              <FieldError className="text-center" errors={[errors.root]} />
            )}
          </FieldSet>

          <SheetFooter>
            <Button type="submit" disabled={isSubmitting}>
              {t('save')}
            </Button>
            <SheetClose
              render={<Button variant="outline">{t('close')}</Button>}
            />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
