// Diz se o clique foi no card em si, e não em um link, botão ou texto sendo selecionado
export function cliqueNoCard(evento: MouseEvent): boolean {
  const alvo = evento.target
  if (alvo instanceof Element && alvo.closest('a, button')) return false
  return !globalThis.getSelection()?.toString()
}
