'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from '@/components/ui/toast';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { User } from '@/db/schema';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function UserAvatar({ user }: { user: User }) {
  const t = useTranslations('Profile.edit.avatar');
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const onClick = () => {
    if (!uploading) inputRef.current?.click();
  };

  const uploadAvatar = async (file: File) => {
    try {
      if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error(t('errors.unsupportedFormat'));
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error(t('errors.bigFileSize'));
      }

      setUploading(true);

      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('/api/profile/avatar/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error(t('errors.invalidResponse'));
      }

      router.refresh();
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    toast.promise(uploadAvatar(file), {
      loading: t('uploading'),
      success: t('success'),
      error: (error: Error) => t('error', { error: error.message }),
    });
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        className="hidden"
        onChange={onFileChange}
      />

      <Tooltip>
        <TooltipTrigger
          render={
            <Avatar
              size="xl"
              role="button"
              tabIndex={uploading ? -1 : 0}
              aria-label={t('change')}
              aria-disabled={uploading}
              className="shrink-0 transition-opacity hover:opacity-80 cursor-pointer"
              onClick={onClick}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onClick();
                }
              }}
            >
              <AvatarImage src={user.image ?? undefined} />
              <AvatarFallback>{user.name.at(0)?.toUpperCase()}</AvatarFallback>
            </Avatar>
          }
        />
        <TooltipContent side="bottom" sideOffset={8}>
          <p>{t('change')}</p>
        </TooltipContent>
      </Tooltip>
    </>
  );
}
