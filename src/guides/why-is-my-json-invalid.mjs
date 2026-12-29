export default {
  published: '2026-12-25', updated: '2026-12-29',
  slug: 'why-is-my-json-invalid', h1: 'Why is my JSON invalid? The 8 most common errors',
  title: 'Why Is My JSON Invalid? 8 Common Errors and How to Fix Them',
  description: 'The eight most common reasons JSON fails to parse, with a bad and a fixed example for each. Fix trailing commas, quotes, comments and more.',
  intro: 'JSON looks like JavaScript but is much stricter. Almost every parse error comes from one of the mistakes below.',
  tools: ['json-formatter', 'json-string-escape', 'json-to-csv'],
  sections: [
    ['1. A trailing comma', '<p>JSON does not allow a comma after the last item in an object or list.</p><pre class="res">{"a": 1, "b": 2,}    // invalid\n{"a": 1, "b": 2}     // valid</pre>'],
    ['2. Single quotes', '<p>Strings and keys must use double quotes. Single quotes are valid in JavaScript but not in JSON.</p><pre class="res">{\'name\': \'Asha\'}    // invalid\n{"name": "Asha"}    // valid</pre>'],
    ['3. Unquoted keys', '<p>Every key must be a double-quoted string. This is the most common problem when a JavaScript object is pasted as JSON.</p><pre class="res">{name: "Asha"}      // invalid\n{"name": "Asha"}    // valid</pre>'],
    ['4. Comments', '<p>JSON has no comment syntax. Remove <code>//</code> and <code>/* */</code> comments before parsing. If you need comments in a config file, look at formats that allow them, such as JSONC or YAML.</p>'],
    ['5. Invalid values', '<p>The only values are strings, numbers, <code>true</code>, <code>false</code>, <code>null</code>, objects and lists. <code>undefined</code>, <code>NaN</code> and <code>Infinity</code> are not valid. Use <code>null</code> or a string instead.</p>'],
    ['6. Unescaped characters in strings', '<p>A double quote, a backslash or a line break inside a string must be escaped as <code>\\"</code>, <code>\\\\</code> or <code>\\n</code>. A raw line break inside a string is an error. The JSON string escape tool does this for you.</p>'],
    ['7. Missing commas or brackets', '<p>Each item except the last needs a comma after it, and every <code>{</code> or <code>[</code> needs a matching closing bracket. Paste your JSON into a formatter: the error message usually points close to the problem.</p>'],
    ['8. Extra text around the JSON', '<p>A response may contain text before or after the JSON, such as a log prefix, a BOM character, or two JSON documents joined together. A JSON document must be exactly one value with nothing else around it.</p>'],
    ['A quick way to find the problem', '<p>Paste your text into the JSON formatter and read the error message. Fix the first error, then try again, because later errors are often caused by the first one.</p>'],
  ],
};
