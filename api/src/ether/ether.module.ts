import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { EtherService } from 'src/ether/ether.service';

@Module({
  imports: [HttpModule],
  providers: [EtherService],
  exports: [EtherService],
})
export class EtherModule {}
