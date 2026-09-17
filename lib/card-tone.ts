/** 카테고리마다 같은 색이 나오도록 문자열에서 색 번호(0~4)를 만든다. */
export function cardTone(value: string): number {
  let sum = 0;
  for (const char of value) sum += char.codePointAt(0) ?? 0;
  return sum % 5;
}
