import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Tables } from 'src/schema/database.types';
import { TransactionService } from './transaction.service';

@ApiTags('Transactions')
@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Get()
  findAll() {
    return this.transactionService.findAll('transaction_analysed');
  }

  @Get('last')
  getLastFive() {
    return this.transactionService.lastFive();
  }

  @Get('last/analysed')
  getLastAnalysedFive(): Promise<Tables<'transaction_analysed'>[]> {
    return this.transactionService.lastFiveAnalysed();
  }

  @Get(':txHash')
  findOne(@Param('txHash') txHash: string): Promise<Tables<'transaction'>> {
    return this.transactionService.findOne('hash', txHash);
  }

  @Get('analysed/:id')
  findAnalysed(
    @Param('id') id: string,
  ): Promise<Tables<'transaction_analysed'>[]> {
    return this.transactionService.findOneAnalysed('id', id);
  }
}
