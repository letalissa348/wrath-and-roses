CREATE TABLE "bookmarks" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"book_id" integer NOT NULL,
	"chapter_id" integer NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"highlight" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "books" (
	"id" serial PRIMARY KEY,
	"slug" text NOT NULL UNIQUE,
	"title" text NOT NULL,
	"author" text NOT NULL,
	"synopsis" text DEFAULT '' NOT NULL,
	"cover_url" text DEFAULT '/placeholder.png' NOT NULL,
	"category" text DEFAULT 'Dark Romance' NOT NULL,
	"price_dzd" numeric(10,2) DEFAULT '0' NOT NULL,
	"price_eur" numeric(10,2) DEFAULT '0' NOT NULL,
	"price_usd" numeric(10,2) DEFAULT '0' NOT NULL,
	"has_print_edition" boolean DEFAULT false NOT NULL,
	"is_bundle" boolean DEFAULT false NOT NULL,
	"rating_avg" numeric(3,2) DEFAULT '0' NOT NULL,
	"rating_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "chapters" (
	"id" serial PRIMARY KEY,
	"book_id" integer NOT NULL,
	"index" integer NOT NULL,
	"title" text NOT NULL,
	"content" text DEFAULT '' NOT NULL,
	"is_preview" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "library" (
	"user_id" text,
	"book_id" integer,
	"is_favorite" boolean DEFAULT false NOT NULL,
	"added_at" timestamp DEFAULT now(),
	CONSTRAINT "library_pkey" PRIMARY KEY("user_id","book_id")
);
--> statement-breakpoint
CREATE TABLE "manuscript_submissions" (
	"id" serial PRIMARY KEY,
	"author_name" text NOT NULL,
	"author_email" text NOT NULL,
	"title" text NOT NULL,
	"synopsis" text DEFAULT '' NOT NULL,
	"file_url" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'submitted' NOT NULL,
	"publisher_note" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" serial PRIMARY KEY,
	"order_id" integer NOT NULL,
	"book_id" integer NOT NULL,
	"format" text DEFAULT 'epub' NOT NULL,
	"unit_price" numeric(10,2) DEFAULT '0' NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"total" numeric(10,2) DEFAULT '0' NOT NULL,
	"payment_method" text DEFAULT 'card' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "reading_progress" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"book_id" integer NOT NULL,
	"chapter_id" integer NOT NULL,
	"scroll_percent" numeric(5,2) DEFAULT '0' NOT NULL,
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"user_name" text DEFAULT 'Reader' NOT NULL,
	"book_id" integer NOT NULL,
	"rating" integer NOT NULL,
	"comment" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "wishlist" (
	"user_id" text,
	"book_id" integer,
	"added_at" timestamp DEFAULT now(),
	CONSTRAINT "wishlist_pkey" PRIMARY KEY("user_id","book_id")
);
--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "bookmarks" ADD CONSTRAINT "bookmarks_chapter_id_chapters_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "chapters"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "chapters" ADD CONSTRAINT "chapters_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "library" ADD CONSTRAINT "library_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id");--> statement-breakpoint
ALTER TABLE "reading_progress" ADD CONSTRAINT "reading_progress_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reading_progress" ADD CONSTRAINT "reading_progress_chapter_id_chapters_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "chapters"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "wishlist" ADD CONSTRAINT "wishlist_book_id_books_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE;