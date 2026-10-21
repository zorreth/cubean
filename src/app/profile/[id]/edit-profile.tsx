'use client';

import { updateUser } from '@/actions/users';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldError,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetHeader,
} from '@/components/ui/sheet';
import { ProfileInputs, profileSchema } from '@/lib/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from '@/components/ui/select';
import { countryOptions, getFlagEmoji } from '@/lib/country-code';

export function EditProfile({ profile }: { profile: ProfileInputs }) {
  const [open, setOpen] = useState(false);
  const { refetch } = authClient.useSession();

  const router = useRouter();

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
      const result = await updateUser(data);

      if (!result.ok) {
        setError(result.field, { type: 'server', message: result.message });
        return;
      }

      setOpen(false);
      router.replace(`/profile/${result.user.username || result.user.id}`);
      refetch();
    } catch (error) {
      console.error(error);
    }
  });

  const items = [
    { label: 'No country', value: '' },
    ...countryOptions.map((country) => ({
      label: `${getFlagEmoji(country.code)} ${country.name}`,
      value: country.code,
    })),
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button size="lg" variant="outline" />}>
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
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  placeholder="Name"
                  autoComplete="off"
                  {...register('name')}
                />
                {errors.name && <FieldError errors={[errors.name]} />}
              </Field>

              <Controller
                control={control}
                name="countryCode"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Country</FieldLabel>
                    <Select
                      items={items}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent>
                        {items.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Field>
                <FieldLabel htmlFor="username">Username</FieldLabel>
                <Input
                  id="username"
                  placeholder="Username"
                  autoComplete="off"
                  {...register('username')}
                />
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
