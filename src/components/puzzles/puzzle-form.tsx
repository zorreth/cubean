'use client';

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from '../ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Controller, useForm } from 'react-hook-form';
import { createPuzzle } from '@/actions/puzzles';
import { useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { puzzleSchema, PuzzleInputs } from '@/lib/schemas';
import { useRouter } from 'next/navigation';

const scrambleTypes = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: 'cube-3x3' },
  { label: 'Cube 2x2', value: 'cube-2x2' },
];

interface PuzzleFormProps {
  onSuccess?: () => void;
}

export function PuzzleForm({ onSuccess }: PuzzleFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PuzzleInputs>({
    resolver: zodResolver(puzzleSchema),
    defaultValues: {
      name: '',
      scrambleType: 'none',
      color: '#ffffff',
    },
  });

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      await createPuzzle({
        name: data.name,
        scrambleType: data.scrambleType !== 'none' ? data.scrambleType : null,
        color: data.color,
      });

      router.refresh();
      onSuccess?.();
    });
  });

  return (
    <form onSubmit={onSubmit}>
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input
              id="name"
              placeholder="e.g. Cube 4x4"
              autoComplete="off"
              {...register('name')}
            />
            {errors.name && <FieldError errors={[errors.name]} />}
          </Field>

          <Controller
            control={control}
            name="scrambleType"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Scramble Type</FieldLabel>
                <Select
                  items={scrambleTypes}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Scramble Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {scrambleTypes.map((g) => (
                        <SelectItem key={g.value} value={g.value}>
                          {g.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Field>
            <FieldLabel htmlFor="color">Color</FieldLabel>
            <Input id="color" type="color" {...register('color')} />
            {errors.color && <FieldError errors={[errors.color]} />}
          </Field>

          <Field>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Creating...' : 'Submit'}
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
