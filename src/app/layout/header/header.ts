import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatBadge } from '@angular/material/badge';
import { MatButton } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BusyService } from '../../core/services/busy.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-header',
  imports: [MatIcon, MatBadge, MatButton, RouterLink, RouterLinkActive, MatProgressBarModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  busyService = inject(BusyService);
  cartService = inject(CartService);
}
