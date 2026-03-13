import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProvedoresModule } from './provedores/provedores.module';

@Module({
  imports: [ProvedoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
