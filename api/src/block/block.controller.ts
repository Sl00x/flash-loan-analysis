import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Tables } from 'src/schema/database.types';
import { BlockService } from './block.service';
import { CreateBlockDto } from './dto/create-block.dto';

@Controller('block')
export class BlockController {
  constructor(private readonly blockService: BlockService) {}

  @Post()
  create(@Body() createBlockDto: CreateBlockDto) {
    if (createBlockDto.transactionHash) {
      return this.blockService.analyseTransaction(
        createBlockDto.transactionHash,
      );
    } else {
      return this.blockService.analyseBlock(createBlockDto.blockNumber);
    }
  }

  @Get(':blockNumber')
  findOne(
    @Param('blockNumber') blockNumber: number,
  ): Promise<Tables<'transaction'>[]> {
    return this.blockService.find(blockNumber);
  }
}
