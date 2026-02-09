import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksController } from './tasks/tasks.controller';
import { TasksModule } from './tasks/tasks.module';
import { DatabaseController } from './database/database.controller';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [TasksModule, DatabaseModule],
  controllers: [AppController, TasksController, DatabaseController],
  providers: [AppService],
})
export class AppModule {}
