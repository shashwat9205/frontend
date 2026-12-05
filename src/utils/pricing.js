/**
 * Compute consistent product pricing fields from backend product data.
 * `product.price` is the active selling price used for cart and checkout.
 */
export function getProductPricing(product) {
  const sellingPrice = parseFloat(product?.price || 0);
  const mrpValue = parseFloat(product?.mrp || 0);
  const hasDiscount = mrpValue > sellingPrice && sellingPrice > 0;

  let discountPercent = 0;
  if (hasDiscount) {
    const storedDiscount = Number(product?.discount_percent || 0);
    discountPercent =
      storedDiscount > 0 && storedDiscount < 100
        ? Math.round(storedDiscount)
        : Math.round(((mrpValue - sellingPrice) / mrpValue) * 100);
  }

  return {
    sellingPrice,
    mrp: mrpValue,
    hasDiscount,
    discountPercent,
  };
}
