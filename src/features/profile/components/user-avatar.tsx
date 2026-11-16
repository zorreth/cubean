'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { User } from '@/db/schema';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function UserAvatar({ user }: { user: User }) {
  const t = useTranslations('Profile.edit');
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const onClick = () => {
    if (!uploading) inputRef.current?.click();
  };

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    try {
      if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error('Unsupported image format');
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error('Image must be smaller than 5 MB');
      }

      setUploading(true);

      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('/api/profile/avatar/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload image');
      }

      router.refresh();
    } catch (error) {
      console.error('Avatar upload failed:', error);
    } finally {
      setUploading(false);
      input.value = '';
    }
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
          <p>{t(uploading ? 'uploading' : 'avatar')}</p>
        </TooltipContent>
      </Tooltip>
    </>
  );
}
