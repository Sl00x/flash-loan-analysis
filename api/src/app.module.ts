import { Module } from '@nestjs/common';
import { AlchemyModule } from './alchemy/alchemy.module';
import { BlockModule } from './block/block.module';
import { EtherModule } from './ether/ether.module';
import { SupabaseModule } from './supabase/supabase.module';
import { TransactionModule } from './transaction/transaction.module';
import { AnalysisModule } from './analysis/analysis.module';

@Module({
  imports: [
    SupabaseModule,
    AlchemyModule,
    TransactionModule,
    BlockModule,
    EtherModule,
    AnalysisModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
