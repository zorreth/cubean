CREATE TYPE "puzzle_type" AS ENUM('3x3x3', '2x2x2', '4x4x4', '5x5x5', '6x6x6', '7x7x7', 'clock', 'megaminx', 'pyraminx', 'skewb', 'square1');--> statement-breakpoint
ALTER TABLE "puzzle" RENAME COLUMN "name_key" TO "puzzle_type";--> statement-breakpoint
ALTER TABLE "puzzle" ALTER COLUMN "name" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "puzzle" ALTER COLUMN "puzzle_type" SET DATA TYPE "puzzle_type" USING "puzzle_type"::"puzzle_type";