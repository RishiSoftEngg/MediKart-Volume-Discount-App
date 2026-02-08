import { authenticate } from "../shopify.server";

export const loader = async ({ request }: any) => {
    const { admin } = await authenticate.admin(request);

    const result = await admin.graphql(`
    query {
      shop {
        metafield(namespace: "volume_discount", key: "rules") {
          value
        }
      }
    }
  `);

    const json = await result.json();

    const value = json?.data?.shop?.metafield?.value
        ? JSON.parse(json.data.shop.metafield.value)
        : null;

    return value || {};
};