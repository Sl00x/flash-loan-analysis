import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AnalysisService } from 'src/analysis/analysis.service';
import { BlockService } from 'src/block/block.service';
import { TransactionService } from 'src/transaction/transaction.service';
import { CreateBlockDto } from './dto/create-block.dto';

@Controller('block')
export class BlockController {
  constructor(
    private readonly analysisService: AnalysisService,
    private readonly blockService: BlockService,
    private readonly transactionService: TransactionService,
  ) {}

  @Post()
  create(@Body() createBlockDto: CreateBlockDto) {
    return this.analysisService.analyseBlock(createBlockDto.blockNumber);
  }

  @Get('')
  findAll() {
    return this.blockService.findAll();
  }

  @Get('/last')
  findLast() {
    return this.blockService.lastFive();
  }

  @Get(':id/transactions')
  findTransactions(@Param('id') id: string) {
    return this.transactionService.findMany('block_id', id);
  }
}
