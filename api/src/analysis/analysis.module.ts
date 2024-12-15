import { forwardRef, Module } from '@nestjs/common';
import { AlchemyModule } from 'src/alchemy/alchemy.module';
import { BlockModule } from 'src/block/block.module';
import { EtherModule } from 'src/ether/ether.module';
import { TransactionModule } from 'src/transaction/transaction.module';
import { AnalysisService } from './analysis.service';

@Module({
  imports: [
    AlchemyModule,
    EtherModule,
    forwardRef(() => TransactionModule),
    forwardRef(() => BlockModule),
  ],
  providers: [AnalysisService],
  exports: [AnalysisService],
})
export class AnalysisModule {}
