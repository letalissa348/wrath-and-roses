import { pgTable, serial, text, integer, timestamp, boolean, numeric, primaryKey } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
  id: serial().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  synopsis: text("synopsis").notNull().default(""),
  coverUrl: text("cover_url").notNull().default("/placeholder.png"),
  category: text("category").notNull().default("Dark Romance"),
  priceDzd: numeric("price_dzd", { precision: 10, scale: 2 }).notNull().default("0"),
  priceEur: numeric("price_eur", { precision: 10, scale: 2 }).notNull().default("0"),
  priceUsd: numeric("price_usd", { precision: 10, scale: 2 }).notNull().default("0"),
  hasPrintEdition: boolean("has_print_edition").notNull().default(false),
  isBundle: boolean("is_bundle").notNull().default(false),
  ratingAvg: numeric("rating_avg", { precision: 3, scale: 2 }).notNull().default("0"),
  ratingCount: integer("rating_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chapters = pgTable("chapters", {
  id: serial().primaryKey(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  index: integer("index").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull().default(""),
  isPreview: boolean("is_preview").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const readingProgress = pgTable("reading_progress", {
  id: serial().primaryKey(),
  userId: text("user_id").notNull(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  chapterId: integer("chapter_id").notNull().references(() => chapters.id, { onDelete: "cascade" }),
  scrollPercent: numeric("scroll_percent", { precision: 5, scale: 2 }).notNull().default("0"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const bookmarks = pgTable("bookmarks", {
  id: serial().primaryKey(),
  userId: text("user_id").notNull(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  chapterId: integer("chapter_id").notNull().references(() => chapters.id, { onDelete: "cascade" }),
  note: text("note").notNull().default(""),
  highlight: text("highlight").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const library = pgTable("library", {
  userId: text("user_id").notNull(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  isFavorite: boolean("is_favorite").notNull().default(false),
  addedAt: timestamp("added_at").defaultNow(),
}, (t) => ([
  primaryKey({ columns: [t.userId, t.bookId] }),
]));

export const reviews = pgTable("reviews", {
  id: serial().primaryKey(),
  userId: text("user_id").notNull(),
  userName: text("user_name").notNull().default("Reader"),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial().primaryKey(),
  userId: text("user_id").notNull(),
  status: text("status").notNull().default("pending"),
  currency: text("currency").notNull().default("USD"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull().default("0"),
  paymentMethod: text("payment_method").notNull().default("card"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial().primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  bookId: integer("book_id").notNull().references(() => books.id),
  format: text("format").notNull().default("epub"),
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull().default("0"),
  quantity: integer("quantity").notNull().default(1),
});

export const wishlist = pgTable("wishlist", {
  userId: text("user_id").notNull(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  addedAt: timestamp("added_at").defaultNow(),
}, (t) => ([
  primaryKey({ columns: [t.userId, t.bookId] }),
]));

export const manuscriptSubmissions = pgTable("manuscript_submissions", {
  id: serial().primaryKey(),
  authorName: text("author_name").notNull(),
  authorEmail: text("author_email").notNull(),
  title: text("title").notNull(),
  synopsis: text("synopsis").notNull().default(""),
  fileUrl: text("file_url").notNull().default(""),
  status: text("status").notNull().default("submitted"),
  publisherNote: text("publisher_note").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});
