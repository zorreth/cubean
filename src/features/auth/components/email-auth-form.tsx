'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';

import {
  SignInInputs,
  signInSchema,
  SignUpInputs,
  signUpSchema,
} from '../schema';
import { authClient } from '../auth-client';

type Mode = 'sign-in' | 'sign-up';

export function EmailAuthForm() {
  const [mode, setMode] = useState<Mode>('sign-in');
  const t = useTranslations('Auth.emailAuth');

  const schema = mode === 'sign-in' ? signInSchema : signUpSchema;

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<SignInInputs | SignUpInputs>({
    resolver: zodResolver(schema),
  });

  const [isPending, startTransition] = useTransition();

  const switchMode = (mode: Mode) => {
    setMode(mode);
    clearErrors();
  };

  const onSubmit = handleSubmit((data) => {
    startTransition(async () => {
      const result =
        mode === 'sign-in'
          ? await authClient.signIn.email(data)
          : await authClient.signUp.email({
              ...data,
              name: 'name' in data ? data.name : '',
            });

      if (result.error) {
        const allowedCodes = new Set([
          'INVALID_EMAIL_OR_PASSWORD',
          'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL',
        ]);

        const { code } = result.error;

        if (code && allowedCodes.has(code)) {
          setError('root', { message: t(`errors.${code}`) });
        } else {
          setError('root', { message: t('errors.GENERIC') });
        }
      }
    });
  });

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup>
        {mode === 'sign-up' && (
          <Field>
            <FieldLabel htmlFor="name">{t('name')}</FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              placeholder="Speedcuber"
              {...register('name')}
            />
            {'name' in errors && errors.name && (
              <FieldError errors={[errors.name]} />
            )}
          </Field>
        )}

        <Field>
          <FieldLabel htmlFor="email">{t('email')}</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            {...register('email')}
          />
          {errors.email && <FieldError errors={[errors.email]} />}
        </Field>

        <Field>
          <FieldLabel htmlFor="password">{t('password')}</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="********"
            {...register('password')}
          />
          {errors.password && <FieldError errors={[errors.password]} />}
        </Field>

        <Button type="submit" disabled={isPending}>
          {mode === 'sign-in'
            ? isPending
              ? t('signingIn')
              : t('signIn')
            : isPending
              ? t('signingUp')
              : t('signUp')}
        </Button>

        {errors.root && (
          <FieldError className="text-center" errors={[errors.root]} />
        )}

        <span className="text-center text-sm text-muted-foreground">
          {mode === 'sign-in'
            ? t.rich('noAccount', {
                signUp: (chunks) => (
                  <button
                    type="button"
                    className="font-medium text-foreground"
                    onClick={() => switchMode('sign-up')}
                  >
                    {chunks}
                  </button>
                ),
              })
            : t.rich('haveAccount', {
                signIn: (chunks) => (
                  <button
                    type="button"
                    className="font-medium text-foreground"
                    onClick={() => switchMode('sign-in')}
                  >
                    {chunks}
                  </button>
                ),
              })}
        </span>
      </FieldGroup>
    </form>
  );
}
