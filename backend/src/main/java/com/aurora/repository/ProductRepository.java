package com.aurora.repository;

import com.aurora.model.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID>, JpaSpecificationExecutor<Product> {

    Optional<Product> findBySlugAndIsActiveTrue(String slug);

    List<Product> findByIsFeaturedTrueAndIsActiveTrueOrderByCreatedAtDesc();

    List<Product> findByIsActiveTrueAndStockQuantityGreaterThanOrderByCreatedAtDesc(int minStock, Pageable pageable);

    long countByStockQuantityLessThanEqualAndIsActiveTrue(int threshold);

    List<Product> findByDiscountPercentageGreaterThanAndIsActiveTrueOrderByDiscountPercentageDesc(int threshold);

    Optional<Product> findFirstByCategoryIdAndIsCategoryCoverTrueAndIsActiveTrue(Long categoryId);

    Optional<Product> findFirstByCategoryIdAndIsActiveTrueOrderByCreatedAtAsc(Long categoryId);

    @Modifying(flushAutomatically = true, clearAutomatically = false)
    @Query("UPDATE Product p SET p.isCategoryCover = false WHERE p.category.id = :categoryId AND p.isCategoryCover = true")
    void clearCategoryCoverByCategoryId(@Param("categoryId") Long categoryId);

    @Modifying(flushAutomatically = true, clearAutomatically = false)
    @Query("UPDATE Product p SET p.isCategoryCover = false WHERE p.category.id = :categoryId AND p.id <> :excludeId AND p.isCategoryCover = true")
    void clearCategoryCoverByCategoryIdExcluding(@Param("categoryId") Long categoryId, @Param("excludeId") UUID excludeId);

    /** Locks the product row so concurrent orders cannot oversell the same stock. */
    @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM Product p WHERE p.id = :id")
    Optional<Product> findByIdForUpdate(@Param("id") UUID id);
}
