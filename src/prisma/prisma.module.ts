import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // ! Makes sure that the service is available to all modules
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
