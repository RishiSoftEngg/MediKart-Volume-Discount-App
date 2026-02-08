# Medikart Volume Discount App

Medikart Volume Discount App is a Shopify custom application that enables merchants to configure **Buy 2 Get Y% discount** rules using a simple Admin UI.  
The app automatically applies discounts at checkout using **Shopify Discount Functions** and displays promotional messages on the storefront.

---

## Features

- Currently 2 items are required to unlock discount
- Select specific products eligible for the discount
- Automatic discount applied when rules are met (no coupon code required)
- Discount logic powered by **Shopify Functions**
- Dynamic cart messaging:
  - “Add 1 more item to get X% OFF”
  - “X% discount applied”
- Theme App Extension widget to display promotion on storefront
- Configuration stored using **Shop metafields**

---

## Architecture

### 1. Admin UI
Built using **Shopify Polaris**.

Merchants can:
- Select products
- Set discount percentage

Configuration is stored in Shop metafield:

```
namespace: volume_discount
key: rules
```

Example:

```json
{
  "products": ["gid://shopify/Product/123"],
  "minQty": 2,
  "percentOff": 20
}
```

---

### 2. Discount Function

Runs on:

```
cart.lines.discounts.generate.run
```

Logic:

- Reads metafield configuration
- Checks cart lines for configured products
- Validates minimum quantity
- Applies automatic percentage discount when conditions match

---

### 3. Theme / Cart Messaging Implementation

To show the discount eligibility message on cart items, the following snippet was added inside:

```
snippets/cart-products.liquid
```

```liquid
{% assign rules = shop.metafields.volume_discount.rules.value %}

{% if rules and rules.products %}
  
  {% assign eligible = false %}
  {% assign total_qty = 0 %}

  {% for cart_item in cart.items %}
    {% assign cart_gid = "gid://shopify/Product/" | append: cart_item.product.id %}
    {% for p in rules.products %}
      {% if p.id == cart_gid %}
        {% assign total_qty = total_qty | plus: cart_item.quantity %}
      {% endif %}
    {% endfor %}
  {% endfor %}

  {% assign current_gid = "gid://shopify/Product/" | append: item.product.id %}
  {% for p in rules.products %}
    {% if p.id == current_gid %}
      {% assign eligible = true %}
    {% endif %}
  {% endfor %}

  {% if eligible %}
    {% if total_qty < rules.minQty %}
      <p style="font-size:12px;color:#6b7280;margin-top:4px;">
        Add {{ rules.minQty | minus: total_qty }} more item(s) to get {{ rules.percentOff }}% OFF
      </p>
    {% else %}
      <p style="font-size:12px;color:#059669;margin-top:4px;">
        {{ rules.percentOff }}% discount applied
      </p>
    {% endif %}
  {% endif %}
{% endif %}
```

This dynamically shows:

- Remaining quantity required to unlock discount
- Confirmation message when discount is active

---

## Setup Instructions

### Install dependencies

```bash
npm install
```

### Run development server

```bash
shopify app dev
```

Follow the CLI prompts to install the app into development store.

---

## Configure Discount

Inside Shopify Admin:

```
Apps → Medikart Volume Discount
```

Steps:

1. Select products
2. Set discount percentage
3. Click **Save**

---

## Add Theme Widget

Navigate to:

```
Online Store → Themes → Customize
```

Add block:

```
Medikart Discount Badge
```

Place it on:
- Product page
- Cart page

---

## Testing

1. Configure discount in Admin UI
2. Add configured product to cart
3. Increase quantity to configured minimum
4. Verify:
   - Discount appears in cart and checkout
   - Messaging updates dynamically

---

## Tech Stack

- Shopify Functions (Discount Function API)
- Shopify Polaris (Admin UI)
- React + TypeScript
- Shopify Theme App Extensions
- Shopify CLI

---