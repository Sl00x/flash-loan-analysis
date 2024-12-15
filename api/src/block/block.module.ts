import { Module } from '@nestjs/common';
import { EtherModule } from 'src/ether/ether.module';
import { TransactionModule } from 'src/transaction/transaction.module';
import { BlockController } from './block.controller';
import { BlockService } from './block.service';

@Module({
  imports: [TransactionModule, EtherModule],
  controllers: [BlockController],
  providers: [BlockService],
})
export class BlockModule {}
