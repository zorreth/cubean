CREATE TABLE "profile_puzzle" (
	"user_id" text,
	"puzzle_id" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "profile_puzzle_pkey" PRIMARY KEY("user_id","puzzle_id")
);
--> statement-breakpoint
ALTER TABLE "profile_puzzle" ADD CONSTRAINT "profile_puzzle_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "profile_puzzle" ADD CONSTRAINT "profile_puzzle_puzzle_id_puzzle_id_fkey" FOREIGN KEY ("puzzle_id") REFERENCES "puzzle"("id") ON DELETE CASCADE;