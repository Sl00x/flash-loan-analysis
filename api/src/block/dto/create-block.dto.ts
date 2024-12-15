import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateBlockDto {
  @ApiProperty({
    description: 'The number of the block to retrieve',
    example: 17000000,
    type: Number,
  })
  @IsNumber()
  @IsNotEmpty()
  blockNumber?: number;

  @ApiProperty({
    description: 'The number of the block to retrieve',
    example: 17000000,
    type: Number,
  })
  @IsString()
  @IsNotEmpty()
  transactionHash?: string;
}
