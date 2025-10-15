import { relations } from 'drizzle-orm';
import { users, profiles, bookmarks, upvotes } from './users';
import { courses } from './courses';
import { notes, comments } from './notes';

// User relations
export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
  notes: many(notes),
  comments: many(comments),
  bookmarks: many(bookmarks),
  upvotes: many(upvotes),
}));

// Profile relations
export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));

// Course relations
export const coursesRelations = relations(courses, ({ many }) => ({
  notes: many(notes),
}));

// Note relations
export const notesRelations = relations(notes, ({ one, many }) => ({
  author: one(users, {
    fields: [notes.authorId],
    references: [users.id],
  }),
  course: one(courses, {
    fields: [notes.courseId],
    references: [courses.id],
  }),
  comments: many(comments),
  bookmarks: many(bookmarks),
  upvotes: many(upvotes),
}));

// Comment relations
export const commentsRelations = relations(comments, ({ one, many }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
  }),
  note: one(notes, {
    fields: [comments.noteId],
    references: [notes.id],
  }),
  parent: one(comments, {
    fields: [comments.parentId],
    references: [comments.id],
    relationName: 'comment_replies',
  }),
  replies: many(comments, {
    relationName: 'comment_replies',
  }),
}));

// Bookmark relations
export const bookmarksRelations = relations(bookmarks, ({ one }) => ({
  user: one(users, {
    fields: [bookmarks.userId],
    references: [users.id],
  }),
  note: one(notes, {
    fields: [bookmarks.noteId],
    references: [notes.id],
  }),
}));

// Upvote relations
export const upvotesRelations = relations(upvotes, ({ one }) => ({
  user: one(users, {
    fields: [upvotes.userId],
    references: [users.id],
  }),
  note: one(notes, {
    fields: [upvotes.noteId],
    references: [notes.id],
  }),
}));