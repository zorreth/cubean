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
import { createPuzzle, updatePuzzle } from '@/actions/puzzles';
import { useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { puzzleSchema, PuzzleInputs } from '@/lib/schemas';
import { useRouter } from 'next/navigation';
import { ScrambleType, mapScramblerName, scrambleTypes } from '@/lib/scramble';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { puzzle } from '@/db/schema';

interface PuzzleFormProps {
  puzzle?: typeof puzzle.$inferSelect;
  onSuccess?: () => void;
}

export function PuzzleForm({ puzzle, onSuccess }: PuzzleFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PuzzleInputs>({
    resolver: zodResolver(puzzleSchema),
    defaultValues: {
      name: puzzle?.name ?? '',
      scrambleType: (puzzle?.scrambleType ?? 'none') as ScrambleType,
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
    { label: 'None', value: 'none' },
    ...scrambleTypes.map((t) => ({ label: mapScramblerName[t], value: t })),
  ];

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
                  items={scrambleGenerators}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Scramble Type" />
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
            <FieldLabel htmlFor="color">Color</FieldLabel>
            <Controller
              control={control}
              name="color"
              render={({ field, fieldState }) => (
                <>
                  <Input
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
              {isPending ? 'Creating...' : 'Submit'}
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
