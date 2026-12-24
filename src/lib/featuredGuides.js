// Recipes and guides that feature a product: the reverse of the product links inside each post.
// Added 2026-12-24 (Search Console "Crawled - currently not indexed"): several posts had only 1-3 internal
// links. Each product page now links to up to two posts that use it. Posts with the fewest links so far are
// picked first, so the links spread over all posts instead of going to the same few. Server components only.
import { POSTS, PRODUCTS } from '@/config/site'
import { relatedPosts } from '@/config/blog-topics'

const PER_PRODUCT = 2

const byProduct = (() => {
  const featuring = {}
  const links = Object.fromEntries(POSTS.map((p) => [p.slug, 0]))
  for (const post of POSTS) {
    const used = new Set([...JSON.stringify(post.body).matchAll(/\/product\/([a-z0-9-]+)\//g)].map((m) => m[1]))
    for (const slug of used) (featuring[slug] ??= []).push(post)
    for (const r of relatedPosts(post, POSTS)) links[r.slug]++
  }
  const out = {}
  for (const product of PRODUCTS) {
    const picks = (featuring[product.slug] || []).sort((a, b) => links[a.slug] - links[b.slug] || a.slug.localeCompare(b.slug)).slice(0, PER_PRODUCT)
    picks.forEach((p) => links[p.slug]++)
    out[product.slug] = picks
  }
  return out
})()

export const featuredGuides = (productSlug) => byProduct[productSlug] || []
