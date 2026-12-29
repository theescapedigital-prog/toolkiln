export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'unix-timestamps-explained', h1: 'Unix timestamps explained: seconds, milliseconds and time zones',
  title: 'Unix Timestamps Explained: Epoch Time, Seconds vs Milliseconds',
  description: 'What a Unix timestamp is, how to tell seconds from milliseconds, how time zones fit in, and the bugs people hit when converting between dates and epoch time.',
  intro: 'Unix time is the most common way computers store a moment in time. It is just a number, but a few details cause most of the bugs.',
  tools: ['unix-timestamp-converter', 'jwt-decoder', 'regex-tester'],
  sections: [
    ['What it is', '<p>A Unix timestamp counts the seconds since 1 January 1970 at 00:00:00 UTC, a moment called the epoch. For example, <code>1700000000</code> is 14 November 2023 at 22:13:20 UTC. The same number means the same moment everywhere in the world.</p>'],
    ['Seconds or milliseconds?', '<p>Some systems count seconds and others count milliseconds. Today a timestamp in seconds has 10 digits and one in milliseconds has 13 digits. JavaScript\'s <code>Date.now()</code> returns milliseconds. Many databases, APIs and JWT claims use seconds. Mixing them up gives dates in 1970 or in the distant future.</p><pre class="res">1700000000      seconds\n1700000000000   milliseconds</pre>'],
    ['Time zones', '<p>A timestamp has no time zone. It always refers to a moment in UTC. A time zone only matters when you show the moment to a person. Store timestamps (or UTC dates) in your database and convert to the visitor\'s zone when displaying.</p>'],
    ['Converting in code', '<pre class="res">// JavaScript\nnew Date(1700000000 * 1000).toISOString()\nMath.floor(Date.now() / 1000)\n\n# Python\nfrom datetime import datetime, timezone\ndatetime.fromtimestamp(1700000000, tz=timezone.utc)</pre>'],
    ['Common bugs', '<ul><li>Forgetting to multiply by 1000 when passing seconds to JavaScript\'s <code>Date</code>.</li><li>Reading a local date from a form and treating it as UTC, which shifts the time by the zone offset.</li><li>Comparing a token expiry in seconds with <code>Date.now()</code> in milliseconds.</li><li>Storing local times without a zone, which breaks twice a year in places that use daylight saving.</li></ul>'],
    ['The year 2038 problem', '<p>Systems that store the timestamp in a signed 32-bit integer will overflow on 19 January 2038. Modern systems use 64-bit numbers, but old embedded devices and databases may still be affected.</p>'],
  ],
};
