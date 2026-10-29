import { db } from '@/db';
import { betterAuth, SocialProviders } from 'better-auth';
import { anonymous } from 'better-auth/plugins';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import * as schema from '@/db/schema';
import { eq } from 'drizzle-orm';

const {
  DISCORD_CLIENT_ID,
  DISCORD_CLIENT_SECRET,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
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
    },
  },
  socialProviders,
});

export function getEnabledProviders(): Record<string, boolean> {
  return {
    discord: Boolean(DISCORD_CLIENT_ID && DISCORD_CLIENT_SECRET),
    google: Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET),
    github: Boolean(GITHUB_CLIENT_ID && GITHUB_CLIENT_SECRET),
  };
}
