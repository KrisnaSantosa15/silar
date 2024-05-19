/*
  Warnings:

  - You are about to drop the `adventures_mode` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `alphabets_mode` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `numbers_mode` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `adventures_mode` DROP FOREIGN KEY `adventures_mode_studentId_fkey`;

-- DropForeignKey
ALTER TABLE `alphabets_mode` DROP FOREIGN KEY `alphabets_mode_studentId_fkey`;

-- DropForeignKey
ALTER TABLE `numbers_mode` DROP FOREIGN KEY `numbers_mode_studentId_fkey`;

-- DropTable
DROP TABLE `adventures_mode`;

-- DropTable
DROP TABLE `alphabets_mode`;

-- DropTable
DROP TABLE `numbers_mode`;

-- CreateTable
CREATE TABLE `adventures` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `duration` INTEGER NOT NULL,
    `studentId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `alphabets` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `alphabet` VARCHAR(191) NOT NULL,
    `duration` INTEGER NOT NULL,
    `studentId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `numbers` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `number` INTEGER NOT NULL,
    `duration` INTEGER NOT NULL,
    `studentId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `adventures` ADD CONSTRAINT `adventures_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `alphabets` ADD CONSTRAINT `alphabets_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `numbers` ADD CONSTRAINT `numbers_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
