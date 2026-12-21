// Geradores de exercícios com correção automática.
// Cada gerador recebe (r, nivel) e devolve { q, ans, sol }.
//   ans.type: 'num' (número; aceita fração e vírgula), 'set' (vários números em qualquer ordem),
//             'tuple' (vários números na ordem), 'choice' (opções)
(function () {
  // ---------- utilidades ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const nz = (r, a, b) => { let x; do { x = int(r, a, b); } while (x === 0); return x; };
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const ftex = ([n, d]) => d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  const fstr = ([n, d]) => d === 1 ? String(n) : n + '/' + d;
  const par = x => x < 0 ? '(' + x + ')' : String(x);
  const br = x => String(x).replace('.', '{,}');
  const round = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
  const num = (v, sol, tol) => ({ ans: { type: 'num', value: v, tol }, sol });
  const sgn = (c, first) => (c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = cs => { // [a,b,c] -> ax^2+bx+c
    const pw = ['x^2', 'x', '']; let s = ''; cs.forEach((c, i) => { if (!c) return; const first = !s; s += i === 2 ? (c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ')) + Math.abs(c) : sgn(c, first) + pw[i]; }); return s || '0';
  };

  // ---------- leitura da resposta ----------
  function parseNum(s) {
    s = String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.');
    if (!s) return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split('/').map(Number); return a / b; }
    if (/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return Number(s);
    return NaN;
  }
  function split(s) { return String(s).split(/[;|]|\s+e\s+|\s+ou\s+/).map(t => t.trim().replace(/^[a-z]\s*=\s*/i, '')).filter(Boolean); }
  function close(a, b, tol) { const t = tol ?? 1e-6; return Math.abs(a - b) <= Math.max(t, t * Math.abs(b)); }
  function check(ans, input) {
    if (ans.type === 'choice') return String(input) === String(ans.value);
    if (ans.type === 'num') return close(parseNum(String(input).replace(/^[a-z]\s*=\s*/i, '')), ans.value, ans.tol);
    const xs = split(input).map(parseNum);
    if (xs.length !== ans.value.length || xs.some(isNaN)) return false;
    if (ans.type === 'tuple') return ans.value.every((v, i) => close(xs[i], v, ans.tol));
    const left = xs.slice();
    return ans.value.every(v => { const i = left.findIndex(x => close(x, v, ans.tol)); if (i < 0) return false; left.splice(i, 1); return true; });
  }

  // ---------- geradores: fase 1 ----------
  const G = {
    int_soma(r, l) { const a = nz(r, -10 * l, 10 * l), b = nz(r, -10 * l, 10 * l), op = pick(r, ['+', '-']); const v = op === '+' ? a + b : a - b;
      return { q: `$${a} ${op} ${par(b)}$`, ...num(v, op === '-' ? `Subtrair é somar o oposto: $${a} + ${par(-b)} = ${v}$.` : `$${a} + ${par(b)} = ${v}$.`) }; },
    int_mult(r, l) { if (r() < 0.5) { const a = nz(r, -12, 12), b = nz(r, -12, 12), c = l > 1 ? nz(r, -3, 3) : 1; const v = a * b * c; return { q: `$${par(a)}\\cdot${par(b)}${c !== 1 ? '\\cdot' + par(c) : ''}$`, ...num(v, `Conte os negativos: ${[a, b, c].filter(x => x < 0).length}. ${[a, b, c].filter(x => x < 0).length % 2 ? 'Ímpar, resultado negativo' : 'Par, resultado positivo'}: ${v}.`) }; }
      const b = nz(r, -9, 9), v = nz(r, -12, 12), a = b * v; return { q: `$${par(a)}\\div${par(b)}$`, ...num(v, `Sinais ${a * b > 0 ? 'iguais, positivo' : 'diferentes, negativo'}: ${v}.`) }; },
    expr(r, l) { const a = int(r, 2, 9), b = int(r, 2, 6), c = int(r, 1, 9), d = int(r, 1, 4), e = int(r, 2, 5);
      const forms = [() => [`${a} + ${b}\\cdot(${c + d} - ${d})`, a + b * c], () => [`${a * e} \\div ${e} - ${b}\\cdot ${d}`, a - b * d], () => [`(${a} - ${b + a})^2 + ${c}\\cdot ${d}`, b * b + c * d], () => [`${c} - [${a} + ${b}\\cdot(${d} - ${e})]`, c - (a + b * (d - e))]];
      const [q, v] = pick(r, forms.slice(0, l + 1))(); return { q: `Calcule $${q}$`, ...num(v, `Parênteses, depois potências, depois × e ÷, por fim + e −. Resultado: ${v}.`) }; },
    divis(r) { const d = pick(r, [2, 3, 4, 5, 6, 9, 10]); let n = int(r, 100, 9999); if (r() < 0.5) n -= n % d; const y = n % d === 0;
      return { q: `$${n}$ é divisível por $${d}$?`, ans: { type: 'choice', value: y ? 's' : 'n', options: [['s', 'Sim'], ['n', 'Não']] }, sol: `${n} ÷ ${d} deixa resto ${n % d}, então ${y ? 'é' : 'não é'} divisível.` }; },
    primo(r) { const n = int(r, 20, 150); const isP = k => { if (k < 2) return false; for (let i = 2; i * i <= k; i++) if (k % i === 0) return false; return true; }; let d = 0; for (let i = 2; i * i <= n; i++) if (n % i === 0) { d = i; break; }
      return { q: `$${n}$ é primo?`, ans: { type: 'choice', value: isP(n) ? 's' : 'n', options: [['s', 'Sim'], ['n', 'Não']] }, sol: isP(n) ? `Nenhum primo até $\\sqrt{${n}}$ divide ${n}.` : `${n} = ${d} × ${n / d}.` }; },
    fator(r) { const ps = [2, 3, 5, 7, 11]; let n = 1; const used = []; for (let i = 0; i < int(r, 3, 5); i++) { const p = pick(r, ps.slice(0, 4)); n *= p; used.push(p); } const big = Math.max(...used); used.sort((a, b) => a - b);
      return { q: `Qual o maior fator primo de $${n}$?`, ...num(big, `$${n} = ${used.join('\\cdot')}$. O maior é ${big}.`) }; },
    mmc(r) { const a = int(r, 2, 12) * pick(r, [1, 2, 3]), b = int(r, 2, 12) * pick(r, [1, 2, 5]); return { q: `MMC($${a}$, $${b}$)`, ...num(lcm(a, b), `MDC = ${gcd(a, b)}, então MMC = ${a}·${b}/${gcd(a, b)} = ${lcm(a, b)}.`) }; },
    mdc(r) { const g = int(r, 2, 15), a = g * int(r, 1, 9), b = g * int(r, 1, 9); return { q: `MDC($${a}$, $${b}$)`, ...num(gcd(a, b), `O maior número que divide ${a} e ${b} é ${gcd(a, b)}.`) }; },
    frac_simpl(r) { const g = int(r, 2, 9), n = int(r, 1, 12), d = int(r, n + 1, 15); const f = fr(n, d); return { q: `Simplifique $\\frac{${n * g}}{${d * g}}$ (responda como a/b)`, ...num(f[0] / f[1], `Divida em cima e embaixo pelo MDC (${gcd(n * g, d * g)}): $${ftex(f)}$.`) }; },
    frac_soma(r, l) { const a = int(r, 1, 7), b = int(r, 2, 9), c = int(r, 1, 7), d = int(r, 2, 9), s = pick(r, l > 1 ? [1, -1] : [1]); const f = fr(a * d + s * c * b, b * d); const m = lcm(b, d);
      return { q: `$\\frac{${a}}{${b}} ${s > 0 ? '+' : '-'} \\frac{${c}}{${d}}$`, ...num(f[0] / f[1], `MMC(${b}, ${d}) = ${m}: $\\frac{${a * m / b}}{${m}} ${s > 0 ? '+' : '-'} \\frac{${c * m / d}}{${m}} = ${ftex(f)}$.`) }; },
    frac_mult(r) { const a = int(r, 1, 9), b = int(r, 2, 9), c = int(r, 1, 9), d = int(r, 2, 9), div = r() < 0.5; const f = div ? fr(a * d, b * c) : fr(a * c, b * d);
      return { q: `$\\frac{${a}}{${b}} ${div ? '\\div' : '\\cdot'} \\frac{${c}}{${d}}$`, ...num(f[0] / f[1], div ? `Multiplique pelo inverso: $\\frac{${a}}{${b}}\\cdot\\frac{${d}}{${c}} = ${ftex(f)}$.` : `Em cima × em cima, embaixo × embaixo: $${ftex(f)}$.`) }; },
    frac_de(r) { const d = pick(r, [3, 4, 5, 6, 8]), n = int(r, 1, d - 1), k = int(r, 2, 20) * d; return { q: `Quanto é $\\frac{${n}}{${d}}$ de $${k}$?`, ...num(n * k / d, `${k} ÷ ${d} = ${k / d}; vezes ${n} = ${n * k / d}.`) }; },
    // ---------- semana 3 ----------
    dec_ops(r) { const a = int(r, 1, 99) / 10, b = int(r, 1, 99) / 100, op = pick(r, ['+', '-', '\\cdot']); const v = round(op === '+' ? a + b : op === '-' ? a - b : a * b, 4);
      return { q: `$${br(a)} ${op} ${br(b)}$`, ...num(v, op === '\\cdot' ? `Multiplique sem vírgula e conte as casas: ${br(v)}.` : `Alinhe as vírgulas: ${br(v)}.`) }; },
    frac_to_dec(r) { const d = pick(r, [2, 4, 5, 8, 20, 25]), n = int(r, 1, d - 1); return { q: `Escreva $\\frac{${n}}{${d}}$ como decimal`, ...num(n / d, `${n} ÷ ${d} = ${br(n / d)}.`) }; },
    dizima(r) { const two = r() < 0.5; const p = two ? int(r, 10, 98) : int(r, 1, 8); const f = fr(p, two ? 99 : 9); const rep = two ? String(p).padStart(2, '0') : String(p);
      return { q: `Fração geratriz de $0{,}${rep}${rep}${rep}\\ldots$ (a/b)`, ...num(f[0] / f[1], `Período ${rep} sobre ${two ? '99' : '9'}: $\\frac{${p}}{${two ? 99 : 9}} = ${ftex(f)}$.`) }; },
    pct(r, l) { const t = int(r, 0, l > 1 ? 2 : 1);
      if (t === 0) { const p = pick(r, [5, 10, 12, 15, 20, 25, 30, 40, 75]), n = int(r, 2, 40) * 20; return { q: `Quanto é $${p}\\%$ de $${n}$?`, ...num(p * n / 100, `${p}/100 × ${n} = ${p * n / 100}.`) }; }
      if (t === 1) { const p = pick(r, [10, 20, 25, 30]), n = int(r, 2, 30) * 10, up = r() < 0.5; const v = round(n * (1 + (up ? p : -p) / 100)); return { q: `Um preço de R$ ${n} ${up ? 'sobe' : 'cai'} $${p}\\%$. Qual o novo preço?`, ...num(v, `Multiplique por ${br(1 + (up ? p : -p) / 100)}: ${br(v)}.`) }; }
      const a = pick(r, [10, 20, 50]), b = pick(r, [10, 20, 25]); const v = round(((1 + a / 100) * (1 - b / 100) - 1) * 100); return { q: `Um valor sobe $${a}\\%$ e depois cai $${b}\\%$. Qual a variação total em %? (use sinal)`, ...num(v, `${br(1 + a / 100)} × ${br(1 - b / 100)} = ${br(round((1 + a / 100) * (1 - b / 100), 4))}, ou seja, ${v}%.`) }; },
    prop(r) { const a = int(r, 2, 9), b = int(r, 2, 9), k = int(r, 2, 8); return { q: `Ache $x$: $\\frac{${a}}{${b}} = \\frac{x}{${b * k}}$`, ...num(a * k, `Meios × extremos: $${b}x = ${a}\\cdot${b * k}$, $x = ${a * k}$.`) }; },
    regra3(r) { const inv = r() < 0.5; const a = int(r, 2, 8), x1 = int(r, 2, 12) * (inv ? 1 : 1), k = pick(r, [2, 3, 4]);
      if (!inv) { const b = a * k; return { q: `${a} kg de café custam R$ ${a * x1 * 5}. Quanto custam ${b} kg?`, ...num(b * x1 * 5, `Direta: mais café, mais caro. ${a}/${b} = ${a * x1 * 5}/x → x = ${b * x1 * 5}.`) }; }
      const w1 = a * k, d1 = int(r, 2, 10) * k, w2 = w1 * 2; return { q: `${w1} operários fazem uma obra em ${d1} dias. Em quantos dias ${w2} operários fazem a mesma obra?`, ...num(d1 / 2, `Inversa: o dobro de operários leva metade do tempo: ${d1 / 2} dias.`) }; },
    // ---------- semana 4 ----------
    pot(r, l) { const t = int(r, 0, l > 1 ? 2 : 1); const b = pick(r, [2, 3, 5, 10]);
      if (t === 0) { const m = int(r, 1, 6), n = int(r, -3, 4); const e = m + n; return { q: `$${b}^{${m}}\\cdot ${b}^{${n}} = ${b}^{?}$ (dê o expoente)`, ...num(e, `Mesma base: some os expoentes, ${m} + ${par(n)} = ${e}.`) }; }
      if (t === 1) { const n = int(r, 1, 3); return { q: `Calcule $${b}^{-${n}}$ (a/b)`, ...num(1 / b ** n, `$${b}^{-${n}} = \\frac{1}{${b ** n}}$.`) }; }
      const m = int(r, 2, 4), n = int(r, 2, 3), k = int(r, 1, 5); return { q: `$\\frac{(${b}^{${m}})^{${n}}}{${b}^{${k}}} = ${b}^{?}$`, ...num(m * n - k, `$(${b}^{${m}})^{${n}} = ${b}^{${m * n}}$; dividindo, ${m * n} − ${k} = ${m * n - k}.`) }; },
    raiz(r, l) { if (r() < 0.5 || l === 1) { const a = int(r, 2, 15); const k = pick(r, [2, 3]); const v = a ** k; return k === 2 ? { q: `$\\sqrt{${v}}$`, ...num(a, `$${a}^2 = ${v}$.`) } : { q: `$\\sqrt[3]{${v}}$`, ...num(a, `$${a}^3 = ${v}$.`) }; }
      const a = int(r, 2, 6), b = pick(r, [2, 3, 5, 6, 7]); return { q: `Escreva $\\sqrt{${a * a * b}}$ como $a\\sqrt{b}$. Responda "a; b"`, ans: { type: 'tuple', value: [a, b] }, sol: `$${a * a * b} = ${a}^2\\cdot ${b}$, então $${a}\\sqrt{${b}}$.` }; },
    notcien(r) { const neg = r() < 0.5; const m = int(r, 11, 99) / 10, e = int(r, 2, 7) * (neg ? -1 : 1); const val = neg ? (m * 10 ** e).toFixed(-e + 1).replace('.', ',') : String(Math.round(m * 10 ** e));
      return { q: `$${val.replace(/,/g, '{,}')} = ${br(m)}\\times 10^{?}$`, ...num(e, `A vírgula andou ${Math.abs(e)} casas para a ${neg ? 'direita, expoente negativo' : 'esquerda, expoente positivo'}: ${e}.`) }; },
    racio(r) { const b = pick(r, [2, 3, 5, 6, 7]), k = int(r, 1, 6) * b; return { q: `$\\frac{${k}}{\\sqrt{${b}}} = a\\sqrt{${b}}$. Quanto vale $a$?`, ...num(k / b, `Multiplique por $\\frac{\\sqrt{${b}}}{\\sqrt{${b}}}$: $\\frac{${k}\\sqrt{${b}}}{${b}} = ${k / b}\\sqrt{${b}}$.`) }; },
    // ---------- fase 2 ----------
    valnum(r) { const a = nz(r, -5, 5), b = nz(r, -6, 6), c = int(r, -9, 9), x = nz(r, -4, 4); const v = a * x * x + b * x + c;
      return { q: `Para $x = ${x}$, quanto vale $${poly([a, b, c])}$?`, ...num(v, `$${a}\\cdot${par(x)}^2 + ${par(b)}\\cdot${par(x)} + ${par(c)} = ${v}$.`) }; },
    prodnot(r) { const a = nz(r, -9, 9), t = int(r, 0, 1);
      if (t === 0) return { q: `Expanda $(x ${a < 0 ? '-' : '+'} ${Math.abs(a)})^2 = x^2 + bx + c$. Responda "b; c"`, ans: { type: 'tuple', value: [2 * a, a * a] }, sol: `$x^2 ${a < 0 ? '-' : '+'} ${2 * Math.abs(a)}x + ${a * a}$. Não esqueça o $2ab$.` };
      const k = Math.abs(a); return { q: `$(x + ${k})(x - ${k}) = x^2 - c$. Quanto vale $c$?`, ...num(k * k, `Diferença de quadrados: $x^2 - ${k * k}$.`) }; },
    fatora(r) { const p = nz(r, -8, 8), q = nz(r, -8, 8); const b = -(p + q), c = p * q;
      return { q: `$${poly([1, b, c])} = (x - p)(x - q)$. Dê $p$ e $q$ ("p; q")`, ans: { type: 'set', value: [p, q] }, sol: `Dois números com soma ${p + q} e produto ${c}: ${p} e ${q}.` }; },
    fracalg(r) { const a = nz(r, -6, 6), k = nz(r, 2, 5), x = pick(r, [1, 2, 3, 4, 5].filter(v => v !== -a && v !== a)); const v = k * (x - a);
      return { q: `Simplifique $\\frac{${k}x^2 - ${k * a * a}}{x + ${par(a)}}$ e calcule o valor para $x = ${x}$`, ...num(v, `$\\frac{${k}(x-${par(a)})(x+${par(a)})}{x+${par(a)}} = ${k}(x - ${par(a)})$; para x = ${x}: ${v}.`) }; },
    eq1(r) { const x = nz(r, -10, 12), a = nz(r, 2, 7), c = nz(r, -6, 6); const b = int(r, -15, 15); const lhs = a * x + b, d = lhs - c * x; if (a === c) return G.eq1(r);
      return { q: `Resolva $${poly([0, a, b]) } = ${poly([0, c, d])}$`, ...num(x, `$${a - c}x = ${d - b}$, então $x = ${x}$.`) }; },
    ineq(r) { const a = nz(r, -6, 6), x = int(r, -8, 8), b = int(r, -10, 10); const c = a * x + b; const op = pick(r, ['<', '>']);
      const flip = a < 0; const fop = flip ? (op === '<' ? '>' : '<') : op;
      return { q: `Resolva $${poly([0, a, b])} ${op} ${c}$. Qual é o número da fronteira? (a resposta fica $x ${fop}$ esse número)`, ...num(x, `$${a}x ${op} ${c - b}$. Dividindo por ${a}${flip ? ' (negativo: o sinal inverte)' : ''}: $x ${fop} ${x}$.`) }; },
    sist(r) { const x = nz(r, -6, 8), y = nz(r, -6, 8), a = nz(r, 1, 4), b = nz(r, -4, 4), c = nz(r, 1, 4), d = nz(r, -4, 4); if (a * d - b * c === 0) return G.sist(r);
      return { q: `Resolva: $${poly([0, a, 0]).replace('x', 'x')} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${a * x + b * y}$ e $${c === 1 ? '' : c}x ${d < 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}y = ${c * x + d * y}$. Responda "x; y"`, ans: { type: 'tuple', value: [x, y] }, sol: `Por adição ou substituição: x = ${x}, y = ${y}.` }; },
    eq2(r) { const p = nz(r, -7, 7), q = int(r, -7, 7), a = pick(r, [1, 1, 2]); const B = -a * (p + q), C = a * p * q;
      return { q: `Resolva $${poly([a, B, C])} = 0$. Dê as raízes separadas por ";"${p === q ? ' (raiz dupla: escreva duas vezes)' : ''}`, ans: { type: 'set', value: [p, q] }, sol: `$\\Delta = ${B * B - 4 * a * C}$; raízes ${p} e ${q}.` }; },
    somaprod(r) { const p = nz(r, -9, 9), q = nz(r, -9, 9); const t = r() < 0.5; return { q: `Em $${poly([1, -(p + q), p * q])} = 0$, qual ${t ? 'a soma' : 'o produto'} das raízes?`, ...num(t ? p + q : p * q, t ? `Soma $= -\\frac{b}{a} = ${p + q}$.` : `Produto $= \\frac{c}{a} = ${p * q}$.`) }; },
    eq2inc(r) { if (r() < 0.5) { const k = int(r, 1, 9), a = pick(r, [1, 2, 3]); return { q: `Resolva $${a === 1 ? '' : a}x^2 - ${a * k * k} = 0$ ("x1; x2")`, ans: { type: 'set', value: [k, -k] }, sol: `$x^2 = ${k * k}$, $x = \\pm ${k}$.` }; }
      const a = pick(r, [1, 2, 3]), k = nz(r, -8, 8); return { q: `Resolva $${poly([a, -a * k, 0])} = 0$ ("x1; x2")`, ans: { type: 'set', value: [0, k] }, sol: `Fatorando: $${a === 1 ? '' : a}x(x ${k < 0 ? '+' : '-'} ${Math.abs(k)}) = 0$, então 0 e ${k}.` }; },
    eqfrac(r) { const c = pick(r, [2, 3, 4]), k = nz(r, -5, 6), d = (c - 1) * k, x = c * k;
      return { q: `Resolva $\\frac{x}{x ${d < 0 ? '+' : '-'} ${Math.abs(d)}} = ${c}$`, ...num(x, `$x = ${c}(x ${d < 0 ? '+' : '-'} ${Math.abs(d)})$ → $${c - 1}x = ${c * d}$ → $x = ${x}$ (e $x \\neq ${d}$).`) }; },
    conj(r) { const ab = int(r, 2, 10), a = ab + int(r, 3, 15), b = ab + int(r, 3, 15); return { q: `$n(A) = ${a}$, $n(B) = ${b}$ e $n(A\\cap B) = ${ab}$. Quanto vale $n(A\\cup B)$?`, ...num(a + b - ab, `${a} + ${b} − ${ab} = ${a + b - ab}.`) }; },
    interv(r) { const a = int(r, -8, 3), b = a + int(r, 2, 9), lo = pick(r, ['[', '(']), hi = pick(r, [']', ')']); const cnt = (b - a + 1) - (lo === '(' ? 1 : 0) - (hi === ')' ? 1 : 0);
      return { q: `Quantos números inteiros há em $${lo}${a}, ${b}${hi}$?`, ...num(cnt, `De ${lo === '[' ? a : a + 1} a ${hi === ']' ? b : b - 1}: ${cnt} inteiros.`) }; },
    modulo(r) { const a = nz(r, 1, 3), b = int(r, -6, 6), c = int(r, 1, 10) * a; const x1 = (c - b) / a, x2 = (-c - b) / a;
      return { q: `Resolva $|${a === 1 ? '' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}| = ${c}$ ("x1; x2")`, ans: { type: 'set', value: [x1, x2] }, sol: `$${a}x + ${par(b)} = ${c}$ ou $= -${c}$: x = ${round(x1)} ou x = ${round(x2)}.` }; },
    modineq(r) { const a = int(r, -6, 6), k = int(r, 1, 8); return { q: `$|x ${a < 0 ? '+' : '-'} ${Math.abs(a)}| \\le ${k}$ vale para $m \\le x \\le M$. Dê "m; M"`, ans: { type: 'tuple', value: [a - k, a + k] }, sol: `Distância até ${a} no máximo ${k}: de ${a - k} a ${a + k}.` }; },

    // ---------- Fenômenos Mecânicos (g = 10 m/s²) ----------
    f_conv(r) { const v = int(r, 2, 40) * 9; if (r() < 0.5) return { q: `Converta $${v}$ km/h para m/s`, ...num(v / 3.6, `Divida por 3,6: ${br(round(v / 3.6))} m/s.`, 0.01) }; const s = int(r, 2, 40) * 5; return { q: `Converta $${s}$ m/s para km/h`, ...num(s * 3.6, `Multiplique por 3,6: ${br(round(s * 3.6))} km/h.`, 0.01) }; },
    f_vet(r) { const t = int(r, 0, 2); if (t === 0) { const [a, b, c] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return { q: `Módulo do vetor $(${a}, ${b})$`, ...num(c, `$\\sqrt{${a}^2 + ${b}^2} = ${c}$.`) }; }
      if (t === 1) { const a = [nz(r, -5, 5), nz(r, -5, 5)], b = [nz(r, -5, 5), nz(r, -5, 5)]; const v = a[0] * b[0] + a[1] * b[1]; return { q: `Produto escalar $(${a}) \\cdot (${b})$`, ...num(v, `${a[0]}·${par(b[0])} + ${a[1]}·${par(b[1])} = ${v}.`) }; }
      const F = int(r, 2, 20) * 2, ang = pick(r, [30, 60]); const v = round(F * Math.cos(ang * Math.PI / 180)); return { q: `Uma força de ${F} N faz ${ang}° com a horizontal. Qual a componente horizontal (N)?`, ...num(v, `$F\\cos ${ang}° = ${F}\\cdot ${ang === 60 ? '0{,}5' : '0{,}866'} = ${br(v)}$ N.`, 0.02) }; },
    f_deriv(r) { const a = nz(r, 1, 5), n = int(r, 2, 3), b = int(r, -5, 5), t = int(r, 1, 4); const v = a * n * t ** (n - 1) + b;
      return { q: `$x(t) = ${a === 1 ? '' : a}t^${n} ${b < 0 ? '-' : '+'} ${Math.abs(b)}t$. Quanto vale $v(${t})$ em m/s?`, ...num(v, `$v(t) = ${a * n}t^{${n - 1}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$; em t = ${t}: ${v}.`) }; },
    f_mruv(r) { const t = int(r, 0, 2); const v0 = int(r, 2, 15) * 2, a = int(r, 1, 5), tt = int(r, 2, 8);
      if (t === 0) return { q: `$v_0 = ${v0}$ m/s, $a = ${a}$ m/s². Qual a velocidade em $t = ${tt}$ s?`, ...num(v0 + a * tt, `$v = ${v0} + ${a}\\cdot${tt} = ${v0 + a * tt}$ m/s.`) };
      if (t === 1) return { q: `Partindo do repouso com $a = ${a}$ m/s², que distância percorre em ${tt} s?`, ...num(a * tt * tt / 2, `$\\frac{a t^2}{2} = \\frac{${a}\\cdot${tt * tt}}{2} = ${br(a * tt * tt / 2)}$ m.`) };
      return { q: `Um carro a ${v0} m/s freia com $a = -${a}$ m/s². Que distância percorre até parar?`, ...num(v0 * v0 / (2 * a), `Torricelli: $0 = ${v0}^2 - 2\\cdot${a}\\cdot d$ → $d = ${br(round(v0 * v0 / (2 * a)))}$ m.`, 0.01) }; },
    f_queda(r) { if (r() < 0.5) { const v0 = int(r, 1, 8) * 5; return { q: `Lançada para cima a ${v0} m/s. Altura máxima (m)?`, ...num(v0 * v0 / 20, `$h = \\frac{v_0^2}{2g} = \\frac{${v0 * v0}}{20} = ${br(v0 * v0 / 20)}$ m.`) }; }
      const t = int(r, 1, 6); return { q: `Solto do repouso, cai por ${t} s. Que distância caiu (m)?`, ...num(5 * t * t, `$\\frac{g t^2}{2} = 5\\cdot${t * t} = ${5 * t * t}$ m.`) }; },
    f_obliq(r) { const v0 = int(r, 2, 6) * 5, th = pick(r, [15, 30, 45, 60]); const A = round(v0 * v0 * Math.sin(2 * th * Math.PI / 180) / 10, 1);
      return { q: `Alcance com $v_0 = ${v0}$ m/s a ${th}° (m, 1 casa)`, ...num(A, `$A = \\frac{v_0^2\\sin(2\\cdot${th}°)}{g} \\approx ${br(A)}$ m.`, 0.02) }; },
    f_circ(r) { const v = int(r, 2, 20), R = pick(r, [2, 4, 5, 10, 20, 25, 50]); return { q: `Velocidade ${v} m/s em curva de raio ${R} m. Aceleração centrípeta (m/s²)?`, ...num(v * v / R, `$\\frac{v^2}{R} = \\frac{${v * v}}{${R}} = ${br(round(v * v / R))}$.`, 0.01) }; },
    f_newton(r) { const m = int(r, 1, 20), a = int(r, 1, 6); if (r() < 0.5) return { q: `Massa ${m} kg, força resultante ${m * a} N. Aceleração (m/s²)?`, ...num(a, `$a = \\frac{F}{m} = ${a}$ m/s².`) }; const F = int(r, 1, 10) * 10, f = int(r, 1, F / 10) * 5; return { q: `Uma caixa de ${m} kg é puxada com ${F} N e o atrito vale ${f} N. Aceleração (m/s²)?`, ...num((F - f) / m, `$a = \\frac{${F} - ${f}}{${m}} = ${br(round((F - f) / m))}$.`, 0.01) }; },
    f_plano(r) { const th = pick(r, [30, 45, 60]), mu = pick(r, [0, 0, 0.1, 0.2]); const a = round(10 * (Math.sin(th * Math.PI / 180) - mu * Math.cos(th * Math.PI / 180)));
      return { q: `Bloco desce plano de ${th}° ${mu ? `com μ = ${br(mu)}` : 'sem atrito'}. Aceleração (m/s²)?`, ...num(a, `$a = g(\\sin\\theta ${mu ? '- \\mu\\cos\\theta' : ''}) \\approx ${br(a)}$.`, 0.02) }; },
    f_circdin(r) { const mu = pick(r, [0.2, 0.4, 0.5, 0.8]), R = pick(r, [5, 10, 20, 45, 80]); const v = round(Math.sqrt(mu * 10 * R)); return { q: `Curva plana, μ = ${br(mu)}, R = ${R} m. Velocidade máxima (m/s)?`, ...num(v, `$v = \\sqrt{\\mu g R} = \\sqrt{${br(mu * 10 * R)}} \\approx ${br(v)}$.`, 0.02) }; },
    f_trab(r) { if (r() < 0.5) { const F = int(r, 2, 20) * 5, d = int(r, 1, 10), th = pick(r, [0, 60, 90]); const W = round(F * d * Math.cos(th * Math.PI / 180)); return { q: `Força de ${F} N, deslocamento ${d} m, ângulo ${th}°. Trabalho (J)?`, ...num(W, `$W = Fd\\cos\\theta = ${br(W)}$ J.`, 0.01) }; }
      const k = int(r, 1, 10) * 100, x = int(r, 1, 5) / 10; return { q: `Mola com $k = ${k}$ N/m esticada ${br(x)} m. Trabalho (J)?`, ...num(k * x * x / 2, `$\\frac{kx^2}{2} = ${br(round(k * x * x / 2))}$ J.`, 0.01) }; },
    f_energia(r) { if (r() < 0.5) { const h = pick(r, [0.8, 1.25, 1.8, 5, 20, 45]); return { q: `Solto de ${br(h)} m sem atrito. Velocidade ao chegar ao chão (m/s)?`, ...num(Math.sqrt(20 * h), `$v = \\sqrt{2gh} = ${br(round(Math.sqrt(20 * h)))}$.`, 0.01) }; }
      const v = int(r, 1, 10) * 2; return { q: `Carrinho a ${v} m/s sobe rampa sem atrito. Altura máxima (m)?`, ...num(v * v / 20, `$h = \\frac{v^2}{2g} = ${br(v * v / 20)}$ m.`, 0.01) }; },
    f_momento(r) { const m = pick(r, [0.2, 0.5, 1, 2]), v1 = int(r, 5, 20), v2 = -int(r, 2, 10), dt = pick(r, [0.01, 0.02, 0.05, 0.1]); const F = round(m * (v2 - v1) / dt);
      return { q: `Bola de ${br(m)} kg vai de ${v1} m/s a ${v2} m/s em ${br(dt)} s. Força média (N, com sinal)?`, ...num(F, `$F = \\frac{m\\Delta v}{\\Delta t} = \\frac{${br(m)}\\cdot(${v2} - ${v1})}{${br(dt)}} = ${br(F)}$ N.`, 0.01) }; },
    f_colisao(r) { const m1 = int(r, 1, 10) * 100, m2 = int(r, 1, 10) * 100, v1 = int(r, 2, 15) * 2; const vf = round(m1 * v1 / (m1 + m2));
      return { q: `${m1} kg a ${v1} m/s bate e gruda em ${m2} kg parado. Velocidade final (m/s)?`, ...num(vf, `$v_f = \\frac{${m1}\\cdot${v1}}{${m1 + m2}} = ${br(vf)}$.`, 0.01) }; },
    f_torque(r) { const F = int(r, 2, 20) * 5, d = int(r, 1, 10) / 10, th = pick(r, [90, 30]); const t = round(F * d * Math.sin(th * Math.PI / 180));
      return { q: `Força de ${F} N a ${br(d)} m do eixo, ângulo de ${th}°. Torque (N·m)?`, ...num(t, `$\\tau = rF\\sin\\theta = ${br(t)}$ N·m.`, 0.01) }; },
    f_inercia(r) { const M = int(r, 1, 10), R = int(r, 1, 5) / 10, w = int(r, 2, 20), disc = r() < 0.5; const I = disc ? M * R * R / 2 : M * R * R; const K = round(I * w * w / 2);
      return { q: `${disc ? 'Disco' : 'Anel'} de ${M} kg e raio ${br(R)} m gira a ${w} rad/s. Energia cinética (J)?`, ...num(K, `$I = ${disc ? '\\frac{MR^2}{2}' : 'MR^2'} = ${br(round(I, 4))}$; $K = \\frac{I\\omega^2}{2} = ${br(K)}$ J.`, 0.01) }; },
    f_angular(r) { const I1 = int(r, 2, 10), w1 = int(r, 1, 6), f = pick(r, [2, 4, 5]); const I2 = round(I1 * (f - 1) / f, 2); const w2 = round(I1 * w1 / I2);
      return { q: `Gira a ${w1} rad/s com I = ${I1} kg·m². Sem torque externo, I muda para ${br(I2)}. Nova ω (rad/s)?`, ...num(w2, `$I_1\\omega_1 = I_2\\omega_2$ → $\\omega_2 = \\frac{${I1}\\cdot${w1}}{${br(I2)}} \\approx ${br(w2)}$.`, 0.02) }; },
  };

  function make(genId, seed, level) { const r = rng(seed); const g = G[genId]; if (!g) return null; const e = g(r, level); e.gen = genId; return e; }
  // Lista para uma sessão: aula = 4 fáceis + 4 médias + 2 difíceis; revisão = 12; prova = 15.
  function setFor(session, salt, kind) {
    const gens = session.gens || []; if (!gens.length) return [];
    const plan = kind === 'exam' ? Array(15).fill(0).map((_, i) => 1 + (i % 3)) : kind === 'review' ? Array(12).fill(0).map((_, i) => 1 + (i % 3)) : [1, 1, 1, 1, 2, 2, 2, 2, 3, 3];
    return plan.map((lvl, i) => make(gens[i % gens.length], hash(session.id + '|' + salt + '|' + i), lvl)).filter(Boolean);
  }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  window.EXERCISES = { make, setFor, check, parseNum, GENERATORS: Object.keys(G), hash };
})();
