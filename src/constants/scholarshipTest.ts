/**
 * Isolado de content.ts (que importa imagens via Vite) para que a função
 * serverless de /api/scholarship-test.ts também possa importar este arquivo
 * sem arrastar assets que só o bundler do navegador sabe resolver.
 */
export const SCHOLARSHIP_TEST = {
  // Identifica a lista de inscritos no Redis. Só mude ao abrir um novo ciclo;
  // num adiamento, mude apenas a data para preservar os inscritos.
  cycle: '24 de outubro de 2026',
  // Ano do ano letivo que o teste dá acesso (exibido no banner da Home).
  schoolYear: 2027,
  date: '9 de janeiro de 2027',
  time: '8h às 10h',
  location: 'No próprio Instituto Educacional Afonso Mafrense',
  period: '9 de janeiro, das 8h às 10h — no próprio Instituto',
  scope: 'Do Infantil (a partir dos 2 anos) ao Ensino Médio',
};
