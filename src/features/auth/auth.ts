import { betterAuth } from 'better-auth/minimal';
import type { SocialProviders } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2';
import { anonymous } from 'better-auth/plugins';
import { and, eq, gt, isNotNull } from 'drizzle-orm';
import { createAuthMiddleware } from 'better-auth/api';

import { db } from '@/db';
import * as schema from '@/db/schema';

const {
  DISCORD_CLIENT_ID,
  DISCORD_CLIENT_SECRET,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
  VK_CLIENT_ID,
  VK_CLIENT_SECRET,
} = process.env;

const socialProviders: SocialProviders = {};

if (DISCORD_CLIENT_ID && DISCORD_CLIENT_SECRET) {
  socialProviders.discord = {
    clientId: DISCORD_CLIENT_ID,
    clientSecret: DISCORD_CLIENT_SECRET,
  };
}

if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
  };
}

if (GITHUB_CLIENT_ID && GITHUB_CLIENT_SECRET) {
  socialProviders.github = {
    clientId: GITHUB_CLIENT_ID,
    clientSecret: GITHUB_CLIENT_SECRET,
  };
}

if (VK_CLIENT_ID && VK_CLIENT_SECRET) {
  socialProviders.vk = {
    clientId: VK_CLIENT_ID,
    clientSecret: VK_CLIENT_SECRET,
  };
}

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  plugins: [
    anonymous({
      onLinkAccount: async ({ anonymousUser, newUser }) => {
        await db
          .update(schema.solve)
          .set({ userId: newUser.user.id })
          .where(eq(schema.solve.userId, anonymousUser.user.id));
      },
    }),
  ],
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: false,
      },
      bio: {
        type: 'string',
        required: false,
      },
      deletionRequestedAt: {
        type: 'date',
        required: false,
        input: false,
      },
      scheduledDeletionAt: {
        type: 'date',
        required: false,
        input: false,
      },
      isAdmin: {
        type: 'boolean',
        required: false,
        input: false,
      },
    },
  },
  hooks: {
    after: createAuthMiddleware(async (ctx) => {
      const newSession = ctx.context.newSession;

      if (!newSession) return;

      await db
        .update(schema.user)
        .set({
          deletionRequestedAt: null,
          scheduledDeletionAt: null,
        })
        .where(
          and(
            eq(schema.user.id, newSession.user.id),
            isNotNull(schema.user.scheduledDeletionAt),
            gt(schema.user.scheduledDeletionAt, new Date()),
          ),
        );
    }),
  },
  socialProviders,
  advanced: {
    ipAddress: {
      ipAddressHeaders: ['cf-connecting-ip'],
    },
  },
});

export function getEnabledProviders(): Record<string, boolean> {
  return {
    discord: Boolean(DISCORD_CLIENT_ID && DISCORD_CLIENT_SECRET),
    google: Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET),
    github: Boolean(GITHUB_CLIENT_ID && GITHUB_CLIENT_SECRET),
    vk: Boolean(VK_CLIENT_ID && VK_CLIENT_SECRET),
  };
}
