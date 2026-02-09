import { Module } from '@nestjs/common';
import { DatabaseProvider } from './database.provider';

@Module({
  providers: [DatabaseProvider],
  exports: ['PG_POOL']
})
export class DatabaseModule {}
