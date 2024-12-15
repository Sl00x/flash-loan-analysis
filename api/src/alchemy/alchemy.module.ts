import { Network, Alchemy } from 'alchemy-sdk';
import { Module, Global } from '@nestjs/common';

@Global()
@Module({
  providers: [
    {
      provide: 'ALCHEMY_CLIENT',
      useFactory: (): Alchemy => {
        const apiKey = process.env.ALCHEMY_API_KEY;
        const network = Network.ETH_MAINNET;
        if (!apiKey || !network) {
          throw new Error('Alchemy apiKey and network must be provided.');
        }
        return new Alchemy({
          apiKey,
          network,
        });
      },
    },
  ],
  exports: ['ALCHEMY_CLIENT'],
})
export class AlchemyModule {}
