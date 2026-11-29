package com.aurora;

import com.aurora.dto.catalog.ProductSummaryDTO;
import com.aurora.model.entity.Category;
import com.aurora.model.entity.Product;
import com.aurora.model.entity.ProductImage;
import com.aurora.repository.ProductRepository;
import com.aurora.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NewestProductsUnitTest {

    @Mock
    private ProductRepository productRepository;

    private ProductService productService;

    @BeforeEach
    void setUp() {
        productService = new ProductService(productRepository);
    }

    @Test
    void getNewestProductsMapsPrimarySecondaryImagesAndMetadata() {
        Category abstractCat = Category.builder().id(1L).name("Abstract").slug("abstract").build();
        Instant createdAt = Instant.parse("2026-11-29T12:00:00Z");

        Product mask = Product.builder()
                .id(UUID.randomUUID())
                .category(abstractCat)
                .name("Picasso 1")
                .slug("picasso-1")
                .woodType("Olive Wood")
                .priceEur(BigDecimal.valueOf(390))
                .priceUsd(BigDecimal.valueOf(425))
                .stockQuantity(4)
                .isActive(true)
                .createdAt(createdAt)
                .images(List.of(
                        ProductImage.builder().imageUrl("https://cdn.aurora.test/primary.jpg").isPrimary(true).displayOrder(0).build(),
                        ProductImage.builder().imageUrl("https://cdn.aurora.test/angle2.jpg").isPrimary(false).displayOrder(1).build()
                ))
                .build();

        when(productRepository.findByIsActiveTrueAndStockQuantityGreaterThanOrderByCreatedAtDesc(eq(0), any(Pageable.class)))
                .thenReturn(List.of(mask));

        List<ProductSummaryDTO> result = productService.getNewestProducts(4);

        assertEquals(1, result.size());
        ProductSummaryDTO dto = result.get(0);
        assertEquals("Picasso 1", dto.getName());
        assertEquals("Abstract", dto.getCategoryName());
        assertEquals("Olive Wood", dto.getWoodType());
        assertEquals("https://cdn.aurora.test/primary.jpg", dto.getPrimaryImageUrl());
        assertEquals("https://cdn.aurora.test/angle2.jpg", dto.getSecondaryImageUrl());
        assertEquals(createdAt, dto.getCreatedAt());

        ArgumentCaptor<Pageable> captor = ArgumentCaptor.forClass(Pageable.class);
        verify(productRepository).findByIsActiveTrueAndStockQuantityGreaterThanOrderByCreatedAtDesc(eq(0), captor.capture());
        assertEquals(4, captor.getValue().getPageSize());
    }

    @Test
    void getNewestProductsClampsLimitBoundsSafely() {
        when(productRepository.findByIsActiveTrueAndStockQuantityGreaterThanOrderByCreatedAtDesc(eq(0), any(Pageable.class)))
                .thenReturn(List.of());

        productService.getNewestProducts(0);
        productService.getNewestProducts(99);

        ArgumentCaptor<Pageable> captor = ArgumentCaptor.forClass(Pageable.class);
        verify(productRepository, times(2))
                .findByIsActiveTrueAndStockQuantityGreaterThanOrderByCreatedAtDesc(eq(0), captor.capture());

        List<Pageable> calls = captor.getAllValues();
        assertEquals(1, calls.get(0).getPageSize());
        assertEquals(12, calls.get(1).getPageSize());
    }

    @Test
    void getSecondaryImageUrlReturnsNullWhenSingleImage() {
        Product singleImageProduct = Product.builder()
                .images(List.of(
                        ProductImage.builder().imageUrl("https://cdn.aurora.test/only.jpg").isPrimary(true).displayOrder(0).build()
                ))
                .build();

        assertEquals("https://cdn.aurora.test/only.jpg", singleImageProduct.getPrimaryImageUrl());
        assertNull(singleImageProduct.getSecondaryImageUrl());
    }
}
