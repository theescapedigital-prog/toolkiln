export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'how-to-decode-a-jwt', h1: 'How to decode a JWT and what its claims mean',
  title: 'How to Decode a JWT: Header, Payload and Claims Explained',
  description: 'Learn what is inside a JSON Web Token, how to read the header and payload, what exp, iat and nbf mean, and why decoding is not the same as verifying.',
  intro: 'A JSON Web Token looks like random text, but it is three readable pieces joined by dots. Here is how to read one and what to be careful about.',
  tools: ['jwt-decoder', 'base64-encode-decode', 'unix-timestamp-converter'],
  sections: [
    ['The three parts', '<p>A JWT has the form <code>header.payload.signature</code>. The header and payload are JSON that has been encoded with Base64URL, a URL-safe variant of Base64. The signature is binary data used to check that the token was not changed.</p>'],
    ['How to decode one', '<ol><li>Copy the token. If it begins with <code>Bearer </code>, remove that word.</li><li>Paste it into the JWT decoder.</li><li>Read the header and payload.</li></ol><p>Decoding only reverses the Base64URL encoding. No key is needed, which also means anyone who holds a token can read it.</p>'],
    ['What the header tells you', '<p>The header usually contains <code>alg</code>, the signing algorithm (for example HS256 or RS256), and <code>typ</code>, which is normally JWT. Some tokens also have <code>kid</code>, an identifier that tells the server which key to use for checking the signature.</p>'],
    ['Common claims in the payload', '<ul><li><code>sub</code>: the subject, usually a user id</li><li><code>iss</code>: who issued the token</li><li><code>aud</code>: who the token is meant for</li><li><code>iat</code>: when it was issued</li><li><code>nbf</code>: not valid before this time</li><li><code>exp</code>: when it expires</li></ul><p>The three time claims are Unix timestamps in <strong>seconds</strong>. The decoder converts them to dates for you.</p>'],
    ['Decoding is not verifying', '<p>A decoded token only shows what it claims. Anyone can write a token that says they are an administrator. A server must check the signature with the correct key, and also check the expiry, issuer and audience, before trusting any claim. Never make security decisions in the browser based on a token you have only decoded.</p>'],
    ['Staying safe with real tokens', '<ul><li>Treat live tokens as passwords. If one has been pasted somewhere you do not trust, revoke it.</li><li>Do not put secrets in the payload. It is readable.</li><li>Use short expiry times for access tokens.</li></ul><p>This site decodes tokens in your browser and does not send them anywhere, but a test token is still the safest choice.</p>'],
  ],
};
