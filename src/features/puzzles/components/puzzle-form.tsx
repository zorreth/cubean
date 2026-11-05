'use client';

import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { scrambleTypes } from '@/features/scramble/scramble-types';
import type { Puzzle } from '@/db/schema';

import { createPuzzle, updatePuzzle } from '../actions';
import { useSelectedPuzzleStore } from '../store';
import { createPuzzleSchema } from '../schema';

interface PuzzleFormProps {
  puzzle?: Puzzle;
  onSuccess?: () => void;
}

export function PuzzleForm({ puzzle, onSuccess }: PuzzleFormProps) {
  const t = useTranslations('Puzzle.form');
  const validationT = useTranslations('Puzzle.form.validation');

  const schema = createPuzzleSchema(validationT);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: puzzle?.name ?? '',
      scrambleType: puzzle?.scrambleType ?? 'none',
      color: puzzle?.color ?? '#ffffff',
    },
  });

  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const selectPuzzle = useSelectedPuzzleStore((s) => s.selectPuzzle);

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      const puzzleData = {
        name: data.name,
        scrambleType: data.scrambleType !== 'none' ? data.scrambleType : null,
        color: data.color,
      };

      if (puzzle) {
        await updatePuzzle(puzzle.id, puzzleData);
      } else {
        const newPuzzle = await createPuzzle(puzzleData);

        selectPuzzle(newPuzzle.id);
      }

      router.refresh();
      onSuccess?.();
    });
  });

  const scrambleGenerators = [
    { label: t('scrambleTypes.none'), value: 'none' },
    ...scrambleTypes.map((type) => ({
      label: t(`scrambleTypes.${type}`),
      value: type,
    })),
  ];

  return (
    <form onSubmit={onSubmit}>
      <FieldSet>
        <FieldGroup>
          <Controller
            control={control}
            name="scrambleType"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>{t('scrambleType')}</FieldLabel>
                <Select
                  aria-invalid={Boolean(fieldState.error)}
                  items={scrambleGenerators}
                  value={field.value}
                  onValueChange={(value) => {
                    field.onChange(value);
                    if (value && value !== 'none') {
                      setValue('name', t(`scrambleTypes.${value}`));
                      clearErrors('name');
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t('scrambleType')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {scrambleGenerators.map((g) => (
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
            <FieldLabel htmlFor="name">{t('name')}</FieldLabel>
            <Input
              id="name"
              placeholder={t('namePlaceholder')}
              aria-invalid={Boolean(errors.name)}
              autoComplete="off"
              {...register('name')}
            />
            {errors.name && <FieldError errors={[errors.name]} />}
          </Field>

          <Field>
            <FieldLabel htmlFor="color">{t('color')}</FieldLabel>
            <Controller
              control={control}
              name="color"
              render={({ field, fieldState }) => (
                <>
                  <Input
                    aria-invalid={Boolean(errors.color)}
                    id="color"
                    type="color"
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </>
              )}
            />
          </Field>

          <Field>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? puzzle
                  ? t('updating')
                  : t('creating')
                : t('submit')}
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
