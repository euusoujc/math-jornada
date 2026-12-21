// Conteúdo da jornada. Cada sessão tem: vídeo(s) conferidos, ideia central, nota de ciência de dados,
// geradores de exercícios (js/exercises.js) e problemas escritos com resposta.
// Vídeos: só entram em "videos" os que foram conferidos no YouTube (título e canal). Quando não há um
// vídeo exato, a sessão mostra a playlist do curso e um link de busca.
(function () {
  const R = String.raw;
  const F = (id, title) => ({ id, title, ch: 'Professor Ferretto' });

  const PLAYLISTS = {
    ferretto: { list: 'PLTPg64KdGgYgFpOFt2TETLdEuBB4fvxxf', title: 'Matemática Básica (Curso Completo)', ch: 'Professor Ferretto' },
    ferrettoNovo: { list: 'PLTPg64KdGgYhYpS5nXdFgdqEZDOS5lARB', title: 'Matemática Básica, curso novo', ch: 'Professor Ferretto' },
    ferrettoMedio: { list: 'PLTPg64KdGgYivEK9avhUlxsaJhD0TfpxW', title: 'Aulas: ensino médio, ENEM e vestibular', ch: 'Professor Ferretto' },
    uaiFisica: { list: 'PLptGVz3Mchw679BFimyt12FLE0yjoZzlx', title: 'Curso Física 1 / Fundamentos de Mecânica', ch: 'Uai Física' },
    calculo3b1b: { list: 'PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr', title: 'Essence of calculus', ch: '3Blue1Brown' },
    linalg3b1b: { list: 'PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', title: 'Essence of linear algebra', ch: '3Blue1Brown' },
    cibele: { url: 'https://www.youtube.com/@CibeleRussoUSP/playlists', title: 'Estatística e Ciência de Dados (playlists do canal)', ch: 'Cibele Russo · ICMC-USP' },
  };

  const PHASES = [
    { n: 1, name: 'Fundamentos', weeks: [1, 4] },
    { n: 2, name: 'Álgebra', weeks: [5, 8] },
    { n: 3, name: 'Funções e pré-cálculo', weeks: [9, 13] },
    { n: 4, name: 'Geometria analítica', weeks: [14, 16] },
    { n: 5, name: 'Cálculo I', weeks: [17, 22] },
    { n: 6, name: 'Álgebra linear', weeks: [23, 27] },
    { n: 7, name: 'Cálculo para ML', weeks: [28, 30] },
    { n: 8, name: 'Equações diferenciais', weeks: [31, 33] },
    { n: 9, name: 'Probabilidade e estatística', weeks: [34, 39] },
  ];

  // ---------------- Fases 1 e 2: conteúdo completo ----------------
  const M = [
    // Semana 1
    { title: 'Inteiros: somar e subtrair com sinais', videos: [F('e78_5WIssSU', 'ADIÇÃO E SUBTRAÇÃO: Aprenda Matemática do Zero | Aula 1')], search: 'ferretto adição subtração números inteiros',
      idea: R`<p>Pense na reta numérica. Somar um número positivo é andar para a direita; somar um negativo é andar para a esquerda. Subtrair é somar o oposto: $7 - (-3) = 7 + 3 = 10$.</p><p>Sinais iguais: some e mantenha o sinal ($-4 - 5 = -9$). Sinais diferentes: subtraia os tamanhos e fique com o sinal do maior ($-9 + 4 = -5$).</p>`,
      ds: 'Variação de uma métrica (lucro, temperatura, erro de previsão) é sempre uma subtração com sinal: valor novo menos valor antigo.',
      gens: ['int_soma'], problems: [
        { q: 'A temperatura era −3 °C às 6h e subiu 11 °C até o meio-dia. Qual a temperatura ao meio-dia?', a: '8 °C' },
        { q: 'Um saldo de −R$ 120 recebe um depósito de R$ 75. Qual o novo saldo?', a: '−R$ 45' }] },
    { title: 'Regra de sinais na multiplicação e divisão', videos: [], search: 'ferretto regra de sinais multiplicação divisão',
      idea: R`<p>Na multiplicação e na divisão só importa contar os sinais negativos. Sinais iguais dão positivo, sinais diferentes dão negativo: $(-6)\cdot(-2)=12$, $(-6)\div 2=-3$.</p><p>Por que menos com menos dá mais? Multiplicar por $-1$ é "virar para o outro lado" na reta. Virar duas vezes volta ao sentido original.</p><p>Cuidado com potências: $(-2)^2 = 4$, mas $-2^2 = -4$ (a potência vem antes do sinal).</p>`,
      ds: 'Na correlação, o produto de dois desvios negativos vira positivo. É por isso que duas variáveis que caem juntas têm correlação positiva.',
      gens: ['int_mult'], problems: [
        { q: 'Quanto é $(-3)\cdot(-4)\cdot(-1)$?', a: '−12 (três sinais negativos, número ímpar, resultado negativo)' },
        { q: 'Quanto é $(-2)^3$ e $-2^4$?', a: '−8 e −16' }] },
    { title: 'Expressões numéricas e ordem das operações', videos: [F('BhDm2qGy780', 'EXPRESSÕES NUMÉRICAS: Ordem nas Operações | Aula 3')], search: 'ferretto expressões numéricas',
      idea: R`<p>A ordem é sempre: parênteses (de dentro para fora), potências e raízes, multiplicação e divisão (da esquerda para a direita), adição e subtração (da esquerda para a direita).</p><p>Exemplo: $2 + 3\cdot(8 - 5)^2 = 2 + 3\cdot 9 = 2 + 27 = 29$.</p>`,
      ds: 'Fórmulas como a do desvio padrão são expressões longas. Errar a ordem das operações em uma linha de código gera um resultado errado sem nenhuma mensagem de erro.',
      gens: ['expr'], problems: [
        { q: 'Calcule $20 - 4\cdot 3 + 18 \div 6$.', a: '11' },
        { q: 'Calcule $[ 10 - (2 + 3)\cdot 2 ]^2 + 5$.', a: '5' }] },
    { title: 'Múltiplos, divisores e critérios de divisibilidade', videos: [F('nBYcEu3P6EQ', 'Matemática Básica - Aula 6 - Critérios de divisibilidade')], search: 'ferretto critérios de divisibilidade',
      idea: R`<p>$a$ é divisível por $b$ quando a divisão é exata (resto zero). Atalhos: por 2 se termina em par; por 3 se a soma dos algarismos é múltipla de 3; por 5 se termina em 0 ou 5; por 9 se a soma dos algarismos é múltipla de 9; por 10 se termina em 0.</p><p>Exemplo: 4 518 → $4+5+1+8=18$, então é divisível por 3 e por 9.</p>`,
      ds: 'O operador resto (% em Python) usa exatamente essa ideia: separar dados em grupos, pegar uma linha a cada k ou dividir em treino e teste.',
      gens: ['divis'], problems: [{ q: '1 236 é divisível por 6?', a: 'Sim: é par e a soma dos algarismos (12) é múltipla de 3.' }] },
    { title: 'Números primos e fatoração', videos: [F('qYww45PyTEs', 'Matemática Básica - Aula 7 - Números primos'), F('74jrzl0yPlI', 'Matemática Básica - Aula 8 - Fatoração de números inteiros')], search: 'ferretto números primos fatoração',
      idea: R`<p>Primo é o número maior que 1 que só é divisível por 1 e por ele mesmo: 2, 3, 5, 7, 11, 13…</p><p>Todo inteiro maior que 1 se escreve de um único jeito como produto de primos. Divida pelo menor primo possível até chegar em 1: $360 = 2^3\cdot 3^2\cdot 5$.</p><p>Para testar se $n$ é primo, basta tentar os primos até $\sqrt{n}$.</p>`,
      ds: 'A criptografia que protege dados (RSA) depende de ser fácil multiplicar dois primos grandes e muito difícil fatorar o resultado.',
      gens: ['primo', 'fator'], problems: [{ q: 'Fatore 84.', a: '$2^2\cdot 3\cdot 7$' }] },
    { title: 'Revisão da semana 1', review: true },
    // Semana 2
    { title: 'MMC e MDC', videos: [F('QCMUMufcK5M', 'MÚLTIPLOS E MÍNIMO MÚLTIPLO COMUM (MMC) | Aula 22'), F('Cy4gAIEM8Dc', 'Matemática Básica - Aula 12 - Máximo divisor comum - MDC')], search: 'ferretto mmc mdc',
      idea: R`<p>MMC é o menor número que é múltiplo dos dois; MDC é o maior número que divide os dois. Com a fatoração: o MMC pega todos os primos com o <b>maior</b> expoente, o MDC pega os primos comuns com o <b>menor</b> expoente.</p><p>$12 = 2^2\cdot 3$ e $18 = 2\cdot 3^2$ → MMC $= 2^2\cdot 3^2 = 36$, MDC $= 2\cdot 3 = 6$. Vale sempre: MMC × MDC = $12\cdot 18$.</p>`,
      ds: 'MDC aparece quando você quer o maior tamanho de lote que divide dois conjuntos sem sobra; MMC, quando dois ciclos (como coletas de dados) precisam coincidir.',
      gens: ['mmc', 'mdc'], problems: [{ q: 'Dois ônibus saem juntos; um passa a cada 12 min e o outro a cada 20 min. Em quanto tempo saem juntos de novo?', a: '60 min (MMC de 12 e 20)' }] },
    { title: 'Frações: o que são e equivalência', videos: [F('YJyY6A_MOQc', 'FRAÇÕES (Parte 1): Notação de Frações e suas propriedades | Aula 4')], search: 'ferretto frações equivalentes',
      idea: R`<p>$\frac{a}{b}$ quer dizer: divida o inteiro em $b$ partes iguais e pegue $a$ delas. O denominador diz o <b>tamanho</b> do pedaço; o numerador, <b>quantos</b> pedaços.</p><p>Multiplicar ou dividir em cima e embaixo pelo mesmo número não muda o valor: $\frac{2}{3} = \frac{4}{6} = \frac{10}{15}$. Simplificar é dividir pelos dois pelo MDC: $\frac{18}{24} = \frac{3}{4}$.</p>`,
      ds: 'Toda proporção de dados (taxa de conversão, acurácia, probabilidade) é uma fração. 45/60 e 3/4 são o mesmo valor.',
      gens: ['frac_simpl'], problems: [{ q: 'Qual é maior: 5/8 ou 2/3?', a: '2/3 (15/24 contra 16/24)' }] },
    { title: 'Somar e subtrair frações', videos: [F('SgJpB78R7x0', 'FRAÇÕES (Parte 2): Operações Básicas | Aula 5')], search: 'ferretto soma de frações',
      idea: R`<p>Só dá para somar pedaços do mesmo tamanho. Por isso o primeiro passo é deixar os denominadores iguais, usando o MMC.</p><p>$\frac12 + \frac13 = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$. Nunca some os denominadores: $\frac12+\frac13 \neq \frac25$.</p>`,
      ds: 'Probabilidades de eventos que não acontecem juntos se somam: P(A ou B) = P(A) + P(B). É exatamente esta conta.',
      gens: ['frac_soma'], problems: [{ q: 'Uma receita usa 3/4 de xícara de açúcar e 2/3 de xícara de farinha. Quanto dá no total?', a: '17/12 de xícara (1 e 5/12)' }] },
    { title: 'Multiplicar e dividir frações', videos: [F('SgJpB78R7x0', 'FRAÇÕES (Parte 2): Operações Básicas | Aula 5'), F('RbLQCSB4EUY', 'Matemática Básica - Aula 13 - Frações (parte 2)')], search: 'ferretto multiplicação divisão de frações',
      idea: R`<p>Multiplicar é direto: em cima vezes em cima, embaixo vezes embaixo. $\frac23\cdot\frac45 = \frac{8}{15}$. "Dois terços de" significa multiplicar por $\frac23$.</p><p>Dividir é multiplicar pelo inverso: $\frac23 \div \frac45 = \frac23\cdot\frac54 = \frac{10}{12} = \frac56$. Simplifique cruzado antes de multiplicar para fazer contas menores.</p>`,
      ds: 'A regra do produto da probabilidade, P(A e B) = P(A)·P(B|A), é uma multiplicação de frações.',
      gens: ['frac_mult'], problems: [{ q: 'Quanto é 3/5 de 2/3 de 90?', a: '36' }] },
    { title: 'Frações em problemas', videos: [], search: 'ferretto problemas com frações',
      idea: R`<p>Em problemas, "de" vira multiplicação e "o que sobrou" vira $1 - \text{fração}$. Trabalhe sempre com a fração do <b>que sobrou</b>, não do total.</p><p>Exemplo: gastei $\frac13$ do salário e depois $\frac14$ do resto. Sobrou $\frac23\cdot\frac34 = \frac12$ do salário.</p>`,
      ds: 'Funis de conversão funcionam assim: 40% visitam, 25% desses compram. A taxa final é 0,40 × 0,25 = 10%.',
      gens: ['frac_de', 'frac_soma'], problems: [
        { q: 'Uma caixa tem 120 laranjas. 1/4 estragou e 2/3 do resto foram vendidas. Quantas sobraram?', a: '30' },
        { q: 'Andei 2/5 do caminho e ainda faltam 18 km. Qual o tamanho do caminho?', a: '30 km' }] },
    { title: 'Revisão da semana 2', review: true },
    // Semana 3
    { title: 'Números decimais', videos: [F('lA1lVOBTSlQ', 'Matemática Básica - Aula 14 - Números decimais (parte 1)'), F('mKoNPRZ8yn8', 'Matemática Básica - Aula 14 - Números decimais (parte 2)')], search: 'ferretto números decimais',
      idea: R`<p>Decimal é fração com denominador 10, 100, 1000…: $0{,}75 = \frac{75}{100} = \frac34$. Para somar, alinhe as vírgulas. Para multiplicar, ignore a vírgula e depois conte as casas: $0{,}3\cdot0{,}02 = 0{,}006$.</p><p>Para transformar fração em decimal, divida: $\frac38 = 0{,}375$.</p>`,
      ds: 'Computadores guardam decimais em binário, então 0.1 + 0.2 dá 0.30000000000000004 em Python. Por isso comparamos floats com tolerância.',
      gens: ['dec_ops', 'frac_to_dec'], problems: [{ q: 'Escreva 0,125 como fração irredutível.', a: '1/8' }] },
    { title: 'Dízimas periódicas', videos: [F('d9GBEzzCuRg', 'Matemática Básica - Aula 15 - Dízimas periódicas')], search: 'ferretto dízimas periódicas fração geratriz',
      idea: R`<p>Quando a divisão nunca termina mas repete um bloco, temos uma dízima: $\frac13 = 0{,}333\ldots$</p><p>Fração geratriz: se $x = 0{,}\overline{27}$, então $100x = 27{,}\overline{27}$. Subtraindo, $99x = 27$, logo $x = \frac{27}{99} = \frac{3}{11}$. Regra rápida: o período em cima e um 9 para cada algarismo do período embaixo.</p>`,
      ds: 'Mostra que todo número com padrão repetido é racional. Ajuda a entender arredondamento e precisão numérica.',
      gens: ['dizima'], problems: [{ q: 'Qual a fração geratriz de 0,777…?', a: '7/9' }] },
    { title: 'Porcentagem', videos: [F('CERiIwParX4', 'PORCENTAGEM: Teoria e Exemplos | Aula 29')], search: 'ferretto porcentagem',
      idea: R`<p>Porcentagem é fração com denominador 100: $35\% = 0{,}35$. "$p\%$ de $N$" é $\frac{p}{100}\cdot N$.</p><p>Aumentar 20% é multiplicar por $1{,}2$; descontar 20% é multiplicar por $0{,}8$. Aumentos seguidos se multiplicam: $+10\%$ e depois $+10\%$ dá $1{,}1\cdot1{,}1 = 1{,}21$, ou seja, $+21\%$.</p>`,
      ds: 'Variação percentual, taxa de crescimento e métricas como precisão e recall são todas porcentagens. Saber que aumentos se multiplicam evita erros em análises de série temporal.',
      gens: ['pct'], problems: [{ q: 'Um produto subiu 25% e depois caiu 20%. Qual a variação total?', a: '0% (1,25 × 0,8 = 1)' }] },
    { title: 'Razão e proporção', videos: [], search: 'ferretto razão e proporção',
      idea: R`<p>Razão compara duas grandezas por divisão: 3 meninas para 2 meninos é a razão $3:2$. Proporção é a igualdade de duas razões: $\frac{a}{b} = \frac{c}{d}$.</p><p>Propriedade fundamental: o produto dos meios é igual ao dos extremos, $a\cdot d = b\cdot c$. Com isso você acha qualquer termo: $\frac{3}{4} = \frac{x}{20}$ → $x = 15$.</p>`,
      ds: 'Escalas, densidades e taxas por mil habitantes (como no seu trabalho de furto e renda) são razões. Normalizar dados é deixar razões comparáveis.',
      gens: ['prop'], problems: [{ q: 'Num mapa, 2 cm representam 5 km. Quantos km são 7 cm?', a: '17,5 km' }] },
    { title: 'Regra de três simples e composta', videos: [F('buYey1YGJhA', 'REGRA DE TRÊS COMPOSTA: Macete Matador | Aula 27')], search: 'ferretto regra de três simples inversa',
      idea: R`<p>Monte uma tabela com as grandezas em colunas. Se as duas crescem juntas, são diretamente proporcionais e você multiplica cruzado. Se uma cresce e a outra diminui (mais operários, menos dias), são inversamente proporcionais: inverta uma das colunas antes.</p><p>Na composta, compare cada grandeza com a da incógnita, uma por vez, e marque se é direta ou inversa.</p>`,
      ds: 'Estimar quanto tempo um modelo vai treinar com o dobro de dados ou de máquinas é uma regra de três (às vezes inversa).',
      gens: ['regra3'], problems: [{ q: '6 operários fazem um muro em 10 dias. Em quantos dias 4 operários fazem o mesmo muro?', a: '15 dias (inversa)' }] },
    { title: 'Revisão da semana 3', review: true },
    // Semana 4
    { title: 'Potenciação e suas propriedades', videos: [F('vA8j9nqBlBM', 'Matemática Básica - Aula 16 - Potenciação')], search: 'ferretto potenciação propriedades',
      idea: R`<p>$a^n$ é $a$ multiplicado $n$ vezes. As propriedades saem dessa definição:</p><p>$a^m\cdot a^n = a^{m+n}$, $\quad \frac{a^m}{a^n} = a^{m-n}$, $\quad (a^m)^n = a^{mn}$, $\quad a^0 = 1$, $\quad a^{-n} = \frac{1}{a^n}$.</p><p>Por que $a^0=1$? Porque $\frac{a^3}{a^3} = a^{0}$ e qualquer número dividido por ele mesmo dá 1.</p>`,
      ds: 'Crescimento exponencial, juros compostos e a taxa de aprendizado que decai a cada época de treino usam potências.',
      gens: ['pot'], problems: [{ q: 'Simplifique $\frac{2^5\cdot 2^{-2}}{2^3}$.', a: '$2^0 = 1$' }] },
    { title: 'Radiciação', videos: [F('HOc9gSqbJ-8', 'Matemática Básica - Aula 19 - Radiciação (parte 1)')], search: 'ferretto radiciação simplificação de radicais',
      idea: R`<p>$\sqrt[n]{a}$ é o número que, elevado a $n$, dá $a$. Raiz é potência de expoente fracionário: $\sqrt[n]{a^m} = a^{m/n}$.</p><p>Para simplificar, fatore e tire de dentro os pares: $\sqrt{72} = \sqrt{2^2\cdot 2\cdot 3^2} = 2\cdot3\sqrt2 = 6\sqrt2$.</p>`,
      ds: 'Desvio padrão é a raiz da variância, e o erro RMSE é a raiz da média dos erros ao quadrado.',
      gens: ['raiz'], problems: [{ q: 'Calcule $8^{2/3}$.', a: '4' }] },
    { title: 'Potências de 10 e notação científica', videos: [], search: 'ferretto notação científica',
      idea: R`<p>Notação científica escreve qualquer número como $a\times 10^n$, com $1 \le a < 10$. Ande com a vírgula e conte as casas: para a esquerda o expoente sobe, para a direita desce.</p><p>$0{,}00045 = 4{,}5\times10^{-4}$ e $3\,200\,000 = 3{,}2\times10^{6}$. Para multiplicar, multiplique os $a$ e some os expoentes.</p>`,
      ds: 'Valores p como 3e-5 e taxas de aprendizado como 1e-3 aparecem em notação científica em toda saída de modelo.',
      gens: ['notcien'], problems: [{ q: 'Calcule $(2\times10^{3})\cdot(4\times10^{-5})$.', a: '$8\times10^{-2}$' }] },
    { title: 'Racionalização de denominadores', videos: [F('04nnroZrmgg', 'RACIONALIZAÇÃO DE DENOMINADORES: Simplificação de Radical | Aula 8')], search: 'ferretto racionalização',
      idea: R`<p>Racionalizar é tirar a raiz do denominador multiplicando em cima e embaixo pelo mesmo fator. $\frac{6}{\sqrt3} = \frac{6\sqrt3}{3} = 2\sqrt3$.</p><p>Quando o denominador é $a+\sqrt b$, use o conjugado $a-\sqrt b$, porque $(a+\sqrt b)(a-\sqrt b) = a^2 - b$.</p>`,
      ds: 'Normalizar um vetor divide por uma raiz (a norma). A ideia de multiplicar em cima e embaixo pelo mesmo termo aparece em muitas manipulações de fórmulas.',
      gens: ['racio'], problems: [{ q: 'Racionalize $\frac{1}{\sqrt5 - 2}$.', a: '$\sqrt5 + 2$' }] },
    { title: 'Revisão geral da fase 1', review: true, reviewPhase: true },
    { title: 'Miniprova da fase 1', exam: true },
    // Semana 5
    { title: 'Expressões algébricas e valor numérico', videos: [], search: 'ferretto expressões algébricas valor numérico',
      idea: R`<p>Expressão algébrica mistura números e letras que representam números: $3x^2 - 2xy + 5$. Termos semelhantes têm a mesma parte literal e podem ser somados: $3x + 5x = 8x$, mas $3x + 5x^2$ não junta.</p><p>Valor numérico é substituir: para $x=2$, $y=-1$: $3\cdot4 - 2\cdot2\cdot(-1) + 5 = 21$.</p>`,
      ds: 'Uma regressão linear $\hat y = b_0 + b_1x_1 + b_2x_2$ é uma expressão algébrica. Prever é calcular o valor numérico.',
      gens: ['valnum'], problems: [{ q: 'Simplifique $2(3x - 4) - (x - 5)$.', a: '$5x - 3$' }] },
    { title: 'Produtos notáveis', videos: [F('_3YQvVKbqn0', 'PRODUTOS NOTÁVEIS: Principais Casos | Aula 9')], search: 'ferretto produtos notáveis',
      idea: R`<p>Três produtos aparecem tanto que vale decorar (e entender pela área de um quadrado):</p><p>$(a+b)^2 = a^2 + 2ab + b^2$, $\quad(a-b)^2 = a^2 - 2ab + b^2$, $\quad(a+b)(a-b) = a^2 - b^2$.</p><p>O erro clássico é $(a+b)^2 = a^2 + b^2$. Falta o $2ab$: os dois retângulos do desenho.</p>`,
      ds: 'A decomposição do erro quadrático em viés² + variância nasce de expandir um $(a+b)^2$.',
      gens: ['prodnot'], problems: [{ q: 'Calcule $101^2$ de cabeça usando $(100+1)^2$.', a: '10 201' }] },
    { title: 'Fatoração algébrica', videos: [F('3amBZupsIdc', 'FATORAÇÃO DE EXPRESSÕES ALGÉBRICAS: Simplificação de Frações | Aula 10')], search: 'ferretto fatoração algébrica',
      idea: R`<p>Fatorar é o caminho inverso: transformar soma em produto. Casos principais: fator comum ($6x^2 + 9x = 3x(2x+3)$), diferença de quadrados ($x^2 - 25 = (x-5)(x+5)$), trinômio quadrado perfeito ($x^2+6x+9 = (x+3)^2$) e trinômio $x^2 + Sx + P = (x+a)(x+b)$ com $a+b=S$ e $ab=P$.</p>`,
      ds: 'Fatorar revela onde uma expressão zera. Achar os zeros de uma derivada é o passo central da otimização.',
      gens: ['fatora'], problems: [{ q: 'Fatore $x^2 - 7x + 12$.', a: '$(x-3)(x-4)$' }] },
    { title: 'Frações algébricas', videos: [F('3amBZupsIdc', 'FATORAÇÃO DE EXPRESSÕES ALGÉBRICAS: Simplificação de Frações | Aula 10')], search: 'ferretto frações algébricas simplificação',
      idea: R`<p>Frações algébricas seguem as mesmas regras das numéricas. Para simplificar, fatore em cima e embaixo e corte <b>fatores</b>, nunca parcelas: $\frac{x^2-9}{x+3} = \frac{(x-3)(x+3)}{x+3} = x-3$ (para $x \neq -3$).</p><p>Errado: cortar o $x$ em $\frac{x+2}{x}$. O $x$ de cima é parcela, não fator.</p>`,
      ds: 'Funções como a sigmoide $\frac{1}{1+e^{-x}}$ e a softmax são frações. Manipular essas formas é rotina ao derivar funções de perda.',
      gens: ['fracalg'], problems: [{ q: 'Simplifique $\frac{2x^2 + 4x}{x^2 - 4}$.', a: '$\frac{2x}{x-2}$' }] },
    { title: 'Prática mista de álgebra', videos: [], search: 'ferretto exercícios fatoração produtos notáveis',
      idea: R`<p>Hoje é treino: valor numérico, produtos notáveis e fatoração misturados. Antes de cada questão, pergunte qual ferramenta resolve: expandir (produto notável) ou juntar em produto (fatoração)?</p>`,
      ds: 'Reconhecer padrões rapidamente é o que permite ler artigos de ML sem travar em cada linha de álgebra.',
      gens: ['valnum', 'prodnot', 'fatora'], problems: [] },
    { title: 'Revisão da semana 5', review: true },
    // Semana 6
    { title: 'Equações do 1º grau', videos: [F('Tu08PYjt-2Q', 'EQUAÇÃO DO 1º GRAU: Teoria e Interpretação | Aula 14')], search: 'ferretto equação do 1º grau',
      idea: R`<p>Equação é uma balança em equilíbrio: o que você faz de um lado, faz do outro. O objetivo é isolar $x$.</p><p>$3x - 7 = 2x + 5$ → tire $2x$ dos dois lados: $x - 7 = 5$ → some 7: $x = 12$. Confira substituindo: $36-7 = 29 = 24+5$. ✓</p>`,
      ds: 'Prever com uma reta e descobrir "para qual x o modelo prevê y = 100" é resolver uma equação do 1º grau.',
      gens: ['eq1'], problems: [{ q: 'Resolva $\frac{x}{3} + \frac{x}{4} = 14$.', a: 'x = 24' }] },
    { title: 'Problemas com equações do 1º grau', videos: [F('Tu08PYjt-2Q', 'EQUAÇÃO DO 1º GRAU: Teoria e Interpretação | Aula 14')], search: 'ferretto problemas equação 1º grau',
      idea: R`<p>Roteiro: (1) chame de $x$ o que se pede, (2) traduza cada frase em uma expressão, (3) monte a igualdade, (4) resolva, (5) volte ao texto e confira se faz sentido.</p><p>"O dobro de um número mais 7 é 31" → $2x + 7 = 31$ → $x = 12$.</p>`,
      ds: 'Traduzir uma pergunta de negócio em uma conta é a parte mais difícil de análise de dados. É a mesma habilidade.',
      gens: ['eq1'], problems: [
        { q: 'A soma de três números consecutivos é 72. Quais são?', a: '23, 24 e 25' },
        { q: 'Um plano cobra R$ 40 fixos mais R$ 0,50 por minuto. Com quantos minutos a conta dá R$ 95?', a: '110 minutos' }] },
    { title: 'Inequações do 1º grau', videos: [], search: 'ferretto inequação do 1º grau',
      idea: R`<p>Inequação se resolve como equação, com uma única diferença: ao multiplicar ou dividir por número negativo, o sinal da desigualdade <b>inverte</b>.</p><p>$-2x + 4 > 10$ → $-2x > 6$ → $x < -3$. A resposta é um intervalo, não um número.</p>`,
      ds: 'Regras de decisão (classifique como positivo se a pontuação passar de um limiar) são inequações.',
      gens: ['ineq'], problems: [{ q: 'Resolva $3 - 2x \le 11$.', a: '$x \ge -4$' }] },
    { title: 'Sistemas lineares 2×2', videos: [], search: 'ferretto sistemas de equações 1º grau',
      idea: R`<p>Duas equações e duas incógnitas. <b>Adição</b>: multiplique para que uma letra tenha coeficientes opostos e some as equações. <b>Substituição</b>: isole uma letra e troque na outra.</p><p>$x + y = 10$, $x - y = 4$ → somando, $2x = 14$, $x = 7$, $y = 3$. Geometricamente, é o ponto onde duas retas se cruzam.</p>`,
      ds: 'Regressão linear resolve um sistema linear (as equações normais). Na álgebra linear isso vira $A\mathbf{x} = \mathbf{b}$.',
      gens: ['sist'], problems: [{ q: 'Resolva $2x + 3y = 12$ e $x - y = 1$.', a: 'x = 3, y = 2' }] },
    { title: 'Problemas com sistemas', videos: [], search: 'ferretto problemas sistemas lineares',
      idea: R`<p>Quando o problema tem duas quantidades desconhecidas e duas informações, monte um sistema. Ex.: "Em um estacionamento há 30 veículos, entre carros e motos, e 100 rodas." → $c + m = 30$ e $4c + 2m = 100$ → $c = 20$, $m = 10$.</p>`,
      ds: 'Misturas e orçamentos com restrições levam a sistemas, e mais tarde a programação linear.',
      gens: ['sist'], problems: [{ q: 'Paguei R$ 34 em 5 cafés e 3 pães; outro dia paguei R$ 26 em 3 cafés e 4 pães. Quanto custa cada um?', a: 'Café R$ 5 e pão R$ 3' }] },
    { title: 'Revisão da semana 6', review: true },
    // Semana 7
    { title: 'Equação do 2º grau e Bhaskara', videos: [F('toAaUBwitFE', 'EQUAÇÃO DO 2º GRAU (Parte 1): Bhaskara e Soma e Produto | Aula 16')], search: 'ferretto equação do 2º grau bhaskara',
      idea: R`<p>$ax^2 + bx + c = 0$. Calcule $\Delta = b^2 - 4ac$ e depois $x = \frac{-b \pm \sqrt\Delta}{2a}$.</p><p>$\Delta > 0$: duas raízes; $\Delta = 0$: uma raiz; $\Delta < 0$: nenhuma raiz real. A fórmula vem de completar o quadrado (produto notável da semana 5).</p>`,
      ds: 'Funções de perda quadráticas têm um mínimo no vértice da parábola. Entender a parábola é o primeiro passo para entender otimização.',
      gens: ['eq2'], problems: [{ q: 'Resolva $2x^2 - 3x - 2 = 0$.', a: 'x = 2 ou x = −1/2' }] },
    { title: 'Soma e produto das raízes', videos: [F('toAaUBwitFE', 'EQUAÇÃO DO 2º GRAU (Parte 1): Bhaskara e Soma e Produto | Aula 16')], search: 'ferretto soma e produto raízes',
      idea: R`<p>Para $ax^2+bx+c=0$: soma das raízes $= -\frac{b}{a}$ e produto $= \frac{c}{a}$. Com $a=1$ dá para achar de cabeça: $x^2 - 5x + 6 = 0$ → dois números com soma 5 e produto 6 → 2 e 3.</p>`,
      ds: 'Ganhar velocidade aqui economiza tempo em toda conta de cálculo daqui para a frente.',
      gens: ['somaprod', 'eq2'], problems: [{ q: 'Escreva uma equação com raízes 4 e −1.', a: '$x^2 - 3x - 4 = 0$' }] },
    { title: 'Equações incompletas e problemas do 2º grau', videos: [], search: 'ferretto equação do 2º grau incompleta',
      idea: R`<p>Sem o termo $c$: fatore o $x$. $3x^2 - 12x = 0$ → $3x(x-4)=0$ → $x = 0$ ou $x = 4$. Sem o termo $b$: isole $x^2$. $x^2 - 16 = 0$ → $x = \pm4$.</p><p>Em problemas, confira se as duas raízes fazem sentido (uma medida não pode ser negativa).</p>`,
      ds: 'Encontrar quando um objeto lançado toca o chão (aula de física!) é um problema do 2º grau.',
      gens: ['eq2inc'], problems: [{ q: 'Um retângulo tem área 48 m² e um lado 2 m maior que o outro. Quais os lados?', a: '6 m e 8 m' }] },
    { title: 'Equações fracionárias', videos: [], search: 'ferretto equações fracionárias',
      idea: R`<p>Multiplique tudo pelo MMC dos denominadores para sumir com as frações. Depois, descarte as soluções que zeram algum denominador.</p><p>$\frac{1}{x} + \frac{1}{2} = \frac{3}{4}$ → multiplicando por $4x$: $4 + 2x = 3x$ → $x = 4$.</p>`,
      ds: 'Média harmônica (usada no F1-score) é uma fração de frações. Resolver para um termo dela é uma equação fracionária.',
      gens: ['eqfrac'], problems: [{ q: 'Resolva $\frac{x}{x-2} = 3$.', a: 'x = 3' }] },
    { title: 'Prática mista de equações', videos: [], search: 'ferretto exercícios equações',
      idea: R`<p>Treino de equações do 1º e 2º grau e sistemas misturados. Antes de resolver, diga em voz alta qual é o tipo e qual método usar.</p>`,
      ds: 'Diagnosticar o tipo de problema antes de aplicar uma técnica vale para escolher modelos também.',
      gens: ['eq1', 'eq2', 'sist'], problems: [] },
    { title: 'Revisão da semana 7', review: true },
    // Semana 8
    { title: 'Conjuntos e operações', videos: [], search: 'ferretto conjuntos união interseção',
      idea: R`<p>União $A\cup B$: está em A <b>ou</b> em B. Interseção $A\cap B$: está nos dois. Diferença $A - B$: está em A e não em B.</p><p>Contagem: $n(A\cup B) = n(A) + n(B) - n(A\cap B)$. Subtraímos a interseção porque ela foi contada duas vezes. Faça o diagrama de Venn começando pela interseção.</p>`,
      ds: 'Joins em SQL e pandas são operações de conjuntos. Inner join é interseção; outer join é união.',
      gens: ['conj'], problems: [{ q: 'Numa turma, 25 gostam de Python, 18 de R e 7 dos dois. Quantos gostam de pelo menos um?', a: '36' }] },
    { title: 'Conjuntos numéricos e intervalos', videos: [], search: 'ferretto conjuntos numéricos intervalos',
      idea: R`<p>$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$. Naturais, inteiros, racionais (frações) e reais (inclui irracionais como $\sqrt2$ e $\pi$).</p><p>Intervalos: $[2, 5)$ inclui o 2 e não inclui o 5. Colchete fechado = bolinha cheia na reta; aberto = bolinha vazia.</p>`,
      ds: 'Tipos de dados (int, float) e faixas de valores válidos (uma probabilidade vive em [0, 1]) são exatamente isso.',
      gens: ['interv'], problems: [{ q: 'Quantos inteiros há em $(-3, 4]$?', a: '7 (−2 a 4)' }] },
    { title: 'Módulo', videos: [], search: 'ferretto módulo valor absoluto',
      idea: R`<p>$|x|$ é a distância de $x$ até o zero, por isso nunca é negativo: $|-7| = 7$. $|a - b|$ é a distância entre $a$ e $b$ na reta.</p><p>$|x - 3| = 5$ quer dizer "pontos a distância 5 do 3": $x = 8$ ou $x = -2$.</p>`,
      ds: 'O erro absoluto médio (MAE) é a média de $|y - \hat y|$. A regularização L1 (Lasso) soma módulos.',
      gens: ['modulo'], problems: [{ q: 'Resolva $|2x - 1| = 7$.', a: 'x = 4 ou x = −3' }] },
    { title: 'Inequações modulares', videos: [], search: 'ferretto inequação modular',
      idea: R`<p>$|x - a| < r$: pontos a menos de $r$ de $a$, ou seja, $a - r < x < a + r$. $|x - a| > r$: pontos longe, $x < a - r$ ou $x > a + r$.</p><p>$|x - 2| \le 3$ → $-1 \le x \le 5$.</p>`,
      ds: 'Um intervalo de confiança "média ± margem" é uma inequação modular: $|\mu - \bar x| \le$ margem.',
      gens: ['modineq'], problems: [{ q: 'Resolva $|x + 1| < 4$.', a: '$-5 < x < 3$' }] },
    { title: 'Revisão geral da fase 2', review: true, reviewPhase: true },
    { title: 'Miniprova da fase 2', exam: true },
  ];

  // ---------------- Fases 3 a 9: títulos (conteúdo entra antes de você chegar) ----------------
  const LATER = {
    9: ['Conceito de função', 'Domínio e imagem', 'Leitura de gráficos', 'Função afim', 'Função afim: coeficientes e gráfico'],
    10: ['Função quadrática', 'Vértice e máximo/mínimo', 'Estudo do sinal', 'Composição de funções', 'Função inversa'],
    11: ['Função exponencial', 'Equações exponenciais', 'Logaritmo: definição', 'Propriedades dos logaritmos', 'Função logarítmica e escala log'],
    12: ['Trigonometria no triângulo retângulo', 'Radianos e ciclo trigonométrico', 'Seno, cosseno e tangente como funções', 'Identidades trigonométricas', 'Equações trigonométricas'],
    13: ['Progressão aritmética', 'Progressão geométrica', 'Somatório (Σ)', 'Revisão de funções'],
    14: ['Pitágoras e semelhança', 'Áreas de figuras planas', 'Relações métricas', 'Círculo e circunferência', 'Problemas de geometria plana'],
    15: ['Plano cartesiano e distância', 'Ponto médio e alinhamento', 'Equação da reta', 'Inclinação, paralelas e perpendiculares', 'Circunferência'],
    16: ['Elipse, hipérbole e parábola', 'Vetores no plano', 'Operações com vetores', 'Produto escalar no plano'],
    17: ['Limite: ideia intuitiva', 'Limites laterais', 'Propriedades dos limites', 'Limites no infinito', 'Continuidade'],
    18: ['Taxa de variação média', 'Derivada como limite', 'Regras de derivação', 'Derivada do produto e do quociente', 'Reta tangente'],
    19: ['Regra da cadeia', 'Derivadas de exponencial e log', 'Derivadas trigonométricas', 'Derivação implícita', 'Taxas relacionadas'],
    20: ['Crescimento e decrescimento', 'Máximos e mínimos', 'Otimização', 'Concavidade', 'Gradiente descendente em 1 variável'],
    21: ['Antiderivada', 'Integral indefinida', 'Somas de Riemann', 'Integral definida', 'Teorema Fundamental do Cálculo'],
    22: ['Substituição', 'Integração por partes', 'Área entre curvas', 'Aplicações da integral'],
    23: ['Vetores em Rⁿ', 'Operações com vetores', 'Produto escalar e norma', 'Ângulo e similaridade de cosseno', 'Projeção de vetores'],
    24: ['Matrizes e operações', 'Multiplicação de matrizes', 'Sistemas lineares em forma matricial', 'Escalonamento', 'Tipos de solução'],
    25: ['Determinante', 'Matriz inversa', 'Independência linear', 'Base e dimensão', 'Posto'],
    26: ['Transformações lineares', 'Matriz de uma transformação', 'Autovalores', 'Autovetores', 'Diagonalização'],
    27: ['Projeções e ortogonalidade', 'Mínimos quadrados', 'Ideia da SVD', 'PCA'],
    28: ['Funções de várias variáveis', 'Curvas de nível', 'Derivadas parciais', 'Gradiente', 'Derivada direcional'],
    29: ['Regra da cadeia multivariável', 'Grafos computacionais', 'Intuição de backpropagation', 'Jacobiana', 'Hessiana'],
    30: ['Gradiente descendente', 'Taxa de aprendizado', 'Convexidade', 'Multiplicadores de Lagrange (noção)'],
    31: ['O que é uma EDO', 'Equações separáveis', 'Crescimento e decaimento exponencial', 'Modelo logístico', 'Campos de direção'],
    32: ['EDO linear de 1ª ordem', 'Fator integrante', 'Lei de resfriamento de Newton', 'Misturas', 'Circuito RC'],
    33: ['EDO de 2ª ordem homogênea', 'Equação característica', 'Massa-mola', 'Noção de sistemas de EDOs'],
    34: ['Princípio fundamental da contagem', 'Permutação', 'Arranjo', 'Combinação', 'Problemas de contagem'],
    35: ['Espaço amostral e eventos', 'Probabilidade condicional', 'Independência', 'Probabilidade total', 'Teorema de Bayes'],
    36: ['Variável aleatória', 'Esperança', 'Variância', 'Bernoulli e binomial', 'Poisson'],
    37: ['Variáveis contínuas e densidade', 'Uniforme e exponencial', 'Distribuição normal', 'Padronização (escore z)', 'Teorema Central do Limite'],
    38: ['Estatística descritiva', 'Estimadores', 'Intervalo de confiança', 'Testes de hipótese', 'Valor p'],
    39: ['Regressão linear simples', 'Regressão por mínimos quadrados', 'Máxima verossimilhança', 'Projeto final: do dado ao modelo'],
  };

  // ---------------- Aulas da Cibele Russo (ICMC-USP) para a fase 9 ----------------
  // São aulas de disciplina (SME0123 Estatística I e Introdução à Inferência), de 40 min a 1h40. Conferidas uma a uma.
  const CR = (id, title, dur) => ({ id, title, ch: 'Cibele Russo · aula completa de ' + dur });
  const CIBELE = {
    'Espaço amostral e eventos': [CR('cLBNcXACTtA', 'Elementos de probabilidades: espaço amostral e tipos de eventos', '53 min')],
    'Probabilidade condicional': [CR('8dgWFwRKfBI', 'Independência probabilística e probabilidade condicional', '1h39')],
    'Independência': [CR('8dgWFwRKfBI', 'Independência probabilística e probabilidade condicional', '1h39')],
    'Probabilidade total': [CR('8dgWFwRKfBI', 'Independência probabilística e probabilidade condicional', '1h39')],
    'Teorema de Bayes': [CR('_V9DCH4kxrg', 'Revisão de probabilidades e Naive Bayes, com Python', '32 min')],
    'Variável aleatória': [CR('mCfpBV7E7bs', 'Variáveis aleatórias discretas e contínuas', '1h31')],
    'Esperança': [CR('RRE_tL6Bbsg', 'Esperança e variância', '1h32')],
    'Variância': [CR('RRE_tL6Bbsg', 'Esperança e variância', '1h32')],
    'Bernoulli e binomial': [CR('OLsIBjpIbeM', 'Principais modelos probabilísticos discretos', '1h35')],
    'Poisson': [CR('OLsIBjpIbeM', 'Principais modelos probabilísticos discretos', '1h35')],
    'Variáveis contínuas e densidade': [CR('mCfpBV7E7bs', 'Variáveis aleatórias discretas e contínuas', '1h31')],
    'Uniforme e exponencial': [CR('E_rnHN7Zxp4', 'Principais modelos contínuos', '1h35')],
    'Distribuição normal': [CR('NGCnq-a5C0g', 'Distribuição normal e normal padrão', '1h25')],
    'Padronização (escore z)': [CR('NGCnq-a5C0g', 'Distribuição normal e normal padrão', '1h25')],
    'Teorema Central do Limite': [CR('TfdpjGTeux8', 'Teorema do Limite Central e exercícios', '1h40'), CR('FoBRxYQmIZg', 'TCL e teste para a média em Python', '18 min')],
    'Estatística descritiva': [CR('TPnoUvf4Nzo', 'Análise exploratória de dados', '1h48')],
    'Estimadores': [CR('NoyVz6G2odI', 'Estimação pontual: propriedades dos estimadores', '1h19')],
    'Intervalo de confiança': [CR('i2pU3jRBBdQ', 'Intervalos de confiança', '1h21')],
    'Testes de hipótese': [CR('2K3hPwQ3Y68', 'Uma conversa sobre testes de hipóteses', '20 min'), CR('NPEh-FrXLw4', 'Teste t para amostras independentes', '46 min')],
    'Valor p': [CR('2K3hPwQ3Y68', 'Uma conversa sobre testes de hipóteses', '20 min')],
    'Regressão linear simples': [CR('b1YSStbQceI', 'Regressão linear simples', '1h23')],
    'Regressão por mínimos quadrados': [CR('sn9c5_OrKdg', 'Método de mínimos quadrados ordinários', '1h14')],
    'Máxima verossimilhança': [CR('f6lrVTz368A', 'Estimador de máxima verossimilhança', '1h19')],
    'Projeto final: do dado ao modelo': [CR('SLBoivUXncQ', 'Regressão logística e MLGs, teoria e Python', '53 min')],
  };

  // ---------------- Fenômenos Mecânicos (UFABC BCJ0204-15) ----------------
  const FIS = [
    { title: 'Grandezas, unidades e análise dimensional', videos: [{ id: 'Yt-R80zFwjY', title: 'COMO aprender FÍSICA do ZERO! (O básico para estudar física)', ch: 'Universo Narrado' }], search: 'grandezas físicas unidades SI análise dimensional aula',
      idea: R`<p>Toda grandeza física é número + unidade. No SI: metro (m), quilograma (kg), segundo (s). Converter é multiplicar por 1 escrito de um jeito esperto: $72\,\frac{km}{h}\cdot\frac{1000\,m}{1\,km}\cdot\frac{1\,h}{3600\,s} = 20\,m/s$. Atalho: km/h → m/s divide por 3,6.</p><p>Análise dimensional: os dois lados de uma equação precisam ter a mesma unidade. Se não têm, a fórmula está errada.</p>`,
      ds: 'Checar unidades é o "teste de tipo" da física. Em dados, misturar unidades (km e milhas, R$ e US$) quebra análises sem dar erro.',
      gens: ['f_conv'], problems: [{ q: 'Em $x = x_0 + v t$, confira que todos os termos estão em metros.', a: 'v·t = (m/s)·s = m ✓' }] },
    { title: 'Cápsula de matemática: vetores', videos: [], search: 'vetores física componentes soma produto escalar aula',
      idea: R`<p>Vetor tem módulo, direção e sentido. No plano, $\vec v = (v_x, v_y)$ com $v_x = |\vec v|\cos\theta$ e $v_y = |\vec v|\sin\theta$. O módulo é $|\vec v| = \sqrt{v_x^2 + v_y^2}$ (Pitágoras).</p><p>Somar vetores é somar componente a componente. O produto escalar $\vec a\cdot\vec b = a_xb_x + a_yb_y = |\vec a||\vec b|\cos\theta$ mede o quanto eles apontam para o mesmo lado.</p>`,
      ds: 'Toda linha de uma tabela de dados é um vetor. A similaridade de cosseno entre textos é o produto escalar normalizado.',
      gens: ['f_vet'], problems: [{ q: 'Uma força de 10 N faz 60° com a horizontal. Quais as componentes?', a: '$F_x = 5$ N, $F_y \approx 8{,}66$ N' }] },
    { title: 'Cápsula de matemática: derivada como taxa de variação', videos: [], search: 'derivada velocidade instantânea física intuição aula',
      idea: R`<p>Velocidade média é $\frac{\Delta x}{\Delta t}$. Velocidade instantânea é o que acontece com essa razão quando $\Delta t$ fica minúsculo: é a <b>derivada</b> $v = \frac{dx}{dt}$, a inclinação do gráfico $x(t)$.</p><p>Regra que basta por agora: a derivada de $t^n$ é $n t^{n-1}$. Se $x(t) = 5t^2$, então $v(t) = 10t$ e $a(t) = 10$.</p>`,
      ds: 'Derivada é a base do gradiente, que é como redes neurais aprendem.',
      gens: ['f_deriv'], problems: [{ q: 'Se $x(t) = 2t^3 - t$, quanto vale $v(2)$?', a: '$v = 6t^2 - 1$, então $v(2) = 23$ m/s' }] },
    { title: 'Cinemática 1D: MRU e MRUV', videos: [], search: 'MRU MRUV gráficos cinemática aula',
      idea: R`<p>MRU: velocidade constante, $x = x_0 + vt$. MRUV: aceleração constante, $v = v_0 + at$ e $x = x_0 + v_0t + \frac{a t^2}{2}$. Sem tempo: $v^2 = v_0^2 + 2a\Delta x$ (Torricelli).</p><p>No gráfico $v\times t$, a <b>área</b> embaixo da curva é o deslocamento. É a primeira aparição da integral.</p>`,
      ds: 'Integrar uma taxa para obter um total (velocidade → distância, vendas por dia → vendas no mês) é a mesma ideia.',
      gens: ['f_mruv'], problems: [{ q: 'Um carro a 20 m/s freia com a = −4 m/s². Que distância percorre até parar?', a: '50 m' }] },
    { title: 'Queda livre e lançamento vertical', videos: [], search: 'queda livre lançamento vertical aula física',
      idea: R`<p>Perto da Terra, sem resistência do ar, tudo cai com $g \approx 9{,}8\,m/s^2$ (usamos 10 nas contas). É um MRUV com $a = -g$ se o eixo aponta para cima.</p><p>Subida: $v = v_0 - gt$; no topo $v = 0$, então $t_{subida} = \frac{v_0}{g}$ e $h_{max} = \frac{v_0^2}{2g}$.</p>`,
      ds: 'Ajustar uma parábola a pontos medidos de uma queda é um exemplo clássico de regressão.',
      gens: ['f_queda'], problems: [{ q: 'Uma bola é lançada para cima a 30 m/s. Qual a altura máxima (g = 10)?', a: '45 m' }] },
    { title: 'Lançamento oblíquo', videos: [], search: 'lançamento oblíquo alcance altura máxima aula',
      idea: R`<p>Separe o movimento em dois: na horizontal é MRU com $v_x = v_0\cos\theta$; na vertical é lançamento vertical com $v_y = v_0\sin\theta$. O tempo é o mesmo nos dois.</p><p>Alcance (saindo e chegando no mesmo nível): $A = \frac{v_0^2\sin 2\theta}{g}$, máximo em 45°.</p>`,
      ds: 'Decompor um problema em direções independentes é a ideia por trás de bases ortogonais e do PCA.',
      gens: ['f_obliq'], problems: [{ q: 'Com $v_0 = 20$ m/s e 30°, qual o alcance (g = 10)?', a: '≈ 34,6 m' }] },
    { title: 'Movimento circular', videos: [], search: 'movimento circular uniforme aceleração centrípeta aula',
      idea: R`<p>Mesmo com velocidade de módulo constante, quem anda em círculo está acelerando, porque a direção muda. A aceleração aponta para o centro: $a_c = \frac{v^2}{R} = \omega^2 R$.</p><p>Velocidade angular $\omega = \frac{2\pi}{T}$ (rad/s) e $v = \omega R$.</p>`,
      ds: 'Seno e cosseno descrevem posição em um círculo. Codificar hora do dia ou mês como (sen, cos) em features usa essa ideia.',
      gens: ['f_circ'], problems: [{ q: 'Um carro faz uma curva de raio 50 m a 10 m/s. Qual a aceleração centrípeta?', a: '2 m/s²' }] },
    { title: 'Leis de Newton e diagrama de corpo livre', videos: [], search: 'leis de newton diagrama de corpo livre aula',
      idea: R`<p>1ª lei: sem força resultante, a velocidade não muda. 2ª lei: $\vec F_{res} = m\vec a$. 3ª lei: forças vêm em pares de ação e reação, em corpos diferentes.</p><p>Sempre comece desenhando o corpo isolado com todas as forças (peso, normal, tração, atrito), escolha eixos e escreva $\sum F = ma$ em cada eixo.</p>`,
      ds: 'Modelos físicos simples ainda vencem ML quando há poucos dados. Saber escrever o modelo é uma vantagem.',
      gens: ['f_newton'], problems: [{ q: 'Uma caixa de 5 kg é puxada com 20 N num piso sem atrito. Qual a aceleração?', a: '4 m/s²' }] },
    { title: 'Atrito, plano inclinado e polias', videos: [], search: 'plano inclinado atrito polia aula física',
      idea: R`<p>Atrito cinético: $f = \mu N$. No plano inclinado de ângulo $\theta$, decomponha o peso: $P\sin\theta$ ao longo do plano e $P\cos\theta$ contra ele (que é igual à normal).</p><p>Sem atrito, $a = g\sin\theta$. Com atrito, $a = g(\sin\theta - \mu\cos\theta)$ se descer.</p>`,
      ds: 'Decompor uma grandeza em componentes paralela e perpendicular é a projeção vetorial, base de mínimos quadrados.',
      gens: ['f_plano'], problems: [{ q: 'Um bloco desce um plano de 30° sem atrito. Qual a aceleração (g = 10)?', a: '5 m/s²' }] },
    { title: 'Dinâmica do movimento circular', videos: [], search: 'força centrípeta dinâmica movimento circular aula',
      idea: R`<p>Força centrípeta não é uma força nova: é a resultante que aponta para o centro, $F_c = \frac{mv^2}{R}$. Pode ser atrito (carro na curva), tração (corda) ou normal (looping).</p><p>Velocidade máxima numa curva plana com atrito: $\mu m g = \frac{mv^2}{R}$ → $v = \sqrt{\mu g R}$.</p>`,
      ds: 'Aqui o hábito de checar qual força cumpre qual papel treina a leitura cuidadosa de um modelo.',
      gens: ['f_circdin'], problems: [{ q: 'Com μ = 0,5 e R = 20 m, qual a velocidade máxima na curva (g = 10)?', a: '10 m/s' }] },
    { title: 'Trabalho e energia cinética', videos: [], search: 'trabalho energia cinética teorema trabalho energia aula',
      idea: R`<p>Trabalho de uma força constante: $W = \vec F\cdot\vec d = Fd\cos\theta$ (um produto escalar!). Força variável: $W = \int F\,dx$, a área sob o gráfico $F\times x$.</p><p>Teorema trabalho-energia: $W_{total} = \Delta K$, com $K = \frac{mv^2}{2}$.</p>`,
      ds: 'Integral como área acumulada aparece em curvas ROC (área sob a curva, AUC).',
      gens: ['f_trab'], problems: [{ q: 'Uma mola com k = 200 N/m é esticada 0,1 m. Qual o trabalho?', a: '1 J (área do triângulo: k x²/2)' }] },
    { title: 'Energia potencial e conservação', videos: [], search: 'conservação da energia mecânica energia potencial aula',
      idea: R`<p>Energia potencial gravitacional $U = mgh$; elástica $U = \frac{kx^2}{2}$. Sem atrito, a energia mecânica $E = K + U$ se conserva.</p><p>Uma bola solta de 5 m chega ao chão com $v = \sqrt{2gh} = 10$ m/s, sem precisar de tempo nem de aceleração. Potência é $P = \frac{W}{t}$.</p>`,
      ds: 'Grandezas conservadas são ótimas checagens de sanidade, como um total que deveria bater antes e depois de um ETL.',
      gens: ['f_energia'], problems: [{ q: 'Um carrinho a 4 m/s sobe uma rampa sem atrito. Até que altura chega (g = 10)?', a: '0,8 m' }] },
    { title: 'Momento linear e impulso', videos: [], search: 'quantidade de movimento impulso conservação aula',
      idea: R`<p>Momento linear $\vec p = m\vec v$. Impulso $\vec I = \vec F\Delta t = \Delta\vec p$. Sem força externa, o momento total do sistema se conserva.</p><p>Por isso airbags funcionam: mesmo $\Delta p$ com $\Delta t$ maior significa força menor.</p>`,
      ds: 'Na otimização, "momentum" é emprestado daqui: o passo carrega a velocidade dos passos anteriores.',
      gens: ['f_momento'], problems: [{ q: 'Uma bola de 0,5 kg vai de 10 m/s a −6 m/s ao bater numa parede em 0,02 s. Qual a força média?', a: '400 N' }] },
    { title: 'Colisões e centro de massa', videos: [], search: 'colisões elásticas inelásticas centro de massa aula',
      idea: R`<p>Em toda colisão o momento se conserva. Na elástica a energia cinética também se conserva; na perfeitamente inelástica os corpos saem grudados: $m_1v_1 + m_2v_2 = (m_1+m_2)v_f$.</p><p>Centro de massa: $x_{cm} = \frac{\sum m_i x_i}{\sum m_i}$, uma média ponderada.</p>`,
      ds: 'Centro de massa é a média ponderada, a mesma conta dos centroides do k-means.',
      gens: ['f_colisao'], problems: [{ q: 'Um carro de 1000 kg a 20 m/s bate e gruda num de 1500 kg parado. Velocidade final?', a: '8 m/s' }] },
    { title: 'Cinemática da rotação e torque', videos: [], search: 'cinemática rotacional torque aula física',
      idea: R`<p>Rotação tem as mesmas equações do MRUV trocando $x\to\theta$, $v\to\omega$, $a\to\alpha$: $\omega = \omega_0 + \alpha t$.</p><p>Torque é a "força de girar": $\tau = rF\sin\theta$. É o produto vetorial $\vec\tau = \vec r\times\vec F$. Porta abre mais fácil empurrando longe da dobradiça.</p>`,
      ds: 'Rotações em 2D e 3D são transformações lineares, assunto da fase de álgebra linear.',
      gens: ['f_torque'], problems: [{ q: 'Uma força de 30 N é aplicada a 0,5 m do eixo, perpendicular. Qual o torque?', a: '15 N·m' }] },
    { title: 'Momento de inércia e energia de rotação', videos: [], search: 'momento de inércia energia cinética rotação aula',
      idea: R`<p>Momento de inércia $I = \sum m_ir_i^2$ mede a resistência a girar. A 2ª lei vira $\tau = I\alpha$ e a energia cinética de rotação é $K = \frac{I\omega^2}{2}$.</p><p>Exemplos: anel $I = MR^2$; disco $I = \frac{MR^2}{2}$. O disco tem massa mais perto do eixo, então gira mais fácil.</p>`,
      ds: '$\sum m_i r_i^2$ é a mesma forma da variância: soma ponderada de distâncias ao quadrado.',
      gens: ['f_inercia'], problems: [{ q: 'Um disco de 2 kg e raio 0,3 m gira a 10 rad/s. Qual a energia cinética?', a: '4,5 J' }] },
    { title: 'Momento angular e sua conservação', videos: [], search: 'momento angular conservação patinadora aula',
      idea: R`<p>Para uma partícula, $\vec L = \vec r\times\vec p$, com módulo $L = mvr$ quando a velocidade é perpendicular ao raio. Para um corpo rígido, $L = I\omega$.</p><p>Sem torque externo, $L$ se conserva: a patinadora fecha os braços, $I$ diminui e $\omega$ aumenta.</p>`,
      ds: 'Leis de conservação são simetrias. Esse jeito de pensar aparece em modelos que respeitam invariâncias, como redes convolucionais.',
      gens: ['f_angular'], problems: [{ q: 'Uma patinadora gira a 2 rad/s com I = 4 kg·m². Fechando os braços, I vai a 1,6. Nova ω?', a: '5 rad/s' }] },
    { title: 'Simulado de Fenômenos Mecânicos', exam: true },
  ];

  // ---------------- Montagem ----------------
  const sessions = [];
  M.forEach((s, i) => {
    const week = Math.floor(i / 6) + 1;
    const phase = week <= 4 ? 1 : 2;
    sessions.push({ ...s, id: 'm' + String(i + 1).padStart(3, '0'), n: i + 1, track: 'mat', phase, week, playlist: 'ferretto' });
  });
  let n = M.length;
  for (let w = 9; w <= 39; w++) {
    const phase = PHASES.find(p => w >= p.weeks[0] && w <= p.weeks[1]).n;
    const titles = LATER[w].slice();
    const lastOfPhase = PHASES.some(p => p.weeks[1] === w);
    while (titles.length < 5) titles.push('Prática mista');
    const list = titles.map(t => ({ title: t }));
    if (lastOfPhase) { list.length = 4; list.push({ title: 'Revisão geral da fase ' + phase, review: true, reviewPhase: true }); list.push({ title: w === 39 ? 'Prova final' : 'Miniprova da fase ' + phase, exam: true }); }
    else list.push({ title: 'Revisão da semana ' + w, review: true });
    const pl = phase === 5 ? 'calculo3b1b' : phase === 6 ? 'linalg3b1b' : phase === 7 ? 'calculo3b1b' : phase === 9 && w >= 35 ? 'cibele' : 'ferrettoMedio';
    list.forEach(s => { n++; const v = CIBELE[s.title]; sessions.push({ ...s, id: 'm' + String(n).padStart(3, '0'), n, track: 'mat', phase, week: w, playlist: pl, pending: !s.review && !s.exam && !v, search: (v ? 'Cibele Russo ' : '') + s.title + ' aula', ...(v ? { videos: v } : {}) }); });
  }
  FIS.forEach((s, i) => sessions.push({ ...s, id: 'f' + String(i + 1).padStart(2, '0'), n: i + 1, track: 'fis', phase: 'F', week: Math.floor(i / 3) + 1, playlist: 'uaiFisica' }));

  // Revisões e provas herdam os geradores da semana ou da fase.
  sessions.forEach(s => {
    if (!(s.review || s.exam)) return;
    const pool = sessions.filter(o => o.track === s.track && !o.review && !o.exam && o.gens &&
      (s.track === 'fis' || (s.exam || s.reviewPhase ? o.phase === s.phase : o.week === s.week)));
    s.gens = [...new Set(pool.flatMap(o => o.gens))];
    s.covers = pool.map(o => o.title);
    if (!s.gens.length) s.pending = true;
  });

  window.CURRICULUM = { PHASES, PLAYLISTS, sessions, TRACKS: { mat: 'Matemática', fis: 'Fenômenos Mecânicos' } };
})();
