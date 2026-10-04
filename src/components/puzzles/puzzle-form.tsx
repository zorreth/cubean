'use client';

import {
  Field,
  FieldDescription,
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

const scrambleGenerators = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: 'cube-3x3' },
  { label: 'Cube 2x2', value: 'cube-2x2' },
];

export function PuzzleForm() {
  return (
    <form>
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input id="name" placeholder="e.g. Cube 4x4" autoComplete="off" />
          </Field>

          <Field>
            <FieldLabel>Scramble Generator</FieldLabel>
            <Select defaultValue="none" items={scrambleGenerators}>
              <SelectTrigger>
                <SelectValue placeholder="Scramble Generator" />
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
          </Field>

          <Field>
            <FieldLabel htmlFor="color">Color</FieldLabel>
            <Input id="color" defaultValue="#fff" type="color" />
          </Field>

          <Field>
            <Button type="submit">Submit</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
