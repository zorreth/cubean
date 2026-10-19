CREATE TYPE "penalty" AS ENUM('plus_two', 'dnf');--> statement-breakpoint
ALTER TABLE "solve" ADD COLUMN "penalty" "penalty";--> statement-breakpoint
ALTER TABLE "solve" DROP COLUMN "is_penalty";--> statement-breakpoint
ALTER TABLE "solve" DROP COLUMN "is_dnf";