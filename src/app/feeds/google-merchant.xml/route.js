import { SITE, PRODUCTS, categoryBySlug } from '@/config/site'
import { productUrl } from '@/lib/catalog'
import { skuOf } from '@/lib/schema'

export const dynamic = 'force-static'

// Google Merchant Center product feed (owner request 2026-12-16): one item per product at the price its page shows
// (the default pack size). Every field is derived from the product catalogue, so adding a product adds it here.
// Weight options are not separate items: product pages open on the default size, and a feed price must match the page.
// Shipping and returns are set once at account level in Merchant Center (same rules as src/config/delivery.js).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
const clean = (s, max) => String(s).replace(/\s+/g, ' ').trim().slice(0, max)
const tag = (name, value) => `      <g:${name}>${esc(value)}</g:${name}>`

function item(p) {
  const cat = categoryBySlug(p.cat)
  const title = clean(`${p.name} (${p.unit})`, 150)
  return [
    '    <item>',
    tag('id', skuOf(p.slug)),
    tag('title', title),
    tag('description', clean(`${p.short} ${p.desc}`, 5000)),
    tag('link', productUrl(p)),
    tag('image_link', `${SITE.url}/images/products/${p.images[0]}`),
    tag('availability', 'in_stock'),
    tag('price', `${p.price.toFixed(2)} ${SITE.currency}`),
    tag('condition', 'new'),
    tag('brand', SITE.name),
    tag('identifier_exists', 'no'),
    tag('google_product_category', 'Food, Beverages & Tobacco > Food Items > Meat, Seafood & Eggs'),
    tag('product_type', `${cat?.name || p.cat} > ${p.sub}`),
    tag('shipping_weight', `${p.kg} kg`),
    tag('unit_pricing_measure', `${p.kg} kg`),
    tag('unit_pricing_base_measure', '1 kg'),
    tag('custom_label_0', cat?.name || p.cat),
    '    </item>',
  ].join('\n')
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${SITE.url}/</link>
    <description>${esc(`${SITE.name} product feed`)}</description>
${PRODUCTS.map(item).join('\n')}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' } })
}
