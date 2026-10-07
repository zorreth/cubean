CREATE TABLE "favorite_puzzle" (
	"user_id" text,
	"puzzle_id" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "favorite_puzzle_pkey" PRIMARY KEY("user_id","puzzle_id")
);
--> statement-breakpoint
ALTER TABLE "puzzle" DROP COLUMN "is_favorite";--> statement-breakpoint
ALTER TABLE "favorite_puzzle" ADD CONSTRAINT "favorite_puzzle_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "favorite_puzzle" ADD CONSTRAINT "favorite_puzzle_puzzle_id_puzzle_id_fkey" FOREIGN KEY ("puzzle_id") REFERENCES "puzzle"("id") ON DELETE CASCADE;