import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { Category, ProductSummary } from '../../core/models/product.models';
import { ImageUrlPipe } from '../../core/pipes/image-url.pipe';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, ImageUrlPipe],
  template: `
    <!-- Calm Seasonal Promotion Strip -->
    <div class="bg-[#eef1f7] border-b border-[#dce2ee] text-aurora-navy py-2.5 px-4 text-center text-xs tracking-wide">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5">
        <span class="bg-aurora-crimsonSoft text-aurora-crimson border border-aurora-crimson/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest">Seasonal Privilege</span>
        <span class="text-aurora-sand">Enjoy <strong class="text-aurora-navy font-semibold">up to 30% off</strong> curated artisanal masks for international collectors. Direct DHL Express to USA &amp; Europe.</span>
      </div>
    </div>

    <!-- TOP-OF-FOLD: Calm Highlighted "Newest Additions" Showcase with Moving Silk Waves -->
    <section
      *ngIf="newestLoading || newestProducts.length > 0"
      class="newest-ambient-surface py-8 sm:py-10">

      <!-- Calm Layered Moving Waves Background -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <!-- Back Wave (Slowest, Whisper Navy Tint) -->
        <div class="newest-wave-track newest-wave-reverse bottom-0 h-40 sm:h-48 opacity-75">
          <svg class="w-full h-full" viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path fill="rgba(18, 25, 67, 0.055)" d="M0,96 C180,150 360,40 540,96 C720,150 900,40 1080,96 C1260,150 1350,70 1440,96 L1440,200 L0,200 Z"/>
          </svg>
        </div>
        <!-- Mid Wave (Gentle Muted Crimson-Mist Ribbon) -->
        <div class="newest-wave-track newest-wave-slow bottom-0 h-32 sm:h-40 opacity-85">
          <svg class="w-full h-full" viewBox="0 0 1440 180" preserveAspectRatio="none">
            <path fill="rgba(166, 43, 62, 0.045)" d="M0,110 C240,55 480,155 720,105 C960,55 1200,155 1440,110 L1440,180 L0,180 Z"/>
          </svg>
        </div>
        <!-- Top Subtle Horizon Wave -->
        <div class="newest-wave-track newest-wave-slow top-0 h-24 opacity-60">
          <svg class="w-full h-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path fill="rgba(18, 25, 67, 0.035)" d="M0,0 L1440,0 L1440,48 C1200,90 960,15 720,52 C480,88 240,18 0,48 Z"/>
          </svg>
        </div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Compact Calm Header Row -->
        <div class="flex items-end justify-between gap-4 mb-5">
          <div class="min-w-0">
            <div class="inline-flex items-center gap-2 mb-1">
              <span class="w-4 h-px bg-aurora-crimson/70"></span>
              <span class="text-[10px] uppercase tracking-[0.24em] text-aurora-crimson font-semibold">Just Unveiled • Latest Sculptures</span>
            </div>
            <h1 class="font-serif text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-aurora-navy tracking-tight leading-tight">
              Newest Additions
            </h1>
          </div>

          <a
            routerLink="/catalog"
            [queryParams]="{sortBy: 'createdAt', sortDirection: 'desc'}"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/85 hover:bg-aurora-navy border border-aurora-border hover:border-aurora-navy text-[11px] font-semibold text-aurora-navy hover:text-white uppercase tracking-wider shadow-sm transition-colors shrink-0">
            <span>View All</span>
            <span>→</span>
          </a>
        </div>

        <!-- Compact Uniform Skeleton Grid -->
        <div *ngIf="newestLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            *ngFor="let i of [1, 2, 3, 4]"
            class="rounded-xl bg-white border border-aurora-border overflow-hidden shadow-sm">
            <div class="aspect-square w-full bg-aurora-darker animate-pulse"></div>
            <div class="p-3.5 space-y-2">
              <div class="h-2.5 w-20 rounded bg-aurora-darker animate-pulse"></div>
              <div class="h-4 w-4/5 rounded bg-aurora-darker animate-pulse"></div>
              <div class="pt-2.5 flex items-center justify-between border-t border-aurora-border/60">
                <div class="h-4 w-14 rounded bg-aurora-darker animate-pulse"></div>
                <div class="h-6 w-20 rounded-md bg-aurora-darker animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Static Balanced 4-Column Gallery Grid with Refined Card Hover Animations -->
        <div
          *ngIf="!newestLoading && newestProducts.length > 0"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <article
            *ngFor="let product of newestProducts.slice(0, 4); let idx = index"
            class="group rounded-xl overflow-hidden bg-white border border-aurora-border hover:border-aurora-navy/40 shadow-sm hover:shadow-xl hover:shadow-aurora-navy/10 transition-all duration-300 ease-out hover:-translate-y-1.5 flex flex-col">

            <!-- Fixed 1:1 Image Frame with Smooth Contained Hover Zoom -->
            <div
              [routerLink]="['/product', product.slug]"
              class="relative aspect-square w-full overflow-hidden bg-aurora-darker cursor-pointer flex-shrink-0">
              <img
                [src]="product.primaryImageUrl | imageUrl"
                [alt]="product.name"
                (error)="$any($event.target).src = 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'"
                class="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105" />

              <!-- Crisp Minimal Badges -->
              <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.14em] bg-white/95 text-aurora-crimson border border-aurora-crimson/20 shadow-sm">
                {{ idx === 0 ? 'Just Unveiled' : 'New' }}
              </span>

              <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-white/95 border border-aurora-border text-aurora-navy shadow-sm">
                {{ product.categoryName }}
              </span>

              <span *ngIf="product.discountPercentage > 0" class="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-aurora-crimson text-white shadow-sm">
                -{{ product.discountPercentage }}%
              </span>
            </div>

            <!-- Strictly Uniform Fixed-Baseline Card Body -->
            <div class="p-3.5 flex-1 flex flex-col bg-white">
              <p class="text-[10px] font-semibold uppercase tracking-wider text-aurora-crimson truncate h-4 leading-4">
                {{ product.woodType }}
              </p>

              <h3
                [routerLink]="['/product', product.slug]"
                class="font-serif text-sm sm:text-[15px] font-bold text-aurora-navy group-hover:text-aurora-crimson transition-colors cursor-pointer truncate h-5 leading-5 mt-1">
                {{ product.name }}
              </h3>

              <!-- Baseline-Aligned Price & CTA Footer -->
              <div class="mt-auto pt-2.5 border-t border-aurora-border/70 flex items-center justify-between gap-2">
                <div class="flex items-baseline gap-1.5 min-w-0">
                  <span class="font-serif text-sm sm:text-base font-bold text-aurora-navy whitespace-nowrap">
                    {{ currencyService.formatPrice(product.discountedPriceEur, product.discountedPriceUsd) }}
                  </span>
                  <span *ngIf="product.discountPercentage > 0" class="text-[10px] text-aurora-muted line-through whitespace-nowrap">
                    {{ currencyService.formatPrice(product.priceEur, product.priceUsd) }}
                  </span>
                </div>

                <a
                  [routerLink]="['/product', product.slug]"
                  class="px-2.5 py-1 rounded-lg bg-aurora-dark group-hover:bg-aurora-navy text-aurora-navy group-hover:text-white border border-aurora-border group-hover:border-aurora-navy text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1 transition-all duration-300 shrink-0">
                  <span>Inspect</span>
                  <span class="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                </a>
              </div>
            </div>
          </article>

        </div>

      </div>
    </section>

    <!-- Calm Clear-Gallery Hero Section -->
    <section class="relative min-h-[68vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#f1f4fa] via-[#f8f9fc] to-[#ffffff] border-b border-aurora-border">
      <!-- Whisper-Soft Artisanal Watermark Texture -->
      <div class="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=2000&q=85" 
          alt="Artisanal Tunisian olive wood mask carving" 
          class="w-full h-full object-cover object-center opacity-[0.07] grayscale" />
        <div class="absolute inset-0 bg-gradient-to-b from-[#f1f4fa]/75 via-[#f8f9fc]/65 to-[#ffffff]"></div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        
        <!-- Atelier Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-aurora-border bg-white shadow-sm mb-8">
          <span class="w-2 h-2 rounded-full bg-aurora-crimson"></span>
          <span class="text-xs uppercase tracking-[0.25em] text-aurora-navy font-semibold">Tunisian Artisanal Heritage</span>
        </div>

        <!-- Grand Title -->
        <h2 class="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-aurora-navy tracking-tight leading-[1.12] mb-6">
          Sculpted by Centuries.<br />
          <span class="text-aurora-crimson">
            Carved with Soul.
          </span>
        </h2>

        <!-- Subtitle -->
        <p class="max-w-2xl mx-auto text-base sm:text-lg text-aurora-sand font-sans font-normal leading-relaxed mb-10">
          Rare handcrafted wooden masks chiseled from 300-year-old salvaged Mediterranean olive roots. Delivered directly from the historic workshops of Kairouan and Sfax to collectors across the USA and Europe.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            routerLink="/catalog" 
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-aurora-navy hover:bg-aurora-navyHover text-white font-semibold text-xs uppercase tracking-[0.2em] shadow-md shadow-aurora-navy/15 transition-all transform hover:-translate-y-0.5">
            Explore Masterpieces
          </a>
          <a 
            routerLink="/catalog" 
            [queryParams]="{category: 'people'}"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-aurora-cardHover border border-aurora-border hover:border-aurora-navy/40 text-aurora-navy font-semibold text-xs uppercase tracking-[0.2em] shadow-sm transition-all">
            People &amp; Ancestral Masks
          </a>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-16 pt-10 border-t border-aurora-border text-center">
          <div>
            <div class="font-serif text-2xl font-bold text-aurora-navy">300+ yrs</div>
            <div class="text-[11px] text-aurora-muted uppercase tracking-wider mt-1">Aged Olive Wood</div>
          </div>
          <div>
            <div class="font-serif text-2xl font-bold text-aurora-navy">100%</div>
            <div class="text-[11px] text-aurora-muted uppercase tracking-wider mt-1">Hand-Chiseled</div>
          </div>
          <div>
            <div class="font-serif text-2xl font-bold text-aurora-navy">DHL 3-5d</div>
            <div class="text-[11px] text-aurora-muted uppercase tracking-wider mt-1">US &amp; EU Express</div>
          </div>
        </div>

      </div>
    </section>

    <!-- Category Shortcuts Gallery (3 Mask Lineages) -->
    <section class="py-20 bg-white border-b border-aurora-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span class="text-xs uppercase tracking-[0.25em] text-aurora-crimson font-semibold">Curation</span>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-aurora-navy mt-1">3 Mask Lineages</h2>
            <p class="text-xs text-aurora-muted mt-1">Exclusively specialized in handcrafted decorative wooden masks</p>
          </div>
          <a routerLink="/catalog" class="mt-4 md:mt-0 text-xs font-semibold text-aurora-navy hover:text-aurora-crimson flex items-center gap-1.5 transition-colors uppercase tracking-wider">
            <span>View Complete Collection</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            *ngFor="let cat of categories" 
            [routerLink]="['/catalog']" 
            [queryParams]="{category: cat.slug}"
            class="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-aurora-border hover:border-aurora-navy/35 shadow-sm hover:shadow-xl hover:shadow-slate-900/[0.06] transition-all duration-300 transform hover:-translate-y-1 flex flex-col">
            
            <div class="h-64 relative overflow-hidden bg-aurora-darker">
              <img 
                [src]="cat.imageUrl | imageUrl" 
                [alt]="cat.name" 
                (error)="$any($event.target).src = 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>

            <div class="p-6 flex-1 flex flex-col justify-between bg-white">
              <div>
                <h3 class="font-serif text-xl font-bold text-aurora-navy group-hover:text-aurora-crimson transition-colors">{{ cat.name }}</h3>
                <p class="text-xs text-aurora-sand/85 line-clamp-2 mt-1.5 leading-relaxed">{{ cat.description }}</p>
              </div>
              <div class="mt-4 pt-3 border-t border-aurora-border/70 flex items-center justify-between text-[11px] font-semibold text-aurora-crimson uppercase tracking-wider">
                <span>Explore Series</span>
                <span class="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- Discounts & Special Offers Section -->
    <section *ngIf="onSaleProducts.length > 0" class="py-24 bg-aurora-darker border-b border-aurora-border relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-aurora-crimson/20 bg-aurora-crimsonSoft text-[11px] font-bold uppercase tracking-[0.2em] text-aurora-crimson mb-3">
              <span class="w-1.5 h-1.5 rounded-full bg-aurora-crimson"></span>
              Curated Atelier Privilege
            </div>
            <h2 class="font-serif text-3xl sm:text-5xl font-bold text-aurora-navy tracking-tight">
              Discounts &amp; Special Offers
            </h2>
            <p class="text-sm text-aurora-sand mt-3 max-w-2xl leading-relaxed">
              Acquire certified museum-grade Tunisian wooden masks at seasonal atelier privilege pricing. Each piece is unique, hand-chiseled from heritage olive and cedar timbers.
            </p>
          </div>

          <!-- Controls: Category Filter & Carousel Nav -->
          <div class="flex items-center gap-3 flex-wrap">
            <!-- Filter Pills -->
            <div class="inline-flex items-center bg-white border border-aurora-border rounded-xl p-1 text-xs shadow-sm">
              <button 
                (click)="activeSaleCategory = 'all'"
                class="px-3 py-1.5 rounded-lg font-medium transition-all"
                [class.bg-aurora-navy]="activeSaleCategory === 'all'"
                [class.text-white]="activeSaleCategory === 'all'"
                [class.text-aurora-sand]="activeSaleCategory !== 'all'">
                All Offers ({{ onSaleProducts.length }})
              </button>
              <button 
                *ngFor="let cat of categories"
                (click)="activeSaleCategory = cat.slug"
                class="px-3 py-1.5 rounded-lg font-medium transition-all"
                [class.bg-aurora-navy]="activeSaleCategory === cat.slug"
                [class.text-white]="activeSaleCategory === cat.slug"
                [class.text-aurora-sand]="activeSaleCategory !== cat.slug">
                {{ cat.name }}
              </button>
            </div>

            <!-- Carousel Arrow Buttons -->
            <div class="hidden sm:flex items-center gap-2">
              <button 
                (click)="scrollCarousel('left', carouselRef)"
                class="w-10 h-10 rounded-xl bg-white border border-aurora-border hover:border-aurora-navy/40 text-aurora-navy flex items-center justify-center transition-all hover:bg-aurora-cardHover shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button 
                (click)="scrollCarousel('right', carouselRef)"
                class="w-10 h-10 rounded-xl bg-white border border-aurora-border hover:border-aurora-navy/40 text-aurora-navy flex items-center justify-center transition-all hover:bg-aurora-cardHover shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Horizontal Carousel / Fluid Grid Container -->
        <div 
          #carouselRef
          class="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth scrollbar-none"
          style="scrollbar-width: none; -ms-overflow-style: none;">
          
          <div 
            *ngFor="let product of filteredSaleProducts()" 
            class="snap-start flex-shrink-0 w-[290px] sm:w-[320px] md:w-[340px] rounded-2xl overflow-hidden bg-white border border-aurora-border hover:border-aurora-navy/35 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-slate-900/[0.06] hover:-translate-y-1 flex flex-col justify-between group">
            
            <div>
              <!-- Image Viewport with Hover Zoom & Quick View Trigger -->
              <div class="relative h-72 sm:h-80 overflow-hidden bg-aurora-darker cursor-pointer" [routerLink]="['/product', product.slug]">
                <img 
                  [src]="product.primaryImageUrl | imageUrl" 
                  [alt]="product.name" 
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                
                <!-- Calm Sale Badge -->
                <div class="absolute top-3 left-3 z-10">
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-aurora-crimson text-white shadow-sm">
                    -{{ product.discountPercentage }}% OFF
                  </span>
                </div>

                <!-- Category Pill -->
                <span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-md border border-aurora-border text-aurora-navy shadow-sm">
                  {{ product.categoryName }}
                </span>

                <!-- Quick View Overlay on Hover -->
                <div 
                  (click)="$event.stopPropagation(); openQuickView(product)"
                  class="absolute inset-0 bg-aurora-navy/35 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <button 
                    type="button"
                    class="px-5 py-2.5 rounded-xl bg-white hover:bg-aurora-dark text-aurora-navy font-semibold text-xs tracking-wider uppercase shadow-lg transition-all transform hover:scale-105 flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    Quick View
                  </button>
                </div>
              </div>

              <!-- Product Info -->
              <div class="p-5">
                <div class="flex items-center justify-between text-xs mb-1.5">
                  <span class="text-aurora-crimson font-medium truncate">{{ product.woodType }}</span>
                  <span class="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">In Atelier Stock</span>
                </div>

                <h3 
                  [routerLink]="['/product', product.slug]" 
                  class="font-serif text-lg font-bold text-aurora-navy group-hover:text-aurora-crimson transition-colors cursor-pointer line-clamp-1">
                  {{ product.name }}
                </h3>

                <p class="text-xs text-aurora-sand/85 line-clamp-2 mt-1.5 leading-relaxed">
                  {{ product.shortDescription }}
                </p>

                <div class="text-[11px] text-aurora-muted font-mono mt-3 pb-3 border-b border-aurora-border">
                  Dimensions: {{ product.dimensions }}
                </div>
              </div>
            </div>

            <!-- Price & Actions Footer -->
            <div class="p-5 pt-0">
              <div class="flex items-end justify-between mb-4">
                <div>
                  <div class="text-[10px] uppercase tracking-wider text-aurora-crimson font-semibold">Special Offer</div>
                  <div class="flex items-baseline gap-2 mt-0.5">
                    <span class="text-xl sm:text-2xl font-serif font-bold text-aurora-navy">
                      {{ currencyService.formatPrice(product.discountedPriceEur, product.discountedPriceUsd) }}
                    </span>
                    <span class="text-xs text-aurora-muted line-through">
                      {{ currencyService.formatPrice(product.priceEur, product.priceUsd) }}
                    </span>
                  </div>
                </div>
                <div class="text-[11px] font-mono text-emerald-700 font-semibold">
                  Save {{ getSavings(product) }}
                </div>
              </div>

              <!-- Dual Action: Quick View + Direct Add to Cart -->
              <div class="grid grid-cols-2 gap-2">
                <button 
                  type="button"
                  (click)="openQuickView(product)"
                  class="px-3 py-2.5 rounded-xl bg-aurora-dark hover:bg-aurora-darker text-aurora-navy border border-aurora-border text-[11px] font-semibold uppercase tracking-wider transition-all">
                  Quick View
                </button>
                <button 
                  type="button"
                  (click)="addToCartWithFeedback(product)"
                  [class.bg-emerald-700]="addedProductId === product.id"
                  [class.bg-aurora-navy]="addedProductId !== product.id"
                  [class.hover:bg-aurora-navyHover]="addedProductId !== product.id"
                  class="px-3 py-2.5 rounded-xl text-white font-semibold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm">
                  <ng-container *ngIf="addedProductId !== product.id">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                    <span>Add to Bag</span>
                  </ng-container>
                  <ng-container *ngIf="addedProductId === product.id">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    <span>Added!</span>
                  </ng-container>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>

    <!-- Featured Masterpieces Section -->
    <section class="py-24 bg-aurora-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-2xl mx-auto mb-16">
          <span class="text-xs uppercase tracking-[0.25em] text-aurora-crimson font-semibold">Atelier Spotlight</span>
          <h2 class="font-serif text-3xl sm:text-5xl font-bold text-aurora-navy mt-2">Highlighted Masterworks</h2>
          <p class="text-sm text-aurora-sand mt-4">
            Individual, one-of-one wooden masks carved from individual tree formations. Once sold, no identical piece can ever be replicated.
          </p>
        </div>

        <!-- Featured Products Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            *ngFor="let product of featuredProducts" 
            class="group rounded-2xl overflow-hidden bg-white border border-aurora-border hover:border-aurora-navy/35 shadow-sm hover:shadow-xl hover:shadow-slate-900/[0.06] transition-all duration-300 flex flex-col justify-between">
            
            <div>
              <!-- Image Container -->
              <div class="relative h-80 overflow-hidden bg-aurora-darker cursor-pointer" [routerLink]="['/product', product.slug]">
                <img 
                  [src]="product.primaryImageUrl | imageUrl" 
                  [alt]="product.name" 
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                <!-- Category Badge -->
                <span class="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/95 text-aurora-navy border border-aurora-border backdrop-blur-md shadow-sm">
                  {{ product.categoryName }}
                </span>

                <!-- Discount Tag if applicable -->
                <span *ngIf="product.discountPercentage > 0" class="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold bg-aurora-crimson text-white shadow-sm">
                  -{{ product.discountPercentage }}%
                </span>
              </div>

              <!-- Product Info -->
              <div class="p-6">
                <div class="text-xs text-aurora-crimson font-medium mb-1">{{ product.woodType }}</div>
                <h3 
                  [routerLink]="['/product', product.slug]" 
                  class="font-serif text-xl font-bold text-aurora-navy group-hover:text-aurora-crimson transition-colors cursor-pointer mb-2">
                  {{ product.name }}
                </h3>
                <p class="text-xs text-aurora-sand/85 line-clamp-2 leading-relaxed mb-4">
                  {{ product.shortDescription }}
                </p>
                
                <!-- Dimensions -->
                <div class="flex items-center gap-2 text-[11px] text-aurora-muted pb-4 border-b border-aurora-border">
                  <span>Dimensions:</span>
                  <span class="text-aurora-navy font-mono">{{ product.dimensions }}</span>
                </div>
              </div>
            </div>

            <!-- Footer: Price & Add to Cart -->
            <div class="px-6 pb-6 pt-2 flex items-center justify-between">
              <div>
                <div class="text-xs text-aurora-muted">Price</div>
                <div class="flex items-baseline gap-2">
                  <span class="text-xl font-serif font-bold text-aurora-navy">
                    {{ currencyService.formatPrice(product.discountedPriceEur, product.discountedPriceUsd) }}
                  </span>
                  <span *ngIf="product.discountPercentage > 0" class="text-xs text-aurora-muted line-through">
                    {{ currencyService.formatPrice(product.priceEur, product.priceUsd) }}
                  </span>
                </div>
              </div>

              <button 
                (click)="cartService.addToCart(product)"
                class="px-4 py-2.5 rounded-xl bg-aurora-navy hover:bg-aurora-navyHover text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <span>Add to Cart</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- Quick View Modal -->
    <div 
      *ngIf="quickViewProduct" 
      (click)="closeQuickView()"
      class="fixed inset-0 bg-aurora-navy/45 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      
      <div 
        (click)="$event.stopPropagation()"
        class="bg-white border border-aurora-border rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        <!-- Close Button -->
        <button 
          (click)="closeQuickView()" 
          class="absolute top-5 right-5 w-9 h-9 rounded-full bg-aurora-dark hover:bg-aurora-darker text-aurora-muted hover:text-aurora-navy flex items-center justify-center border border-aurora-border transition-colors z-20">
          ✕
        </button>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          
          <!-- Image -->
          <div class="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-aurora-darker border border-aurora-border">
            <img 
              [src]="quickViewProduct.primaryImageUrl | imageUrl" 
              [alt]="quickViewProduct.name" 
              class="w-full h-full object-cover" />
            
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-aurora-crimson text-white shadow-sm">
              -{{ quickViewProduct.discountPercentage }}% Off
            </span>
          </div>

          <!-- Specs & Action -->
          <div class="space-y-4">
            <div>
              <span class="text-[10px] font-mono uppercase tracking-widest text-aurora-crimson font-bold">
                {{ quickViewProduct.categoryName }} Lineage
              </span>
              <h3 class="font-serif text-2xl font-bold text-aurora-navy mt-1">
                {{ quickViewProduct.name }}
              </h3>
              <p class="text-xs text-aurora-muted mt-0.5">{{ quickViewProduct.woodType }}</p>
            </div>

            <p class="text-xs text-aurora-sand leading-relaxed">
              {{ quickViewProduct.shortDescription }}
            </p>

            <div class="grid grid-cols-2 gap-3 p-3 rounded-xl bg-aurora-dark border border-aurora-border text-xs">
              <div>
                <span class="text-aurora-muted block text-[10px] uppercase">Dimensions</span>
                <span class="text-aurora-navy font-mono font-medium">{{ quickViewProduct.dimensions }}</span>
              </div>
              <div>
                <span class="text-aurora-muted block text-[10px] uppercase">Availability</span>
                <span class="text-emerald-700 font-semibold">{{ quickViewProduct.stockQuantity }} pieces available</span>
              </div>
            </div>

            <!-- Price -->
            <div class="pt-2">
              <div class="text-[10px] text-aurora-muted uppercase tracking-wider">Promotional Collector Price</div>
              <div class="flex items-baseline gap-3 mt-1">
                <span class="font-serif text-3xl font-bold text-aurora-navy">
                  {{ currencyService.formatPrice(quickViewProduct.discountedPriceEur, quickViewProduct.discountedPriceUsd) }}
                </span>
                <span class="text-sm text-aurora-muted line-through">
                  {{ currencyService.formatPrice(quickViewProduct.priceEur, quickViewProduct.priceUsd) }}
                </span>
                <span class="text-xs text-aurora-crimson font-semibold">
                  Save {{ getSavings(quickViewProduct) }}
                </span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-3 pt-3">
              <button 
                type="button"
                (click)="addToCartWithFeedback(quickViewProduct); closeQuickView()"
                class="flex-1 py-3 px-4 rounded-xl bg-aurora-navy hover:bg-aurora-navyHover text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-aurora-navy/15 transition-all">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span>Add to Atelier Bag</span>
              </button>
              
              <a 
                [routerLink]="['/product', quickViewProduct.slug]"
                (click)="closeQuickView()"
                class="py-3 px-4 rounded-xl bg-aurora-dark hover:bg-aurora-darker text-aurora-navy border border-aurora-border text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center">
                Full Specs
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  `
})
export class LandingComponent implements OnInit {
  private readonly productService = inject(ProductService);
  readonly cartService = inject(CartService);
  readonly currencyService = inject(CurrencyService);

  newestProducts: ProductSummary[] = [];
  newestLoading = true;
  categories: Category[] = [];
  featuredProducts: ProductSummary[] = [];
  onSaleProducts: ProductSummary[] = [];
  activeSaleCategory: string = 'all';
  quickViewProduct: ProductSummary | null = null;
  addedProductId: string | null = null;

  ngOnInit(): void {
    this.productService.getNewestProducts(4).subscribe({
      next: (res) => {
        this.newestProducts = res.data || [];
        this.newestLoading = false;
      },
      error: () => {
        this.newestProducts = [];
        this.newestLoading = false;
      }
    });

    this.productService.getCategories().subscribe(res => {
      this.categories = res.data;
    });

    this.productService.getFeaturedProducts().subscribe(res => {
      this.featuredProducts = res.data;
    });

    this.productService.getOnSaleProducts().subscribe(res => {
      this.onSaleProducts = res.data || [];
    });
  }

  filteredSaleProducts(): ProductSummary[] {
    if (this.activeSaleCategory === 'all') {
      return this.onSaleProducts;
    }
    return this.onSaleProducts.filter(p => p.categorySlug === this.activeSaleCategory);
  }

  scrollCarousel(direction: 'left' | 'right', el: HTMLElement): void {
    const scrollAmount = direction === 'left' ? -360 : 360;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }

  openQuickView(product: ProductSummary): void {
    this.quickViewProduct = product;
  }

  closeQuickView(): void {
    this.quickViewProduct = null;
  }

  addToCartWithFeedback(product: ProductSummary): void {
    this.cartService.addToCart(product);
    this.addedProductId = product.id;
    setTimeout(() => {
      if (this.addedProductId === product.id) {
        this.addedProductId = null;
      }
    }, 1800);
  }

  getSavings(product: ProductSummary): string {
    const isUsd = this.currencyService.currentCurrency() === 'USD';
    if (isUsd) {
      const orig = product.priceUsd || 0;
      const disc = product.discountedPriceUsd || orig;
      return `$${(orig - disc).toFixed(2)}`;
    } else {
      const orig = product.priceEur || 0;
      const disc = product.discountedPriceEur || orig;
      return `€${(orig - disc).toFixed(2)}`;
    }
  }
}
