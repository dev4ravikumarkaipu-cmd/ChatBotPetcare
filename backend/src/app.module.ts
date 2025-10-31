import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PetsModule } from './pets/pets.module';
import { ChatModule } from './chat/chat.module';
import { RemindersModule } from './reminders/reminders.module';

@Module({
  imports: [PetsModule,RemindersModule,ChatModule],
  providers: [PrismaService],
})
export class AppModule {}
