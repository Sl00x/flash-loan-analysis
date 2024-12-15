import { forwardRef, Module } from '@nestjs/common';
import { AnalysisModule } from 'src/analysis/analysis.module';
import { EtherModule } from 'src/ether/ether.module';
import { SupabaseModule } from 'src/supabase/supabase.module';
import { TransactionController } from './transaction.controller';
import { TransactionService } from './transaction.service';

@Module({
  imports: [SupabaseModule, EtherModule, forwardRef(() => AnalysisModule)],
  controllers: [TransactionController],
  providers: [TransactionService],
  exports: [TransactionService],
})
export class TransactionModule {}
