const TEXT_OR_CODE = /<(script|style)\b[\s\S]*?<\/\1>|>[^<]+</g;
const SINGLE_LETTER_WORD = /(?<![^\s(„>])([KSVZOUAI])\s+(?=\S)/gi;

/** Nahradí mezeru za jednopísmennou předložkou či spojkou pevnou mezerou, aby nezůstala na konci řádku. */
export function bindSingleLetterWords(html: string): string {
  return html.replace(TEXT_OR_CODE, (match, codeTag?: string) =>
    codeTag ? match : match.replace(SINGLE_LETTER_WORD, '$1\u00a0'),
  );
}
