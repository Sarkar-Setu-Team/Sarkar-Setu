type OperatorFn = (profileValue: unknown, ruleValue: unknown) => boolean;

export const conditionOperators: Record<string, OperatorFn> = {
  equals: (a, b) => a === b,
  not_equals: (a, b) => a !== b,
  greater_than: (a, b) => Number(a) > Number(b),
  greater_than_equals: (a, b) => Number(a) >= Number(b),
  less_than: (a, b) => Number(a) < Number(b),
  less_than_equals: (a, b) => Number(a) <= Number(b),
  in: (a, b) => Array.isArray(b) && b.includes(a),
  not_in: (a, b) => Array.isArray(b) && !b.includes(a),
};