import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Produto } from './produto';

@Injectable({
  providedIn: 'root',
})
export class SupabaseApi {
  SUPABASE_URL="https://pflcpwcagflwaprkqvcm.supabase.co"
  SUPABASE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmbGNwd2NhZ2Zsd2FwcmtxdmNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4NjYwNjIsImV4cCI6MjA3NzQ0MjA2Mn0.Jz9bCWatJw7jnvPd1WK-BYR8jWZouX1AIfqwXNzPHnQ"
  supabase!: SupabaseClient;
    
  constructor() {
    this.supabase = createClient(this.SUPABASE_URL,this.SUPABASE_KEY);
  }

  async listar() {
    let {data,error} = await this.supabase.from('produtos')
      .select()
    if(error) console.log(error);
      else console.log(data);
    return data || [];
  }

  async inserir(produto: Produto) {
    let { error } = await this.supabase.from('produtos')
      .insert({ nome: produto.nome, preco: produto.preco });
    if(error) console.log(error);
  }

}

