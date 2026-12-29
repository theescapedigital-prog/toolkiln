export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'what-is-base64', h1: 'What is Base64 and when should you use it?',
  title: 'What Is Base64? How It Works and When to Use It',
  description: 'A plain explanation of Base64 encoding: what it does, why it makes data about a third larger, where it is used, and why it is not encryption.',
  intro: 'Base64 turns any data into plain text made of 64 safe characters. It is everywhere on the web, and it is often misunderstood.',
  tools: ['base64-encode-decode', 'image-to-base64', 'url-encode-decode'],
  sections: [
    ['What it does', '<p>Computers store files as bytes, but many systems, such as email, JSON and URLs, were designed for text. Base64 converts every 3 bytes into 4 characters taken from A to Z, a to z, 0 to 9, plus and slash. The equals sign is used as padding at the end.</p><pre class="res">Hello  ->  SGVsbG8=</pre>'],
    ['It is encoding, not encryption', '<p>Anyone can reverse Base64 without a key. It makes data safe to carry through text-only systems; it does not hide anything. Never use it to protect passwords, tokens or personal data.</p>'],
    ['Where you will see it', '<ul><li><strong>Data URIs:</strong> small images embedded in HTML or CSS</li><li><strong>HTTP Basic authentication:</strong> the username and password are Base64 encoded in a header (which is why it must only be used over HTTPS)</li><li><strong>JWTs:</strong> the header and payload use a URL-safe variant</li><li><strong>Email attachments:</strong> files are Base64 encoded inside the message</li><li><strong>APIs:</strong> sending a small file inside a JSON field</li></ul>'],
    ['The size cost', '<p>Because 3 bytes become 4 characters, Base64 text is about 33 percent larger than the original data. Inline images also cannot be cached separately by the browser. That is why embedding is best for tiny files, under roughly 10 KB, and ordinary files are better for larger images.</p>'],
    ['URL-safe Base64', '<p>The normal alphabet includes plus and slash, which have special meaning in URLs. The URL-safe variant replaces them with hyphen and underscore and often leaves out the padding. Use it for tokens and values that go inside a link.</p>'],
    ['Text and non-English characters', '<p>Base64 works on bytes, so text must first be turned into bytes, normally as UTF-8. If a tool skips that step, accented letters and emoji come out wrong. The encoder on this site handles UTF-8 correctly.</p>'],
  ],
};
