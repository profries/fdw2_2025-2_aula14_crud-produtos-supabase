import { Component, effect, signal } from '@angular/core';
import { CardProduto } from "../card-produto/card-produto";
import { Produto } from '../produto';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { collection, collectionData, Firestore, orderBy, query } from '@angular/fire/firestore';
import { SupabaseApi } from '../supabase-api';

@Component({
  selector: 'app-list-card-produtos',
  imports: [CardProduto/*, AsyncPipe*/],
  templateUrl: './list-card-produtos.html',
  styleUrl: './list-card-produtos.css'
})
export class ListCardProdutos {

  listaProdutos = signal<any[]>([]);

  constructor(private supabaseApi: SupabaseApi) {
    supabaseApi.listar().then(produtos => {
          this.listaProdutos.set(produtos);
    }).catch(error => console.log(error));
  }

}
