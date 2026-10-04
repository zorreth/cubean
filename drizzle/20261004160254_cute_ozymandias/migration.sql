ALTER TABLE "puzzle" ADD COLUMN "is_favorite" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "is_penalty" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "is_dnf" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzle" ALTER COLUMN "user_id" DROP NOT NULL;