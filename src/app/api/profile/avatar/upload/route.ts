import { randomUUID } from 'node:crypto';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { eq } from 'drizzle-orm';
import sharp from 'sharp';

import { auth } from '@/features/auth/auth';
import { s3 } from '@/lib/s3';
import { db } from '@/db';
import { user } from '@/db/schema';

export const runtime = 'nodejs';

const MAX_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Missing image' }, { status: 400 });
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: 'Image is too large' }, { status: 413 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: 'Unsupported image format' },
      { status: 415 },
    );
  }

  try {
    const buffer = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(512, 512, {
        fit: 'cover',
        position: 'attention',
      })
      .webp({ quality: 85 })
      .toBuffer();

    const key = `avatars/${session.user.id}/${randomUUID()}.webp`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET!,
        Key: key,
        Body: buffer,
        ContentType: 'image/webp',
      }),
    );

    const avatarUrl = `${process.env.S3_WEB_ENDPOINT}/${key}`;

    await db
      .update(user)
      .set({
        image: avatarUrl,
      })
      .where(eq(user.id, session.user.id));

    return NextResponse.json({
      url: avatarUrl,
    });
  } catch (error) {
    console.error('Avatar upload failed:', error);

    return NextResponse.json(
      { error: 'Failed to upload avatar' },
      { status: 500 },
    );
  }
}
