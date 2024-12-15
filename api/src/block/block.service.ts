import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { Database, Tables } from 'src/schema/database.types';

type SearchKey = 'id' | 'number' | 'created_at';

@Injectable()
export class BlockService {
  constructor(
    @Inject('SUPABASE_CLIENT')
    private readonly supabase: SupabaseClient<Database>,
  ) {}

  async create(block: Omit<Tables<'block'>, 'id' | 'created_at'>) {
    const { data, error } = await this.supabase
      .from('block')
      .upsert(block)
      .select('*, transactions(*)')
      .single();
    if (error) throw new BadRequestException();
    return data;
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('block')
      .select('*, transactions(id, txHash, details, isAttack, severity)')
      .order('created_at', { ascending: false });
    if (error) throw new BadRequestException();
    return data;
  }

  async lastFive() {
    const { data, error } = await this.supabase
      .from('block')
      .select()
      .order('created_at', { ascending: false })
      .limit(5);
    if (error) throw new BadRequestException();
    return data;
  }

  async findMany(key: SearchKey, search: Tables<'block'>[SearchKey]) {
    const { data, error } = await this.supabase
      .from('block')
      .select('*, transactions(id, txHash, details, isAttack, severity)')
      .eq(key, search);
    if (error) console.log(error);
    return data;
  }

  async findOne(key: SearchKey, search: Tables<'block'>[SearchKey]) {
    const { data, error } = await this.supabase
      .from('block')
      .select('*, transactions(id, txHash, details, isAttack, severity)')
      .eq(key, search)
      .single();
    if (error) console.log(error);
    return data;
  }
}
