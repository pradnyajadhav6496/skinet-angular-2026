import { Component, inject, OnInit } from '@angular/core';
import { ShopService } from '../../../core/services/shop.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../shared/models/product';
import { CurrencyPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatLabel } from '@angular/material/select';
import { MatDivider } from '@angular/material/divider';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-product-details',
  imports: [
    CurrencyPipe,
    MatButton,
    MatIcon,
    MatFormField,
    MatInput,
    MatLabel,
    MatDivider
],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  shopService = inject(ShopService);
  activatedRoute = inject(ActivatedRoute);
  product? : Product;
  ngOnInit(){
    this.loadProduct();
  }

  loadProduct(){
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if(!id)
      return;
    this.shopService.getProduct(+id).subscribe({
      next : response => this.product = response,
      error: error => console.log(error),
    });
  }

}
