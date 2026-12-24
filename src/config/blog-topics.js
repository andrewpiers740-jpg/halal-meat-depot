// Topic groups for the index (owner request 2026-10-13: give the blog index real content, not just a grid).
// Any post not listed here falls into "More guides", so new posts always appear.
export const TOPICS = [
  {
    title: 'Steaks and roasts: which cut to buy',
    intro: 'Side-by-side comparisons of the premium cuts, so you can choose the right steak or roast for the occasion and the budget.',
    slugs: ['scotch-fillet-vs-porterhouse-vs-eye-fillet', 'sirloin-vs-porterhouse-vs-rump', 'best-beef-cut-for-roasting', 'beef-oyster-blade-steak-recipe', 'guide-to-halal-beef-cuts', 'how-to-prepare-a-porterhouse', 'medium-rare-beef-steak-temperature', 'how-to-tenderise-beef-steak', 'beef-steak-side-dishes', 'beef-onglet-steak', 'beef-bavette', 'beef-skirt', 'roast-beef-cooking-time', 'tataki-beef', 'bulk-beef'],
  },
  {
    title: 'Slow cooking and braising',
    intro: 'The cheaper, hard-working cuts that turn meltingly tender with time — with slow cooker, oven and pressure cooker methods.',
    slugs: ['slow-cooked-beef-cheeks', 'lamb-casserole-recipe', 'slow-roast-lamb-slow-cooker', 'beef-bolar-blade-roast-recipe', 'gravy-beef-vs-chuck', 'best-bones-for-bone-broth', 'braised-beef', 'beef-shank', 'pulled-beef-recipe', 'slow-cooker-beef-ribs', 'mongolian-beef-slow-cooker', 'oxtail-soup'],
  },
  {
    title: 'Quick weeknight dinners',
    intro: 'Fast, family-friendly recipes for busy nights, most on the table in about 30 minutes.',
    slugs: ['30-minute-beef-mince-recipes', 'best-beef-for-stir-fry', 'chicken-maryland-recipes', 'asian-beef-mince-recipes', 'pasta-with-beef-steak', 'beef-donburi-recipe', 'rainbow-beef', 'beef-and-black-bean', 'shaking-beef', 'beef-and-lemongrass', 'beef-fajitas', 'beef-schnitzel', 'beef-croquettes', 'creamy-tuscan-chicken', 'gyudon-beef-donburi-recipe', 'healthy-mince-recipes', 'curry-sausages-recipe'],
  },
  {
    title: 'Barbecue and smoking',
    intro: 'Low-and-slow smoking temperatures, timings and resting, for brisket and other big cuts.',
    slugs: ['best-temperature-to-smoke-beef-brisket', 'beef-brisket-rub', 'beef-skewers', 'satay-beef', 'beef-meat-patties-recipe', 'lamb-skewers', 'lamb-souvlaki', 'lamb-spit-roast-guide'],
  },
  {
    title: 'Curries from around the world',
    intro: 'Slow-simmered beef and lamb curries, from Thai massaman and Malaysian rendang to Goan vindaloo and Kashmiri rogan josh.',
    slugs: ['beef-massaman-curry', 'beef-rendang-recipe', 'beef-korma', 'beef-vindaloo', 'beef-madras', 'beef-biryani', 'japanese-beef-curry', 'thai-beef-salad', 'dish-biryani-beef', 'beef-rendang-malaysian-recipe', 'curry-vindaloo-beef', 'madras-curry-sauce-beef'],
  },
  {
    title: 'Lamb recipes and cooking times',
    intro: 'Roasting times, chops and cutlets, slow-cooked necks and shanks, and everyday lamb mince meals.',
    slugs: ['leg-of-lamb-cooking-time', 'rack-of-lamb-cooking-time', 'lamb-cooking-temperature', 'lamb-chops-in-air-fryer', 'lamb-mince-recipes', 'lamb-kofta-wraps', 'quarter-lamb-buying-guide'],
  },
  {
    title: 'Chicken and duck',
    intro: 'Crumbed, air-fried, slow-cooked and tandoori chicken, plus roast duck, crispy duck fat potatoes and smooth pâtés.',
    slugs: ['how-to-crumb-chicken', 'chicken-tenders-recipes', 'chicken-drumsticks-air-fryer', 'chicken-wing-meals', 'chicken-breast-with-filling', 'chicken-sandwich-filling', 'marinate-tandoori-chicken', 'chicken-liver-pate', 'oven-duck', 'duck-fat-potatoes', 'duck-liver-pate'],
  },
  {
    title: 'Lamb, goat and other meats',
    intro: 'Cut guides for lamb and goat, and how to cook less common meats such as camel, water buffalo and kangaroo.',
    slugs: ['lamb-cuts-australia-guide', 'goat-meat-curry-cuts-guide', 'cooking-camel-meat-buffalo-kangaroo', 'goat-meat-vs-lamb-meat', 'what-does-goat-taste-like', 'goat-shank', 'marinade-for-mutton-chops', 'mutton-stew-slow-cooker', 'kangaroo-fillet', 'camel-burgers'],
  },
  {
    title: 'Buying halal meat',
    intro: 'What halal certification covers and what to look for when you buy meat in Australia.',
    slugs: ['halal-meat-australia-certification'],
  },
]

// Topic lists hold a post's slug at the time it was added. Posts later moved to keyword URLs keep the old one in
// `prevSlug`, so match on both (2026-12-24: matching `slug` only had dropped 71 posts out of their topics).
const has = (list, p) => list.includes(p.slug) || Boolean(p.prevSlug && list.includes(p.prevSlug))
export const topicPosts = (topic, posts) => topic.slugs.map((s) => posts.find((p) => p.slug === s || p.prevSlug === s)).filter((p, i, a) => p && a.indexOf(p) === i)

// Related posts for a post page: same-topic posts first, ranked by shared words in slug and focus keyword.
const STOP = new Set(['and', 'the', 'for', 'with', 'how', 'to', 'a', 'of', 'in', 'do', 'you', 'recipe', 'recipes', 'guide', 'best', 'vs'])
const words = (p) => new Set(`${p.slug} ${p.kw}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)))
// Posts that had a single inbound link (Semrush audit 2026-11-03): surface them first in same-topic related lists.
const UNDERLINKED = ['bulk-beef', 'curry-sausages-recipe', 'gyudon-beef-donburi-recipe', 'healthy-mince-recipes', 'oxtail-soup', 'dish-biryani-beef']
export function relatedPosts(post, posts, n = 4) {
  const topic = TOPICS.find((t) => has(t.slugs, post))
  const mine = words(post)
  const score = (p) => [...words(p)].filter((w) => mine.has(w)).length * 2 + (topic && has(topic.slugs, p) ? (has(UNDERLINKED, p) ? 12 : 3) : 0)
  const self = posts.findIndex((p) => p.slug === post.slug)
  // Ties go to the nearest posts in list order, so every post gets linked from somewhere.
  return posts
    .map((p, i) => ({ p, s: score(p), d: Math.abs(i - self) }))
    .filter((x) => x.p.slug !== post.slug)
    .sort((x, y) => y.s - x.s || x.d - y.d)
    .slice(0, n)
    .map((x) => x.p)
}
