import { sql } from 'drizzle-orm';
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { users } from './users';
import { courses } from './courses';

// File type enum
export const FileType = {
  PDF: 'PDF',
  DOCX: 'DOCX',
  IMAGE: 'IMAGE',
  TEXT: 'TEXT',
} as const;

export type FileType = typeof FileType[keyof typeof FileType];

// Table: notes
export const notes = sqliteTable('notes', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  fileType: text('file_type', { enum: Object.values(FileType) as [string, ...string[]] })
    .notNull(),
  fileUrl: text('file_url').notNull(),
  authorId: text('author_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  courseId: text('course_id')
    .notNull()
    .references(() => courses.id, { onDelete: 'cascade' }),
  upvoteCount: integer('upvote_count').notNull().default(0),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

// Table: comments
export const comments = sqliteTable('comments', {
  id: text('id').primaryKey(),
  content: text('content').notNull(),
  authorId: text('author_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  noteId: text('note_id')
    .notNull()
    .references(() => notes.id, { onDelete: 'cascade' }),
  parentId: text('parent_id'), // Self-reference untuk threading
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});