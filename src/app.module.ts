import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PasteModule } from './paste/paste.module';

@Module({
  imports: [AuthModule, UserModule, PasteModule],
})
export class AppModule {}
