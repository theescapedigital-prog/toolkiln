// Extra page sections per tool: how-to steps, worked examples, common mistakes.
// howto and mistakes may contain simple HTML. Example code is escaped automatically.
export default {
  'json-formatter': {
    howto: ['Paste your JSON into the Input box.', 'Pick 2 spaces, 4 spaces or Tab for indentation.', 'Click <strong>Format</strong> to make it readable, or <strong>Minify</strong> to remove all spaces.', 'Click <strong>Copy result</strong> and paste it where you need it.'],
    examples: [['Minified input', '{"id":7,"active":true,"tags":["a","b"]}'], ['Formatted with 2 spaces', '{\n  "id": 7,\n  "active": true,\n  "tags": [\n    "a",\n    "b"\n  ]\n}']],
    mistakes: ['A trailing comma after the last item, such as <code>{"a":1,}</code>, is not valid JSON.', 'Keys and strings need double quotes. Single quotes and unquoted keys are rejected.', 'JSON has no comments, and <code>undefined</code>, <code>NaN</code> and <code>Infinity</code> are not valid values.', 'Pasting a JavaScript object (with unquoted keys) instead of JSON is the most common cause of errors.'],
  },
  'base64-encode-decode': {
    howto: ['Type or paste text into Input.', 'Click <strong>Encode</strong> to turn text into Base64, or <strong>Decode</strong> to turn Base64 back into text.', 'Tick URL-safe if the result will go inside a URL or a token.', 'Copy the result.'],
    examples: [['Encode "Hello"', 'Hello  ->  SGVsbG8='], ['URL-safe encode of "hi?>"', 'hi?>  ->  aGk_Pg']],
    mistakes: ['Base64 hides nothing. Never use it to protect passwords or keys.', 'Missing or extra <code>=</code> padding can make decoding fail. This tool adds padding back for you.', 'Decoding an image or file as text gives unreadable characters. This tool is for text only.', 'Line breaks or spaces inside the Base64 string can break strict decoders. Remove them if another tool rejects it.'],
  },
  'url-encode-decode': {
    howto: ['Paste the text or URL into Input.', 'Choose <strong>Component</strong> for a single value (a search term, a redirect address) or <strong>Full URL</strong> for a whole address.', 'Click <strong>Encode</strong> or <strong>Decode</strong>.', 'Copy the result.'],
    examples: [['Component encode', 'a b&c=é  ->  a%20b%26c%3D%C3%A9'], ['Decode', 'a%20b%26  ->  a b&']],
    mistakes: ['Encoding a whole URL in component mode also encodes the <code>https://</code> and slashes, so it stops working as a link.', 'Encoding twice turns <code>%20</code> into <code>%2520</code>. Decode once more to undo it.', 'A stray <code>%</code> that is not followed by two hex digits causes a decode error.'],
  },
  'jwt-decoder': {
    howto: ['Copy the token from your app, a log or the browser developer tools.', 'Paste it into the box. A leading <code>Bearer </code> is ignored.', 'Read the header and the payload. Dates for <code>iat</code>, <code>nbf</code> and <code>exp</code> are shown below.', 'Remember that nothing is verified. Check the signature on your server.'],
    examples: [['What a header looks like', '{\n  "alg": "HS256",\n  "typ": "JWT"\n}'], ['Common payload claims', 'sub  who the token is about\niat  when it was issued\nexp  when it expires\naud  who it is for\niss  who issued it']],
    mistakes: ['Assuming a decoded token is genuine. Anyone can create a token with any content; only the signature check proves it.', 'Putting secrets such as passwords in the payload. The payload is readable by anyone who has the token.', 'Pasting live production tokens into sites you do not trust. Use a test token where possible.', 'Comparing <code>exp</code> to the wrong unit: JWT times are in seconds, not milliseconds.'],
  },
  'uuid-generator': {
    howto: ['Set how many UUIDs you need (1 to 500).', 'Tick Uppercase or No hyphens if your system needs them.', 'Click <strong>Generate</strong>.', 'Click <strong>Copy all</strong>. There is one UUID per line.'],
    examples: [['Version 4 UUID', '123e4567-e89b-42d3-a456-426614174000'], ['Without hyphens', '123e4567e89b42d3a456426614174000']],
    mistakes: ['Using a UUID as a secret or password. It is an identifier, not a credential.', 'Comparing UUIDs case-sensitively. Upper and lower case versions are the same value.', 'Using random UUIDs as a database primary key on a very large table can slow inserts; ordered IDs can be a better fit there.'],
  },
  'hash-generator': {
    howto: ['Type or paste text into the box.', 'The four hashes update as you type.', 'Click <strong>Copy</strong> next to the one you need.', 'Compare it with the checksum you were given.'],
    examples: [['SHA-256 of "abc"', 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'], ['SHA-1 of "abc"', 'a9993e364706816aba3e25717850c26c9cd0d89d']],
    mistakes: ['A trailing space or line break changes the hash completely.', 'Hashing a file is not the same as hashing its name. This tool hashes the text you type.', 'Storing passwords with a plain SHA hash. Use bcrypt, scrypt or Argon2 instead.', 'Relying on SHA-1 for security. It is kept here only for compatibility.'],
  },
  'unix-timestamp-converter': {
    howto: ['To convert a timestamp, type it under <strong>Timestamp to date</strong> and click Convert.', 'The tool shows the date in UTC and in your local time, and how long ago or from now it is.', 'To go the other way, pick a date and time under <strong>Date to timestamp</strong>.', 'Use the current time button to fill in "now".'],
    examples: [['Seconds', '1700000000  ->  2023-11-14T22:13:20.000Z'], ['Milliseconds', '1700000000000  ->  the same moment']],
    mistakes: ['Mixing seconds and milliseconds gives dates in 1970 or the far future. Ten digits usually means seconds; thirteen means milliseconds.', 'Forgetting that the date picker uses your local time zone while timestamps are always UTC.', 'Storing local time without a zone in a database. Store UTC and convert when showing it.'],
  },
  'regex-tester': {
    howto: ['Type your pattern without the surrounding slashes.', 'Set flags, for example <code>i</code> to ignore case.', 'Paste some test text.', 'Read the match list. Each match shows its position and capture groups.'],
    examples: [['Find email-like text', 'Pattern: (\\w+)@(\\w+\\.com)\nText:    Contact asha@example.com or dev@site.com\nResult:  2 matches, with the name and domain as groups 1 and 2'], ['Find 3 digits, a dash and 4 digits', 'Pattern: \\d{3}-\\d{4}']],
    mistakes: ['Forgetting to escape a dot. <code>.</code> matches any character; use <code>\\.</code> for a literal dot.', 'Greedy patterns such as <code>.*</code> match too much. Try <code>.*?</code> for the shortest match.', '<code>^</code> and <code>$</code> match only the start and end of the whole text unless you turn on the <code>m</code> flag.', 'Using syntax from another language. JavaScript does not support inline flags like <code>(?i)</code>.'],
  },
  'text-diff': {
    howto: ['Paste the old text on the left and the new text on the right.', 'Tick the whitespace option if spacing differences do not matter.', 'Click <strong>Compare</strong>.', 'Lines starting with + were added, lines starting with - were removed.'],
    examples: [['Result of the sample text', '  line one\n- line two\n+ line 2\n  line three\n+ line four']],
    mistakes: ['Different line endings (Windows and Mac/Linux) can look like changes. This tool treats them the same.', 'Extra spaces at the end of lines show as changes unless you tick the whitespace option.', 'Moved paragraphs show as one removal and one addition, not as a move.'],
  },
  'meta-tag-generator': {
    howto: ['Enter your page title and description.', 'Add the full page address, and a share image address if you have one.', 'Check the character counts under the title and description.', 'Copy the tags into the <code>&lt;head&gt;</code> of your page.'],
    examples: [['Part of the output', '<title>Best Kerala Spice Gift Boxes</title>\n<meta name="description" content="Hand-packed spice boxes from Kerala, shipped worldwide.">\n<link rel="canonical" href="https://example.com/spice-boxes">']],
    mistakes: ['Using the same title and description on every page.', 'Writing a title far longer than about 60 characters. Search engines may cut it off.', 'Using a relative image path. Share images need a full <code>https://</code> address.', 'Forgetting the canonical tag when the same page can be reached by several addresses.'],
  },
  'robots-txt-generator': {
    howto: ['Pick a preset, or keep Custom rules.', 'List the paths crawlers should not visit, one per line.', 'Add your sitemap address.', 'Copy the result into a file named <code>robots.txt</code> in the root folder of your site.'],
    examples: [['Block admin and cart pages', 'User-agent: *\nDisallow: /admin/\nDisallow: /cart/\n\nSitemap: https://example.com/sitemap.xml']],
    mistakes: ['Writing <code>Disallow: /</code> on a live site. It blocks everything.', 'Blocking CSS or JavaScript files, which stops search engines from rendering your pages.', 'Treating robots.txt as security. Anyone can read it and it does not hide pages.', 'Putting the file in a subfolder. It only works at <code>/robots.txt</code>.'],
  },
  'utm-link-builder': {
    howto: ['Enter the page address you want to track.', 'Fill in source, medium and campaign.', 'Add term and content only if you need them.', 'Copy the link and use it in your email, post or ad.'],
    examples: [['Tracked link', 'https://example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale']],
    mistakes: ['Mixing upper and lower case, such as <code>Email</code> and <code>email</code>. They count as different values.', 'Adding UTM tags to links inside your own site. It starts a new session and breaks reports.', 'Using spaces in values. Use underscores or hyphens.', 'Leaving out the campaign name, which makes results hard to compare.'],
  },
  'slug-generator': {
    howto: ['Type or paste the page or post title.', 'Choose hyphen or underscore as the separator.', 'Set a maximum length if you want one.', 'Copy the slug.'],
    examples: [['Accents and symbols', 'Café & Crème Brûlée  ->  cafe-and-creme-brulee'], ['Punctuation', "10 Best Spices From Kerala: A Beginner's Guide!  ->  10-best-spices-from-kerala-a-beginners-guide"]],
    mistakes: ['Changing a slug after the page is published without adding a redirect.', 'Packing too many words into the slug. Short slugs are easier to read and share.', 'Putting dates in slugs for content that should stay useful for years.'],
  },
  'password-generator': {
    howto: ['Set the length with the slider. 16 or more is a good start.', 'Choose the character types you want.', 'Click <strong>New</strong> for another password.', 'Copy it straight into your password manager.'],
    examples: [['What the strength line means', 'About 103 bits of entropy (strong)\nHigher is better. Each extra character adds more than a symbol does.']],
    mistakes: ['Reusing one password on several sites.', 'Choosing short passwords full of symbols. Length matters more than symbols.', 'Saving passwords in notes or chat apps instead of a password manager.', 'Skipping two-factor authentication on important accounts.'],
  },
  'case-converter': {
    howto: ['Paste your text.', 'Click the case you want.', 'Check the result box.', 'Copy it.'],
    examples: [['Programming cases from "helloWorld foo_bar-baz"', 'camelCase:  helloWorldFooBarBaz\nsnake_case: hello_world_foo_bar_baz\nkebab-case: hello-world-foo-bar-baz\nPascalCase: HelloWorldFooBarBaz']],
    mistakes: ['Expecting Title Case to leave small words like "of" in lower case. Fix those by hand.', 'Acronyms such as API become <code>Api</code> in camelCase and PascalCase.', 'Converting text in languages without upper and lower case does nothing, which is expected.'],
  },
  'word-counter': {
    howto: ['Type or paste your text into the box.', 'Counts update as you type.', 'Check words, characters (with and without spaces), sentences, paragraphs and reading time.', 'Edit until you reach your target length.'],
    examples: [['Sample', '"Hello world. This is a test!"  ->  6 words, 2 sentences, 28 characters']],
    mistakes: ['Assuming every tool counts the same way. Hyphenated words and numbers are counted differently by different tools.', 'Forgetting that some limits count characters with spaces and some without.', 'Using the reading time as exact. It assumes about 200 words per minute.'],
  },
};
