import { authenticate } from "../shopify.server";

export const action = async ({ request }: any) => {
  const { admin } = await authenticate.admin(request);
  const body = await request.json();

  const shopQuery = await admin.graphql(`
    query {
      shop {
        id
      }
    }
  `);

  const shopData = await shopQuery.json();
  const shopId = shopData.data.shop.id;

  const value = JSON.stringify({
    products: body.products || [],
    minQty: 2,
    percentOff: body.percentOff,
  });

  await admin.graphql(`
    mutation metafieldsSet($metafields:[MetafieldsSetInput!]!){
      metafieldsSet(metafields:$metafields){
        metafields{id}
      }
    }
  `, {
    variables: {
      metafields: [{
        namespace: "volume_discount",
        key: "rules",
        type: "json",
        ownerId: shopId,
        value
      }]
    }
  });

  return { success: true };
};