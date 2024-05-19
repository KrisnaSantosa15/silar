/*
  Warnings:

  - You are about to drop the column `question` on the `assesment` table. All the data in the column will be lost.
  - You are about to drop the column `teacherId` on the `assesment` table. All the data in the column will be lost.
  - Added the required column `clarity` to the `assesment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `classCode` to the `assesment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `comprehension` to the `assesment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fluency` to the `assesment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `assesment` DROP FOREIGN KEY `assesment_teacherId_fkey`;

-- AlterTable
ALTER TABLE `assesment` DROP COLUMN `question`,
    DROP COLUMN `teacherId`,
    ADD COLUMN `clarity` INTEGER NOT NULL,
    ADD COLUMN `classCode` VARCHAR(191) NOT NULL,
    ADD COLUMN `comprehension` INTEGER NOT NULL,
    ADD COLUMN `fluency` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `assesment` ADD CONSTRAINT `assesment_classCode_fkey` FOREIGN KEY (`classCode`) REFERENCES `silar_class`(`classCode`) ON DELETE RESTRICT ON UPDATE CASCADE;
