import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <!-- Top Announcement Bar (Calm Deep Navy) -->
    <div class="bg-aurora-navy text-white/90 py-2 px-4 text-xs text-center tracking-wide">
      <span class="inline-flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-aurora-crimsonLight"></span>
        <span>Worldwide DHL Express Courier from Tunisia — <strong class="text-white font-semibold">Complimentary delivery</strong> on orders over {{ currencyService.currentCurrency() === 'EUR' ? '€200' : '$200' }}</span>
        <span class="hidden md:inline text-white/65">| Authenticity Certificate Included</span>
      </span>
    </div>

    <!-- Main Navigation Bar (Clear Porcelain White) -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-aurora-border shadow-sm shadow-slate-900/[0.03] transition-all">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">

          <!-- Mobile Menu Trigger -->
          <div class="flex items-center lg:hidden">
            <button (click)="mobileMenuOpen = !mobileMenuOpen" class="text-aurora-navy p-2 hover:text-aurora-crimson transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path *ngIf="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
                <path *ngIf="mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Brand Logo (Natively harmonized on crisp white) -->
          <div class="flex-shrink-0 flex items-center gap-3">
            <a routerLink="/" class="group flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl bg-white border border-aurora-border flex items-center justify-center p-1 shadow-sm group-hover:border-aurora-navy/40 group-hover:scale-105 transition-all duration-300">
                <img src="assets/logo-mark.png?v=20261129" alt="Aurora Atelier Artisanal" class="w-full h-full object-contain" />
              </div>
              <div class="flex flex-col">
                <span class="font-serif text-2xl font-bold tracking-[0.25em] text-aurora-navy group-hover:text-aurora-crimson transition-colors">AURORA</span>
                <span class="text-[9px] uppercase tracking-[0.3em] text-aurora-crimson -mt-1 font-sans font-semibold">ATELIER ARTISANAL</span>
              </div>
            </a>
          </div>

          <!-- Desktop Navigation Links -->
          <nav class="hidden lg:flex items-center space-x-8 font-sans text-sm font-medium tracking-wide">
            <a routerLink="/" routerLinkActive="text-aurora-crimson font-semibold" [routerLinkActiveOptions]="{exact: true}" class="text-aurora-sand hover:text-aurora-navy transition-colors py-1">Atelier</a>
            <a routerLink="/catalog" routerLinkActive="text-aurora-crimson font-semibold" [routerLinkActiveOptions]="{exact: true}" class="text-aurora-sand hover:text-aurora-navy transition-colors py-1">All Masks</a>
            <a routerLink="/catalog" [queryParams]="{category: 'abstract'}" class="text-aurora-sand hover:text-aurora-navy transition-colors py-1">Abstract</a>
            <a routerLink="/catalog" [queryParams]="{category: 'animals'}" class="text-aurora-sand hover:text-aurora-navy transition-colors py-1">Animals</a>
            <a routerLink="/catalog" [queryParams]="{category: 'people'}" class="text-aurora-sand hover:text-aurora-navy transition-colors py-1">People</a>
            <a *ngIf="authService.currentUser()?.role === 'ROLE_ADMIN'" routerLink="/admin/analytics" class="px-3.5 py-1.5 rounded-full bg-aurora-darker border border-aurora-navy/20 text-xs font-semibold text-aurora-navy hover:bg-aurora-navy hover:text-white transition-all flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-aurora-crimson"></span>
              <span>Director Portal</span>
            </a>
          </nav>

          <!-- Right Action Controls -->
          <div class="flex items-center space-x-3 sm:space-x-4">

            <!-- Currency Selector (EUR / USD) -->
            <button 
              (click)="currencyService.toggleCurrency()"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-aurora-border bg-aurora-dark hover:border-aurora-navy/40 text-xs font-semibold text-aurora-navy transition-colors"
              title="Toggle Currency (EUR/USD)">
              <span class="text-aurora-muted font-normal">Currency:</span>
              <span class="font-bold underline decoration-aurora-crimson/60">{{ currencyService.currentCurrency() }}</span>
            </button>

            <!-- User Auth Profile / Login Button -->
            <div class="relative">
              <ng-container *ngIf="authService.currentUser() as user; else loginButton">
                <div class="flex items-center gap-2">
                  <button 
                    (click)="userMenuOpen = !userMenuOpen"
                    class="flex items-center gap-2 p-1 rounded-full hover:bg-aurora-darker transition-colors">
                    <img 
                      *ngIf="user.avatarUrl" 
                      [src]="user.avatarUrl" 
                      [alt]="user.fullName" 
                      class="w-8 h-8 rounded-full border border-aurora-border object-cover" />
                    <div *ngIf="!user.avatarUrl" class="w-8 h-8 rounded-full bg-aurora-navy text-white flex items-center justify-center text-xs font-bold">
                      {{ user.firstName ? user.firstName.charAt(0) : 'U' }}
                    </div>
                  </button>

                  <!-- User Dropdown Menu -->
                  <div *ngIf="userMenuOpen" class="absolute right-0 top-full mt-2 w-56 bg-white border border-aurora-border rounded-xl shadow-xl shadow-slate-900/10 py-2 z-50">
                    <div class="px-4 py-2 border-b border-aurora-border">
                      <p class="text-[11px] text-aurora-muted">Signed in as</p>
                      <p class="text-sm font-semibold text-aurora-navy truncate">{{ user.email }}</p>
                    </div>
                    <a *ngIf="user.role === 'ROLE_ADMIN'" routerLink="/admin/analytics" (click)="userMenuOpen = false" class="block px-4 py-2 text-sm text-aurora-navy font-semibold hover:bg-aurora-cardHover">Atelier Director Portal</a>
                    <a routerLink="/my-orders" (click)="userMenuOpen = false" class="block px-4 py-2 text-sm text-aurora-sand hover:text-aurora-navy hover:bg-aurora-cardHover flex items-center justify-between">
                      <span>My Orders &amp; Tracking</span>
                      <span class="text-[10px] text-aurora-crimson font-mono font-semibold">DHL</span>
                    </a>
                    <button (click)="authService.logout(); userMenuOpen = false" class="w-full text-left px-4 py-2 text-sm text-aurora-crimson hover:bg-rose-50 border-t border-aurora-border mt-1 pt-2">
                      Sign Out
                    </button>
                  </div>
                </div>
              </ng-container>

              <ng-template #loginButton>
                <a routerLink="/auth" class="flex items-center gap-1.5 text-xs uppercase tracking-wider text-aurora-navy hover:text-aurora-crimson font-semibold py-1.5 px-3 rounded-lg border border-transparent hover:border-aurora-border hover:bg-aurora-dark transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span class="hidden sm:inline">Sign In</span>
                </a>
              </ng-template>
            </div>

            <!-- Cart Drawer Button (Hidden for Admins) -->
            <button 
              *ngIf="authService.currentUser()?.role !== 'ROLE_ADMIN'"
              (click)="cartService.toggleDrawer()"
              class="relative p-2.5 rounded-full bg-aurora-dark border border-aurora-border hover:border-aurora-navy/40 text-aurora-navy hover:bg-aurora-darker transition-all duration-200">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span *ngIf="cartService.itemCount() > 0" class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-aurora-crimson text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {{ cartService.itemCount() }}
              </span>
            </button>

          </div>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div *ngIf="mobileMenuOpen" class="lg:hidden border-t border-aurora-border bg-white px-4 pt-3 pb-6 space-y-2.5 shadow-lg">
        <a routerLink="/" (click)="mobileMenuOpen = false" class="block py-2 text-base font-medium text-aurora-navy hover:text-aurora-crimson">Atelier Home</a>
        <a routerLink="/catalog" (click)="mobileMenuOpen = false" class="block py-2 text-base font-medium text-aurora-navy hover:text-aurora-crimson">All Masks Catalog</a>
        <a routerLink="/catalog" [queryParams]="{category: 'abstract'}" (click)="mobileMenuOpen = false" class="block py-1.5 text-sm text-aurora-sand pl-3 border-l-2 border-aurora-border hover:border-aurora-crimson">Abstract Masks</a>
        <a routerLink="/catalog" [queryParams]="{category: 'animals'}" (click)="mobileMenuOpen = false" class="block py-1.5 text-sm text-aurora-sand pl-3 border-l-2 border-aurora-border hover:border-aurora-crimson">Animal Spirit Masks</a>
        <a routerLink="/catalog" [queryParams]="{category: 'people'}" (click)="mobileMenuOpen = false" class="block py-1.5 text-sm text-aurora-sand pl-3 border-l-2 border-aurora-border hover:border-aurora-crimson">People &amp; Ancestral Masks</a>
        <a routerLink="/my-orders" (click)="mobileMenuOpen = false" class="block py-2 text-base font-medium text-aurora-crimson hover:text-aurora-navy">My Orders &amp; DHL Tracking</a>
        <a *ngIf="authService.currentUser()?.role === 'ROLE_ADMIN'" routerLink="/admin/analytics" (click)="mobileMenuOpen = false" class="block py-2 text-sm text-aurora-navy font-semibold">Atelier Director Portal</a>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly authService = inject(AuthService);
  readonly cartService = inject(CartService);
  readonly currencyService = inject(CurrencyService);

  mobileMenuOpen = false;
  userMenuOpen = false;
}
