import {
  BadRequestException,
  HttpException,
  Inject,
  Injectable,
} from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { TransactionDto } from 'src/analysis/analysis.service';
import { Database, Tables } from 'src/schema/database.types';

@Injectable()
export class TransactionService {
  tableName: string = 'transactions';
  constructor(
    @Inject('SUPABASE_CLIENT')
    private readonly supabase: SupabaseClient<Database>,
  ) {}

  async create(transactions: TransactionDto[]) {
    console.log(transactions);
    const { data, error } = await this.supabase
      .from('transactions')
      .upsert(transactions)
      .select();
    if (error) {
      throw new HttpException(error, 400);
    }
    return data;
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('transactions')
      .select()
      .order('created_at', { ascending: false });
    if (error) throw new BadRequestException();
    return data;
  }

  async lastFive() {
    const { data, error } = await this.supabase
      .from('transactions')
      .select()
      .order('created_at', { ascending: false })
      .limit(5);
    if (error) throw new BadRequestException();
    return data;
  }

  async findMany(
    key: 'txHash' | 'block_id' | 'id',
    search: Tables<'transactions'>['txHash' | 'block_id' | 'id'],
  ) {
    const { data, error } = await this.supabase
      .from('transactions')
      .select('*')
      .eq(key, search);
    if (error) console.log(error);
    return data;
  }

  async findOne(
    key: 'txHash' | 'block_id' | 'id',
    search: Tables<'transactions'>['txHash' | 'block_id' | 'id'],
  ) {
    const { data, error } = await this.supabase
      .from('transactions')
      .select('*')
      .eq(key, search)
      .single();
    if (error) console.log(error);
    return data;
  }
}
