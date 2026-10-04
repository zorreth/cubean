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

const scrambleTypes = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: 'cube-3x3' },
  { label: 'Cube 2x2', value: 'cube-2x2' },
];

interface Inputs {
  name: string;
  scrambleType: string;
  color: string;
}

export function PuzzleForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      name: '',
      scrambleType: 'none',
      color: '#fff',
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    await createPuzzle({
      name: data.name,
      scrambleType: data.scrambleType !== 'none' ? data.scrambleType : null,
      color: data.color,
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
            <Button type="submit">Submit</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
