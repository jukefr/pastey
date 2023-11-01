-- DropForeignKey
ALTER TABLE "pastes" DROP CONSTRAINT "pastes_userId_fkey";

-- AddForeignKey
ALTER TABLE "pastes" ADD CONSTRAINT "pastes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
