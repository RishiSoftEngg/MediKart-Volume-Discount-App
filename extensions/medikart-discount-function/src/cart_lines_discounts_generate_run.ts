import {
  DiscountClass,
  OrderDiscountSelectionStrategy,
  ProductDiscountSelectionStrategy,
  CartLinesDiscountsGenerateRunInput,
  CartLinesDiscountsGenerateRunResult,
} from '../generated/api';


// export function cartLinesDiscountsGenerateRun(
//   input: CartInput,
// ): CartLinesDiscountsGenerateRunResult {
//   if (!input.cart.lines.length) {
//     return {operations: []};
//   }

//   const hasOrderDiscountClass = input.discount.discountClasses.includes(
//     DiscountClass.Order,
//   );
//   const hasProductDiscountClass = input.discount.discountClasses.includes(
//     DiscountClass.Product,
//   );

//   if (!hasOrderDiscountClass && !hasProductDiscountClass) {
//     return {operations: []};
//   }

//   const maxCartLine = input.cart.lines.reduce((maxLine, line) => {
//     if (line.cost.subtotalAmount.amount > maxLine.cost.subtotalAmount.amount) {
//       return line;
//     }
//     return maxLine;
//   }, input.cart.lines[0]);

//   const operations = [];

//   if (hasOrderDiscountClass) {
//     operations.push({
//       orderDiscountsAdd: {
//         candidates: [
//           {
//             message: '10% OFF ORDER',
//             targets: [
//               {
//                 orderSubtotal: {
//                   excludedCartLineIds: [],
//                 },
//               },
//             ],
//             value: {
//               percentage: {
//                 value: 10,
//               },
//             },
//           },
//         ],
//         selectionStrategy: OrderDiscountSelectionStrategy.First,
//       },
//     });
//   }

//   if (hasProductDiscountClass) {
//     operations.push({
//       productDiscountsAdd: {
//         candidates: [
//           {
//             message: '20% OFF PRODUCT',
//             targets: [
//               {
//                 cartLine: {
//                   id: maxCartLine.id,
//                 },
//               },
//             ],
//             value: {
//               percentage: {
//                 value: 20,
//               },
//             },
//           },
//         ],
//         selectionStrategy: ProductDiscountSelectionStrategy.First,
//       },
//     });
//   }

//   return {
//     operations,
//   };
// }



// export function cartLinesDiscountsGenerateRun(
//   input: CartLinesDiscountsGenerateRunInput,
// ): CartLinesDiscountsGenerateRunResult {

//   const config = input.discount?.metafield?.value
//     ? JSON.parse(input.discount.metafield.value)
//     : {};

//   const percent = config.percentOff || 10;
//   const minQty = config.minQty || 2;
//   const selectedProducts = config.products || [];

//   if (!selectedProducts.length) {
//     return { operations: [] };
//   }

//   // Count total qty of selected products
//   let totalQty = 0;

//   for (const line of input.cart.lines) {
//     if (line.merchandise.__typename !== "ProductVariant") continue;

//     const productId = line.merchandise.product.id;

//     if (selectedProducts.includes(productId)) {
//       totalQty += line.quantity;
//     }
//   }

//   // If not meeting threshold
//   if (totalQty < minQty) {
//     return { operations: [] };
//   }

//   // Apply discount only to selected product lines
//   const candidates = [];

//   for (const line of input.cart.lines) {
//     if (line.merchandise.__typename !== "ProductVariant") continue;

//     const productId = line.merchandise.product.id;

//     if (!selectedProducts.includes(productId)) continue;

//     candidates.push({
//       message: `Buy ${minQty}+ selected items, get ${percent}% off`,
//       targets: [{ cartLine: { id: line.id } }],
//       value: {
//         percentage: { value: percent },
//       },
//     });
//   }

//   return {
//     operations: [
//       {
//         productDiscountsAdd: {
//           candidates,
//           selectionStrategy: ProductDiscountSelectionStrategy.First,
//         },
//       },
//     ],
//   };
// }


// export function cartLinesDiscountsGenerateRun(
//   input: CartLinesDiscountsGenerateRunInput,
// ): CartLinesDiscountsGenerateRunResult {

//   const config = input.shop?.metafield?.value
//     ? JSON.parse(input.shop.metafield.value)
//     : {};

//   const percent = Number(config.percentOff ?? 10);
//   const minQty = Number(config.minQty ?? 2);

//   // Extract product IDs
//   const selectedProducts: string[] = (config.products ?? []).map((p: any) =>
//     typeof p === "string" ? p : p.id
//   );

//   if (!selectedProducts.length) {
//     return { operations: [] };
//   }

//   let totalSelectedQty = 0;
//   const messageCandidates = [];

//   for (const line of input.cart.lines) {
//     if (line.merchandise.__typename !== "ProductVariant") continue;

//     const productId = line.merchandise.product.id;

//     if (selectedProducts.includes(productId)) {
//       totalSelectedQty += line.quantity;

//       // add message candidate for cart line
//       messageCandidates.push({
//         message: `Eligible: Buy ${minQty}+ items get ${percent}% off`,
//         targets: [{ cartLine: { id: line.id } }],
//         value: {
//           percentage: { value: 0 }, // message only
//         },
//       });
//     }
//   }

//   // if threshold not met → only show message (optional)
//   if (totalSelectedQty < minQty) {
//     return {
//       operations: [
//         {
//           productDiscountsAdd: {
//             candidates: messageCandidates,
//             selectionStrategy: ProductDiscountSelectionStrategy.First,
//           },
//         },
//       ],
//     };
//   }

//   // threshold met → apply order discount + show line messages
//   return {
//     operations: [
//       {
//         orderDiscountsAdd: {
//           candidates: [
//             {
//               message: `Buy ${minQty}+ selected items, get ${percent}% off`,
//               targets: [
//                 {
//                   orderSubtotal: {
//                     excludedCartLineIds: [],
//                   },
//                 },
//               ],
//               value: {
//                 percentage: {
//                   value: percent,
//                 },
//               },
//             },
//           ],
//           selectionStrategy: OrderDiscountSelectionStrategy.First,
//         },
//       },
//       {
//         productDiscountsAdd: {
//           candidates: messageCandidates,
//           selectionStrategy: ProductDiscountSelectionStrategy.First,
//         },
//       },
//     ],
//   };
// }

//LIVE NOW THIS CODE
// export function cartLinesDiscountsGenerateRun(
//   input: CartLinesDiscountsGenerateRunInput,
// ): CartLinesDiscountsGenerateRunResult {

//   const config = input.shop?.metafield?.value
//     ? JSON.parse(input.shop.metafield.value)
//     : {};

//   const percent = Number(config.percentOff ?? 10);
//   const minQty = Number(config.minQty ?? 2);

//   // Extract product IDs
//   const selectedProducts: string[] = (config.products ?? []).map((p: any) =>
//     typeof p === "string" ? p : p.id
//   );

//   if (!selectedProducts.length) {
//     return { operations: [] };
//   }

//   let totalSelectedQty = 0;
//   const messageCandidates = [];

//   for (const line of input.cart.lines) {
//     if (line.merchandise.__typename !== "ProductVariant") continue;

//     const productId = line.merchandise.product.id;

//     if (selectedProducts.includes(productId)) {
//       totalSelectedQty += line.quantity;

//       // add message candidate for cart line
//       messageCandidates.push({
//         message: `Eligible: Buy ${minQty}+ items get ${percent}% off`,
//         targets: [{ cartLine: { id: line.id } }],
//         value: {
//           percentage: { value: 0 }, // message only
//         },
//       });
//     }
//   }

//   // if threshold not met → only show message (optional)
//   if (totalSelectedQty < minQty) {
//     return {
//       operations: [
//         {
//           productDiscountsAdd: {
//             candidates: messageCandidates,
//             selectionStrategy: ProductDiscountSelectionStrategy.First,
//           },
//         },
//       ],
//     };
//   }

//   // threshold met → apply order discount + show line messages
//   return {
//     operations: [
//       {
//         orderDiscountsAdd: {
//           candidates: [
//             {
//               message: `Buy ${minQty}+ selected items, get ${percent}% off`,
//               targets: [
//                 {
//                   orderSubtotal: {
//                     excludedCartLineIds: [],
//                   },
//                 },
//               ],
//               value: {
//                 percentage: {
//                   value: percent,
//                 },
//               },
//             },
//           ],
//           selectionStrategy: OrderDiscountSelectionStrategy.First,
//         },
//       },
//       {
//         productDiscountsAdd: {
//           candidates: messageCandidates,
//           selectionStrategy: ProductDiscountSelectionStrategy.First,
//         },
//       },
//     ],
//   };
// }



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