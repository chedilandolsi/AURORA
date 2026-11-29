package com.aurora.service;

import com.aurora.dto.catalog.CategoryDTO;
import com.aurora.exception.ResourceNotFoundException;
import com.aurora.model.entity.Category;
import com.aurora.model.entity.Product;
import com.aurora.repository.CategoryRepository;
import com.aurora.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public CategoryDTO getCategoryBySlug(String slug) {
        Category category = categoryRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "slug", slug));
        return mapToDTO(category);
    }

    private CategoryDTO mapToDTO(Category category) {
        Product coverProduct = productRepository
                .findFirstByCategoryIdAndIsCategoryCoverTrueAndIsActiveTrue(category.getId())
                .or(() -> productRepository.findFirstByCategoryIdAndIsActiveTrueOrderByCreatedAtAsc(category.getId()))
                .orElse(null);

        String resolvedImageUrl = (coverProduct != null
                && coverProduct.getPrimaryImageUrl() != null
                && !coverProduct.getPrimaryImageUrl().isBlank())
                ? coverProduct.getPrimaryImageUrl()
                : category.getImageUrl();

        return CategoryDTO.builder()
                .id(category.getId())
                .name(category.getName())
                .slug(category.getSlug())
                .description(category.getDescription())
                .imageUrl(resolvedImageUrl)
                .displayOrder(category.getDisplayOrder())
                .productCount(category.getProducts() != null ? category.getProducts().size() : 0)
                .coverProductId(coverProduct != null ? coverProduct.getId() : null)
                .coverProductName(coverProduct != null ? coverProduct.getName() : null)
                .build();
    }
}
