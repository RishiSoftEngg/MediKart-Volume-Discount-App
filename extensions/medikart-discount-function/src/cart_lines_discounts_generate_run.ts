import {
  ProductDiscountSelectionStrategy,
  CartLinesDiscountsGenerateRunInput,
  CartLinesDiscountsGenerateRunResult,
} from '../generated/api';

export function cartLinesDiscountsGenerateRun(input: CartLinesDiscountsGenerateRunInput): CartLinesDiscountsGenerateRunResult {

  const config = input.shop?.metafield?.value
    ? JSON.parse(input.shop.metafield.value)
    : {};

  const percent = Number(config.percentOff ?? 10);
  const minQty = Number(config.minQty ?? 2);

  const selectedProducts = (config.products ?? []).map((p: any) =>
    typeof p === "string" ? p : p.id
  );

  if (!selectedProducts.length) {
    return { operations: [] };
  }

  // Count selected products in cart
  let totalSelectedQty = 0;

  for (const line of input.cart.lines) {
    if (line.merchandise.__typename !== "ProductVariant") continue;

    if (selectedProducts.includes(line.merchandise.product.id)) {
      totalSelectedQty += line.quantity;
    }
  }

  if (totalSelectedQty < minQty) {
    return { operations: [] };
  }

  const candidates = [];

  for (const line of input.cart.lines) {
    if (line.merchandise.__typename !== "ProductVariant") continue;

    if (!selectedProducts.includes(line.merchandise.product.id)) continue;

    candidates.push({
      message: `Applied: Buy ${minQty} selected items, get ${percent}% off`,
      targets: [{ cartLine: { id: line.id } }],
      value: {
        percentage: { value: percent },
      },
    });
  }

  return {
    operations: [
      {
        productDiscountsAdd: {
          candidates,
          selectionStrategy: ProductDiscountSelectionStrategy.First,
        },
      },
    ],
  };
}