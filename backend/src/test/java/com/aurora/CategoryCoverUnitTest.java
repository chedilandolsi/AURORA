package com.aurora;

import com.aurora.dto.admin.CreateProductRequest;
import com.aurora.dto.admin.UpdateProductRequest;
import com.aurora.dto.catalog.CategoryDTO;
import com.aurora.dto.catalog.ProductDetailDTO;
import com.aurora.model.entity.Category;
import com.aurora.model.entity.Product;
import com.aurora.model.entity.ProductImage;
import com.aurora.repository.CategoryRepository;
import com.aurora.repository.ProductRepository;
import com.aurora.service.AdminProductService;
import com.aurora.service.CategoryService;
import com.aurora.service.FileStorageService;
import com.aurora.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryCoverUnitTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private FileStorageService fileStorageService;

    private ProductService productService;
    private AdminProductService adminProductService;
    private CategoryService categoryService;

    @BeforeEach
    void setUp() {
        productService = new ProductService(productRepository);
        adminProductService = new AdminProductService(productRepository, categoryRepository, productService, fileStorageService);
        categoryService = new CategoryService(categoryRepository, productRepository);
    }

    @Test
    void createProductWithCategoryCoverUnsetsPreviousCoversInSameCategory() {
        Category abstractCat = Category.builder().id(1L).name("Abstract").slug("abstract").build();
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(abstractCat));
        when(productRepository.findBySlugAndIsActiveTrue(any())).thenReturn(Optional.empty());
        when(productRepository.save(any(Product.class))).thenAnswer(inv -> {
            Product p = inv.getArgument(0);
            p.setId(UUID.randomUUID());
            return p;
        });

        CreateProductRequest req = CreateProductRequest.builder()
                .categoryId(1L)
                .name("Carthage Eclipse")
                .detailedDescription("Hand-carved olive wood abstract mask")
                .woodType("Olive Wood")
                .dimensions("45x22x10cm")
                .priceEur(BigDecimal.valueOf(350))
                .priceUsd(BigDecimal.valueOf(380))
                .stockQuantity(3)
                .isCategoryCover(true)
                .imageUrls(List.of("https://example.com/eclipse.jpg"))
                .build();

        ProductDetailDTO created = adminProductService.createProduct(req);

        verify(productRepository).clearCategoryCoverByCategoryId(1L);
        assertTrue(Boolean.TRUE.equals(created.getIsCategoryCover()));
    }

    @Test
    void updateProductWithCategoryCoverUnsetsOtherCoversExcludingSelf() {
        UUID productId = UUID.randomUUID();
        Category animalsCat = Category.builder().id(2L).name("Animals").slug("animals").build();
        Product existing = Product.builder()
                .id(productId)
                .category(animalsCat)
                .name("Atlas Lion")
                .slug("atlas-lion")
                .detailedDescription("Carved lion mask")
                .woodType("Olive Wood")
                .dimensions("40x20x10cm")
                .priceEur(BigDecimal.valueOf(400))
                .priceUsd(BigDecimal.valueOf(430))
                .stockQuantity(2)
                .isCategoryCover(false)
                .isActive(true)
                .build();

        when(productRepository.findById(productId)).thenReturn(Optional.of(existing));
        when(productRepository.save(any(Product.class))).thenAnswer(inv -> inv.getArgument(0));

        UpdateProductRequest req = UpdateProductRequest.builder()
                .isCategoryCover(true)
                .build();

        ProductDetailDTO updated = adminProductService.updateProduct(productId, req);

        verify(productRepository).clearCategoryCoverByCategoryIdExcluding(2L, productId);
        assertTrue(Boolean.TRUE.equals(updated.getIsCategoryCover()));
    }

    @Test
    void categoryServicePrefersDesignatedCoverAndFallsBackToFirstProductImage() {
        Category catWithCover = Category.builder()
                .id(1L).name("Abstract").slug("abstract").imageUrl("https://fallback.com/abstract.jpg").displayOrder(1).build();
        Category catWithoutCover = Category.builder()
                .id(2L).name("Animals").slug("animals").imageUrl("https://fallback.com/animals.jpg").displayOrder(2).build();

        Product designatedCover = Product.builder()
                .id(UUID.randomUUID()).name("Cover Mask").category(catWithCover).isCategoryCover(true).isActive(true)
                .images(List.of(ProductImage.builder().imageUrl("https://cdn.example.com/cover.jpg").isPrimary(true).displayOrder(1).build()))
                .build();

        Product firstProduct = Product.builder()
                .id(UUID.randomUUID()).name("First Animal Mask").category(catWithoutCover).isCategoryCover(false).isActive(true)
                .images(List.of(ProductImage.builder().imageUrl("https://cdn.example.com/first-animal.jpg").isPrimary(true).displayOrder(1).build()))
                .build();

        when(categoryRepository.findAllByOrderByDisplayOrderAsc()).thenReturn(List.of(catWithCover, catWithoutCover));
        when(productRepository.findFirstByCategoryIdAndIsCategoryCoverTrueAndIsActiveTrue(1L)).thenReturn(Optional.of(designatedCover));
        when(productRepository.findFirstByCategoryIdAndIsCategoryCoverTrueAndIsActiveTrue(2L)).thenReturn(Optional.empty());
        when(productRepository.findFirstByCategoryIdAndIsActiveTrueOrderByCreatedAtAsc(2L)).thenReturn(Optional.of(firstProduct));

        List<CategoryDTO> result = categoryService.getAllCategories();

        assertEquals(2, result.size());
        assertEquals("https://cdn.example.com/cover.jpg", result.get(0).getImageUrl());
        assertEquals(designatedCover.getId(), result.get(0).getCoverProductId());
        assertEquals("https://cdn.example.com/first-animal.jpg", result.get(1).getImageUrl());
        assertEquals(firstProduct.getId(), result.get(1).getCoverProductId());
    }
}
