/*
  Warnings:

  - You are about to drop the column `status` on the `Queue` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `Queue` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Queue" DROP CONSTRAINT "Queue_projectId_fkey";

-- AlterTable
ALTER TABLE "Queue" DROP COLUMN "status",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "failedJobs" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "isPaused" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "maxRetries" INTEGER NOT NULL DEFAULT 3,
ADD COLUMN     "processedJobs" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AddForeignKey
ALTER TABLE "Queue" ADD CONSTRAINT "Queue_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
