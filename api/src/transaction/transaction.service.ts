import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { Tables } from 'src/schema/database.types';
import { CreateTransactionDto } from 'src/transaction/dto/create-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(
    @Inject('SUPABASE_CLIENT') private readonly supabase: SupabaseClient,
  ) {}

  async create(transaction: CreateTransactionDto) {
    const { data, error } = await this.supabase
      .from('transaction')
      .insert([transaction]);
    if (error) throw new BadRequestException();
    return data;
  }

  async createTransactionAnalysed(
    body: Omit<Tables<'transaction_analysed'>, 'id' | 'created_at'>,
  ) {
    const { data, error } = await this.supabase
      .from('transaction_analysed')
      .insert([body]);
    if (error) throw new BadRequestException();
    return data;
  }

  async findAll(from: 'transaction' | 'transaction_analysed') {
    const { data, error } = await this.supabase
      .from(from)
      .select()
      .order('created_at', { ascending: false });
    if (error) throw new BadRequestException();
    return data;
  }

  async lastFive() {
    const { data, error } = await this.supabase
      .from('transaction')
      .select()
      .order('created_at', { ascending: false })
      .limit(5);
    if (error) throw new BadRequestException();
    return data;
  }

  async lastFiveAnalysed(): Promise<Tables<'transaction_analysed'>[]> {
    const { data, error } = await this.supabase
      .from('transaction_analysed')
      .select()
      .order('created_at', { ascending: false })
      .limit(5);
    if (error) throw new BadRequestException();
    return data;
  }

  async find(
    key: 'hash' | 'blockNumber' | 'id',
    search: Tables<'transaction'>['hash' | 'blockNumber' | 'id'],
  ): Promise<Tables<'transaction'>[]> {
    const { data, error } = await this.supabase
      .from('transaction')
      .select('*')
      .eq(key, search);
    if (error) console.log(error);
    return data;
  }

  async findOne(
    key: 'hash' | 'blockNumber' | 'id',
    search: Tables<'transaction'>['hash' | 'blockNumber' | 'id'],
  ): Promise<Tables<'transaction'>> {
    const { data, error } = await this.supabase
      .from('transaction')
      .select('*')
      .eq(key, search)
      .single();
    if (error) console.log(error);
    return data;
  }

  async findOneAnalysed(
    key: 'id',
    search: Tables<'transaction_analysed'>['id'],
  ): Promise<Tables<'transaction_analysed'>[]> {
    const { data, error } = await this.supabase
      .from('transaction_analysed')
      .select('*')
      .eq(key, search)
      .single();
    if (error) console.log(error);
    return data;
  }
}
