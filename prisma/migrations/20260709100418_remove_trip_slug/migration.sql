/*
  Warnings:

  - You are about to drop the column `slug` on the `Trip` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Trip_slug_key";

-- AlterTable
ALTER TABLE "Trip" DROP COLUMN "slug";
