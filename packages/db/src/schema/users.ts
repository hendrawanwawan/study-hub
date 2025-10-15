import { sql } from 'drizzle-orm';
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// Enum sebagai constant
export const UserRole = {
  MAHASISWA: 'MAHASISWA',
  DOSEN: 'DOSEN',
  MODERATOR: 'MODERATOR',
  ADMIN: 'ADMIN',
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

// Table: users
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: text('role', { enum: Object.values(UserRole) as [string, ...string[]] })
    .notNull()
    .default(UserRole.MAHASISWA),
  emailVerified: integer('email_verified', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

// Table: profiles
export const profiles = sqliteTable('profiles', {
  userId: text('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  major: text('major'),
  semester: integer('semester'),
  avatarUrl: text('avatar_url'),
});

// Table: bookmarks
export const bookmarks = sqliteTable('bookmarks', {
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  noteId: text('note_id').notNull(), // Will reference notes.id
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
}, (table) => ({
  pk: sql`PRIMARY KEY (${table.userId}, ${table.noteId})`,
}));

// Table: upvotes
export const upvotes = sqliteTable('upvotes', {
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  noteId: text('note_id').notNull(), // Will reference notes.id
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
}, (table) => ({
  pk: sql`PRIMARY KEY (${table.userId}, ${table.noteId})`,
}));