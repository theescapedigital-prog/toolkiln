export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'utm-parameters-guide', h1: 'UTM parameters explained: how to track your campaigns',
  title: 'UTM Parameters Explained: Track Campaigns in Analytics',
  description: 'What utm_source, utm_medium and utm_campaign mean, how to name them consistently, and the mistakes that make campaign reports useless.',
  intro: 'UTM parameters are small tags added to a link so your analytics can tell you which email, post or ad sent each visitor.',
  tools: ['utm-link-builder', 'url-parser', 'url-encode-decode'],
  sections: [
    ['What they look like', '<pre class="res">https://example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale</pre><p>Everything after the question mark is read by your analytics tool when a visitor lands on the page. Without tags, visits from many sources can be lumped together as "direct" or "referral".</p>'],
    ['The five parameters', '<ul><li><code>utm_source</code>: where the traffic comes from, such as newsletter or instagram</li><li><code>utm_medium</code>: the type of channel, such as email, social or cpc</li><li><code>utm_campaign</code>: the name of the promotion</li><li><code>utm_term</code>: a paid search keyword (optional)</li><li><code>utm_content</code>: tells apart two links in the same campaign, such as a button and a text link (optional)</li></ul><p>Source, medium and campaign are the ones to always fill in.</p>'],
    ['Naming rules that keep reports clean', '<ul><li>Use lowercase only. Analytics treats <code>Email</code> and <code>email</code> as different values.</li><li>Use underscores or hyphens instead of spaces.</li><li>Agree on a fixed list of mediums (for example email, social, cpc, referral) and stick to it.</li><li>Put the year or month in campaign names so you can compare them later.</li></ul>'],
    ['Where not to use them', '<p>Do not add UTM tags to links that point from one page of your own site to another. A tagged internal click can start a new session and replace the real source of the visit, which damages your data. Use them only on links that bring people to your site from outside.</p>'],
    ['Keep the links tidy', '<p>Tagged links get long. Many email and social tools can shorten them. Before sending, paste the link into a URL parser to check that every parameter is where you expect it. If the page has a canonical tag, search engines treat the tagged and untagged versions as one page.</p>'],
    ['Reading the results', '<p>In Google Analytics, look at the acquisition reports and break traffic down by source, medium and campaign. Compare campaigns by what visitors do after they arrive, not only by how many arrive.</p>'],
  ],
};
