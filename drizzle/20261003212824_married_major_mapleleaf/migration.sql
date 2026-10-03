CREATE TABLE "puzzle" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "puzzle_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"color" text,
	"user_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "solve" RENAME COLUMN "createdAt" TO "created_at";--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "time" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "puzzle_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "solve" ALTER COLUMN "created_at" SET DATA TYPE timestamp USING "created_at"::timestamp;--> statement-breakpoint
ALTER TABLE "puzzle" ADD CONSTRAINT "puzzle_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "solve" ADD CONSTRAINT "solve_puzzle_id_puzzle_id_fkey" FOREIGN KEY ("puzzle_id") REFERENCES "puzzle"("id");