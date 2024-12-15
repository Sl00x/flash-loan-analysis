import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({
    description: 'The hash of the transaction',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  hash: string;

  @ApiProperty({
    description: 'From',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  from: string;

  @ApiProperty({
    description: 'Block Number',
    type: Number,
  })
  @IsNumber()
  @IsNotEmpty()
  blockNumber: number;

  @ApiProperty({
    description: 'To',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  to: string;

  @ApiProperty({
    description: 'Value',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  value: string;
}
