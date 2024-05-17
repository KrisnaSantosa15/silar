-- DropForeignKey
ALTER TABLE `student` DROP FOREIGN KEY `student_classCode_fkey`;

-- AlterTable
ALTER TABLE `student` MODIFY `classCode` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `student` ADD CONSTRAINT `student_classCode_fkey` FOREIGN KEY (`classCode`) REFERENCES `silar_class`(`classCode`) ON DELETE SET NULL ON UPDATE CASCADE;
