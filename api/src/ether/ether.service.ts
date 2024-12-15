import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';
import ContractEtherResponse from 'src/ether/interface/contract.abi';

@Injectable()
export class EtherService {
  constructor(private readonly httpService: HttpService) {}

  delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  async getContractAbi(
    contractAddress: string,
  ): Promise<ContractEtherResponse> {
    const { data } = await firstValueFrom(
      this.httpService
        .get<ContractEtherResponse>(
          `${process.env.ETHSCAN_API_BASEURL}?module=contract&action=getabi&address=${contractAddress}&apikey=${process.env.ETHSCAN_API_KEY}`,
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error);
            throw 'An error happened!';
          }),
        ),
    );
    return data;
  }

  async isContractVerified(contractAddress: string): Promise<boolean> {
    const { data } = await firstValueFrom(
      this.httpService
        .get<ContractEtherResponse>(
          `${process.env.ETHSCAN_API_BASEURL}?module=contract&action=checkverifystatus&contractaddress=${contractAddress}&guid=x3ryqcqr1zdknhfhkimqmizlcqpxncqc6nrvp3pgrcpfsqedqi&apikey=${process.env.ETHSCAN_API_KEY}`,
        )
        .pipe(
          catchError((error: AxiosError) => {
            console.error(error);
            throw 'An error happened!';
          }),
        ),
    );
    console.log(data);
    return data.status === 'Pass - Verified';
  }
}
