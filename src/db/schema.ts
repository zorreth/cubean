import { defineRelations } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

import { scrambleTypes } from '@/features/scramble/scramble-types';
import { penalties } from '@/features/solves/utils/penalties';
import { puzzleTypes } from '@/features/puzzles/schema';

const timestamps = {
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
};

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  image: text('image'),
  username: text('username').unique(),
  bio: text('bio'),
  isAnonymous: boolean('is_anonymous').default(false).notNull(),
  isAdmin: boolean('is_admin').default(false).notNull(),
  isProfilePublic: boolean('is_profile_public').default(false).notNull(),
  deletionRequestedAt: timestamp('deletion_requested_at'),
  scheduledDeletionAt: timestamp('scheduled_deletion_at'),
  ...timestamps,
});

export const session = pgTable(
  'session',
  {
    id: text('id').primaryKey(),
    expiresAt: timestamp('expires_at').notNull(),
    token: text('token').notNull().unique(),
    ipAddress: text('ip_address'),
    userAgent: text('user_agent'),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (table) => [index('session_userId_idx').on(table.userId)],
);

export const account = pgTable(
  'account',
  {
    id: text('id').primaryKey(),
    accountId: text('account_id').notNull(),
    providerId: text('provider_id').notNull(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    accessToken: text('access_token'),
    refreshToken: text('refresh_token'),
    idToken: text('id_token'),
    accessTokenExpiresAt: timestamp('access_token_expires_at'),
    refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
    scope: text('scope'),
    password: text('password'),
    ...timestamps,
  },
  (table) => [index('account_userId_idx').on(table.userId)],
);

export const verification = pgTable(
  'verification',
  {
    id: text('id').primaryKey(),
    identifier: text('identifier').notNull(),
    value: text('value').notNull(),
    expiresAt: timestamp('expires_at').notNull(),
    ...timestamps,
  },
  (table) => [index('verification_identifier_idx').on(table.identifier)],
);

export const scrambleTypeEnum = pgEnum('scramble_type', scrambleTypes);
export const puzzleTypeEnum = pgEnum('puzzle_type', puzzleTypes);

export const puzzle = pgTable('puzzle', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  puzzleType: puzzleTypeEnum('puzzle_type'),
  name: text('name').notNull(),
  color: text('color').notNull(),
  scrambleType: scrambleTypeEnum('scramble_type'),
  userId: text('user_id').references(() => user.id, { onDelete: 'cascade' }),
  ...timestamps,
});

export const penaltyEnum = pgEnum('penalty', penalties);

export const solve = pgTable(
  'solve',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    time: integer('time').notNull(),
    scramble: text('scramble'),
    penalty: penaltyEnum('penalty'),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    puzzleId: integer('puzzle_id')
      .notNull()
      .references(() => puzzle.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (table) => [
    index('solve_userId_createdAt_idx').on(table.userId, table.createdAt),
  ],
);

export const favoritePuzzle = pgTable(
  'favorite_puzzle',
  {
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    puzzleId: integer('puzzle_id')
      .notNull()
      .references(() => puzzle.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (table) => [primaryKey({ columns: [table.userId, table.puzzleId] })],
);

export const profilePuzzle = pgTable(
  'profile_puzzle',
  {
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    puzzleId: integer('puzzle_id')
      .notNull()
      .references(() => puzzle.id, { onDelete: 'cascade' }),
    position: integer('position').notNull().default(0),
    ...timestamps,
  },
  (table) => [primaryKey({ columns: [table.userId, table.puzzleId] })],
);

export const relations = defineRelations(
  { user, session, account, puzzle, solve, favoritePuzzle, profilePuzzle },
  (r) => ({
    user: {
      sessions: r.many.session(),
      accounts: r.many.account(),
      solves: r.many.solve(),
      puzzles: r.many.puzzle({ alias: 'creator' }),
      favoritePuzzles: r.many.puzzle({
        alias: 'favorites',
        from: r.user.id.through(r.favoritePuzzle.userId),
        to: r.puzzle.id.through(r.favoritePuzzle.puzzleId),
      }),
      profilePuzzles: r.many.puzzle({
        alias: 'profile',
        from: r.user.id.through(r.profilePuzzle.userId),
        to: r.puzzle.id.through(r.profilePuzzle.puzzleId),
      }),
    },
    session: {
      user: r.one.user({
        from: r.session.userId,
        to: r.user.id,
      }),
    },
    account: {
      user: r.one.user({
        from: r.account.userId,
        to: r.user.id,
      }),
    },
    puzzle: {
      user: r.one.user({
        alias: 'creator',
        from: r.puzzle.userId,
        to: r.user.id,
      }),
      favoredUsers: r.many.user({ alias: 'favorites' }),
      profiles: r.many.user({ alias: 'profile' }),
      solves: r.many.solve(),
    },
    solve: {
      user: r.one.user({
        from: r.solve.userId,
        to: r.user.id,
      }),
      puzzle: r.one.puzzle({
        from: r.solve.puzzleId,
        to: r.puzzle.id,
      }),
    },
  }),
);

export type User = typeof user.$inferSelect;
export type Puzzle = typeof puzzle.$inferSelect;
export type Solve = typeof solve.$inferSelect;
