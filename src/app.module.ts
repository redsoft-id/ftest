import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScoresModule } from './scores/scores.module';
import { PlayersModule } from './players/players.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'ina_user', // Change this
      password: 'hh123456', // Change this
      database: 'apart', // Change this
      autoLoadEntities: true, // Auto-load entities from modules
      synchronize: true, // ⚠️ DANGER: Sets DB schema to match code. True for dev, False for prod.
      // logging: true, // enable SQL logging to diagnose schema sync issues
    }),
    ScoresModule,
    AuthModule,
    PlayersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
