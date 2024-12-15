import { forwardRef, Module } from '@nestjs/common';
import { AnalysisModule } from 'src/analysis/analysis.module';
import { EtherModule } from 'src/ether/ether.module';
import { TransactionModule } from 'src/transaction/transaction.module';
import { BlockController } from './block.controller';
import { BlockService } from './block.service';

@Module({
  imports: [EtherModule, AnalysisModule, forwardRef(() => TransactionModule)],
  controllers: [BlockController],
  providers: [BlockService],
  exports: [BlockService],
})
export class BlockModule {}
