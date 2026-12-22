import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../shared/models/product';
import { CartItem } from '../../shared/models/cart';
import { CartService } from '../../core/services/cart-service';
import { CartItemComponent } from './cart-item/cart-item';
import { OrderSummary } from '../../shared/components/order-summary/order-summary';
import { EmptyState } from '../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-cart',
  imports: [CartItemComponent, OrderSummary, EmptyState],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
cartService = inject(CartService);
}
