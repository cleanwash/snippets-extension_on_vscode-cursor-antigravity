const vscode = require('vscode');

/**
 * Scans the enclosing class (from its opening `{` down to the cursor) for
 * simple `final Type name;` field declarations and returns their names.
 * Fields with an initializer (`= ...`) are intentionally skipped, since
 * those usually aren't meant to be constructor parameters.
 */
function findFieldsAboveCursor(document, position) {
  const textBeforeCursor = document.getText(
    new vscode.Range(new vscode.Position(0, 0), position)
  );

  // Find the *last* class declaration before the cursor, so nested / later
  // classes in the same file don't confuse it.
  const classRegex = /class\s+(\w+)[^{]*\{/g;
  let match;
  let lastMatch = null;
  while ((match = classRegex.exec(textBeforeCursor)) !== null) {
    lastMatch = match;
  }
  if (!lastMatch) return null;

  const className = lastMatch[1];
  const classBodyText = textBeforeCursor.slice(lastMatch.index + lastMatch[0].length);

  const fieldLineRegex = /^\s*final\s+([^=;]+?)\s+(\w+)\s*;\s*(?:\/\/.*)?$/;
  const fields = [];
  for (const line of classBodyText.split('\n')) {
    const fieldMatch = line.match(fieldLineRegex);
    if (fieldMatch) fields.push(fieldMatch[2]);
  }

  return { className, fields };
}

function buildConstructorText(className, fields) {
  const paramLines = ['super.key,', ...fields.map((f) => `required this.${f},`)];
  return (
    `const ${className}({\n` +
    paramLines.map((l) => `    ${l}`).join('\n') +
    `\n  });`
  );
}

function activate(context) {
  const provider = vscode.languages.registerCompletionItemProvider('dart', {
    provideCompletionItems(document, position) {
      const found = findFieldsAboveCursor(document, position);
      if (!found || found.fields.length === 0) return undefined;

      const { className, fields } = found;
      const constructorText = buildConstructorText(className, fields);

      const item = new vscode.CompletionItem('cons', vscode.CompletionItemKind.Snippet);
      item.insertText = constructorText;
      item.detail = `Generate const ${className}({...}) from ${fields.length} field${
        fields.length > 1 ? 's' : ''
      }`;
      item.documentation = new vscode.MarkdownString('```dart\n' + constructorText + '\n```');
      // Force this suggestion to the top of the list.
      item.sortText = '0';
      return [item];
    },
  });

  context.subscriptions.push(provider);
}

function deactivate() {}

module.exports = { activate, deactivate };
