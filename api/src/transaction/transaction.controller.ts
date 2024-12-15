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
    return this.transactionService.findAll();
  }

  @Get('last')
  getLastAnalysedFive(): Promise<Tables<'transactions'>[]> {
    return this.transactionService.lastFive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.transactionService.findOne('id', id);
  }
}
