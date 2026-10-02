import { defineRelations } from 'drizzle-orm';
import {
  unique,
  varchar,
  integer,
  timestamp,
  pgTable,
} from 'drizzle-orm/pg-core';

export const users = pgTable(
  'users',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    provider: varchar().notNull(),
    providerId: varchar('provider_id').notNull(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [unique().on(t.provider, t.providerId)],
);

export const solves = pgTable('solves', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});

export const relations = defineRelations({ users, solves }, (r) => ({
  solves: {
    user: r.one.users({
      from: r.solves.userId,
      to: r.users.id,
    }),
  },
  users: {
    solves: r.many.solves(),
  },
}));
