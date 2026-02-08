// import "@shopify/ui-extensions/preact";
// import { render } from "preact";

// export default async () => {
//   render(
//     <s-function-settings>
//       <s-heading>MediKart Discount</s-heading>

//       <s-checkbox
//         name="discountClasses"
//         value="product"
//         checked
//       >
//         Product discount
//       </s-checkbox>

//       <s-text>
//         Configure percentage and products inside the app admin page.
//       </s-text>
//     </s-function-settings>,
//     document.body
//   );
// };


// import "@shopify/ui-extensions/preact";
// import { render } from "preact";

// export default async () => {
//   render(<App />, document.body);
// };

// function App() {
//   const { applyMetafieldChange } = shopify;

//   return (
//     <s-function-settings
//       onSubmit={(event) => {
//         event.waitUntil(
//           applyMetafieldChange({
//             type: "updateMetafield",
//             namespace: "$app",
//             key: "function-configuration",
//             value: JSON.stringify({
//               percentOff: 50,
//               minQty: 2,
//               products: [],
//             }),
//             valueType: "json",
//           })
//         );
//       }}
//     >
//       <s-heading>MediKart Discount</s-heading>

//       <s-checkbox
//         name="discountClasses"
//         value="product"
//         checked
//       >
//         Product discount
//       </s-checkbox>

//       <s-text>
//         Configure percentage and products inside the app admin page.
//       </s-text>
//     </s-function-settings>
//   );
// }



import "@shopify/ui-extensions/preact";
import { render } from "preact";

export default async () => {
  render(
    <s-function-settings>
      <s-heading>Medikart Discount</s-heading>

      <s-checkbox name="discountClasses" value="product" checked>
        Product discount
      </s-checkbox>

      <s-text>
        Configure products and percentage inside the app admin page.
      </s-text>
    </s-function-settings>,
    document.body
  );
};