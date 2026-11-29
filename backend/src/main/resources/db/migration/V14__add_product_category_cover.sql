-- V14: Non-destructive addition of category cover flag for homepage "3 Mask Lineages" curation
ALTER TABLE products
    ADD COLUMN IF NOT EXISTS is_category_cover BOOLEAN NOT NULL DEFAULT FALSE;

CREATE UNIQUE INDEX IF NOT EXISTS uq_products_category_cover
    ON products (category_id)
    WHERE is_category_cover = TRUE;
