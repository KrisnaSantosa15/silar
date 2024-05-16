/*
  Warnings:

  - Added the required column `type` to the `assesment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `assesment` ADD COLUMN `type` ENUM('ADVENTURE', 'ALPHABET', 'NUMBER') NOT NULL;
