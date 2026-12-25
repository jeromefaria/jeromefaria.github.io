import valueParser from 'postcss-value-parser';
import stylelint from 'stylelint';

const ruleName = 'local/color-literals';

const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: value =>
    `Raw color literal "${value}": reference a token ($variable or var(--custom-property)) instead. Add new tokens in _variables.scss or _base.scss.`,
});

const targetProperties = new Set(['color', 'background', 'background-color', 'border-color', 'fill', 'stroke', 'box-shadow']);

const colorFunctions = new Set(['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color']);

const isHexLiteral = node => node.type === 'word' && /^#[0-9a-fA-F]{3,8}$/.test(node.value);

const referencesVariable = nodes =>
  nodes.some(
    node =>
      (node.type === 'word' && node.value.startsWith('$')) ||
      (node.type === 'function' && node.value.toLowerCase() === 'var') ||
      (node.type === 'function' && referencesVariable(node.nodes)),
  );

export const findLiteral = value => {
  let literal = null;

  valueParser(value).walk(node => {
    if (literal) return false;

    if (isHexLiteral(node)) {
      literal = node.value;
      return false;
    }

    if (node.type === 'function' && colorFunctions.has(node.value.toLowerCase())) {
      if (!referencesVariable(node.nodes)) literal = valueParser.stringify(node);

      return false;
    }

    return undefined;
  });

  return literal;
};

const ruleFunction = primary => (root, result) => {
  if (!primary) return;

  root.walkDecls(decl => {
    if (!targetProperties.has(decl.prop.toLowerCase())) return;

    const literal = findLiteral(decl.value);
    if (!literal) return;

    stylelint.utils.report({ message: messages.rejected(literal), node: decl, result, ruleName, word: literal });
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);
