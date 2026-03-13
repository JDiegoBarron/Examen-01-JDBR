import { Module } from '@nestjs/common';
import { ProvedoresController } from './provedores.controller';
import { ProvedoresService } from './provedores.service';

@Module({
  controllers: [ProvedoresController],
  providers: [ProvedoresService]
})
export class ProvedoresModule {}
