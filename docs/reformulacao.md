# Reformulação do site: registro

Documento de trabalho: o que mudou, por quê, e os defeitos encontrados no caminho.
O sistema visual está em [`DESIGN.md`](../DESIGN.md). O que ainda falta está no fim deste arquivo.

---

## 1. Imagens

O `public/` era um export de WordPress: `wp-content/uploads/2023/05/…`, com data no caminho e
nomes opacos (`26b.png`, `unnamed.png`, `636d05f915b737ba8d7c224a_afya-vest…`).

**Estrutura nova**, por função e não por data:

```
public/images/
  brand/logo.png
  team/glaucia.jpg, glaucia-retrato.jpg
  backgrounds/sobre.jpg, areas.jpg, contato.jpg
  areas/familia, medidas-protetivas, divorcio, sucessoes, contratos, trabalhista, administrativo
  depoimentos/sergio-carvalho, bruno-lima, samuel-bombilio
```

**Resultado: 21 MB → 1,1 MB.** O ganho veio de três frentes:

| Item | Antes | Depois |
|---|---|---|
| `Sergio-Profile.png` (avatar de 40×40) | 11 MB, 3218×2740 | 4 KB, 160×160 |
| Foto nova da Gláucia | 10 MB, 4000×6000 | 138 KB, 1600×2400 |
| `26b.png` (foto salva em PNG) | 649 KB | 53 KB em JPEG |

Também foram removidas as variantes de resize do WordPress (`-300x212`, `-768x542`, `-1024x341`),
que o `<Image>` do Next regenera sozinho, e os SVGs padrão do boilerplate.

O original de 10 MB da foto foi movido para `assets/originais/`, **fora do `public/`**, para não ser
servido. O recorte fechado `glaucia-retrato.jpg` foi gerado a partir dele.

Os 8 `<img>` crus viraram `<Image>` com `width`, `height` e `sizes`, então passam pelo otimizador.

---

## 2. Estrutura da landing

O `app/page.tsx` tinha 365 linhas com tudo dentro. Hoje tem 19 e é só composição.

**A narrativa mudou.** A página abria com slogan (*"Nós nos importamos!"*) e emendava em
*"Você Veio ao Lugar Certo"*: duas afirmações que não dizem o que ela faz nem para quem.

O eixo novo é: **você não precisa entender de direito, precisa saber qual é o próximo passo.**

| Antes | Depois |
|---|---|
| Slogan genérico | Hero de posicionamento |
| 5 cartões idênticos de ícone | *Por onde você está passando?*, com 6 situações na voz do visitante |
| *"Você Veio ao Lugar Certo"* | *Quem vai cuidar do seu caso* |
| Bloco 01/02/03 de razões | *O que acontece depois que você manda a mensagem* |
| Grade de 3 colunas sobre fundo fixo | Depoimentos com um destaque e três de apoio |
| Faixa só com telefone | Contato com endereço, horário e o que levar |

A ideia estruturante veio da **Orienta**: segmentar por situação de vida, não por nome técnico de
área. Quem chega em crise não sabe se o problema dele se chama "dissolução de união estável".
Cada linha abre o WhatsApp com o assunto preenchido.

Referências estudadas: [Vernalha Pereira](https://vernalhapereira.com.br/) (autoridade por conteúdo),
[Pinheiro Neto](https://www.pinheironeto.com.br/) (autoridade por história e escala) e
[Orienta](https://www.orientaed.com.br/) (segmentação por público).

---

## 3. Achados

Defeitos reais encontrados durante o trabalho, em ordem de gravidade.

### 3.1 O formulário de contato era falso

`app/contato/page.tsx` tinha um formulário completo cujo `handleSubmit` fazia:

```js
console.log("Form submitted:", formData);
alert("Mensagem enviada com sucesso!");
```

Não havia backend, endpoint nem serviço de e-mail. **Alguém em crise preenchia, era informado de que
deu certo, e a mensagem não chegava a lugar nenhum.** Isso já estava no ar.

Substituído por um formulário que monta a mensagem e abre o WhatsApp com ela escrita. Funciona sem
backend e não promete o que não cumpre. Se um dia houver envio por e-mail, troca-se só o submit.

### 3.2 Animação apagava 40% da página

A revelação por rolagem usava `animation-timeline: view()` com `fill: both` e `opacity: 0` no
keyframe inicial. Tudo que ainda não entrou no range fica na fase *before*, ou seja, em opacidade
zero. Em screenshot, impressão, leitor headless e aba em segundo plano, títulos e a coluna inteira
da foto **não renderizavam**.

Só apareceu porque a página foi capturada e olhada. Corrigido para animar apenas deslocamento:
o pior caso passou a ser um texto 18px fora do lugar.

### 3.3 Número de WhatsApp errado

`app/contato/page.tsx` usava `phone=554195719206`, um dígito a menos que o correto
`5541995719206`. **Todos os links de WhatsApp daquela página estavam quebrados.**
Agora tudo vem de `lib/site.ts`.

### 3.4 Três imagens referenciadas não existiam

`Nadia-e-Glaucia-…jpg` (usada duas vezes na home) e as duas fotos de `/sobre` tinham sido apagadas
mas continuavam referenciadas. A home tinha dois espaços de foto quebrados.

### 3.5 Contraste reprovando

| Combinação | Razão | Onde |
|---|---|---|
| Branco sobre rosa vivo | **2,71:1** | Botão "Solicitar Reunião" do header |
| Branco sobre verde WhatsApp `#25D366` | **1,98:1** | Todos os CTAs verdes |
| Rosa vivo sobre branco | **2,71:1** | Textos de acento nas páginas internas |

Resolvido com texto ameixa sobre o rosa (6,92:1), verde escurecido para `#0a6b33` (6,64:1) e
rosa tinta `#a81e52` para texto sobre claro (6,49:1).

### 3.6 Transbordo horizontal no iPad retrato

A navegação desktop aparecia a partir de 768px, mas logo mais links mais botão somavam 797px numa
viewport de 768px. Breakpoint movido para `lg` (1024px).

### 3.7 Links e dados inconsistentes

- Instagram do rodapé apontava para `href="#"`.
- Horário divergia entre páginas: 9h às 17h no contato, 9h às 18h no rodapé. **Ainda precisa de
  confirmação.**
- Endereço, telefone e WhatsApp estavam repetidos em cinco arquivos. Centralizados em `lib/site.ts`.
- Rodapé e seção de contato repetiam endereço, telefone e horário a 200px de distância.

### 3.8 Depoimentos no plural

Os seis depoimentos herdados falam de **duas** advogadas ("as Dras.", "ambas", "elas", "atenciosas").
Com a saída da Nádia, nenhum funciona no singular. Não foram editados: são palavras de clientes
reais. A seção passou a se chamar *"O que dizem sobre o escritório"*, o que mantém o plural
verdadeiro, já que o escritório é *Miranda Advogadas Associadas*.

**Isto continua pendente de decisão.**

---

## 4. Arquitetura

```
app/
  page.tsx                    composição da home (19 linhas)
  sobre/ area-de-atuacao/ contato/
components/
  home/       Hero, Situacoes, QuemE, ComoFunciona, Depoimentos, Contato
  ui/         BotaoWhatsApp, BotaoFlutuante, WhatsAppIcon, PaginaHero
  Header.tsx  Footer.tsx
lib/
  site.ts                     endereço, telefone, e-mail, horário, links de WhatsApp
  content/
    situacoes.ts              as 6 situações da home
    processo.ts               os 4 passos
    areas.ts                  texto jurídico das áreas (preservado do site original)
    credenciais.ts            OAB, formação, associações
    depoimentos.ts            depoimentos com marcação de plural
```

**Regra:** conteúdo mora em `lib/content/`, nunca dentro do componente. O texto jurídico de
`areas.ts` foi **preservado na íntegra** do site original; só foram corrigidos erros de digitação
evidentes (`atendê-lós`, `entres os herdeiros`, `PPP's`).

---

## 5. Verificação

Executado a cada rodada:

- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- Contraste de toda a paleta por script, antes de escrever componente
- Transbordo horizontal nas 4 páginas em 360, 390, 768, 1024 e 1440
- Botão flutuante nos 3 estados de rolagem, em mobile e desktop
- Formulário de contato ponta a ponta, conferindo a URL gerada
- Screenshots reais em cada rodada: **foi assim que o bug 3.2 apareceu**

---

## 6. Pendências

| O quê | Onde |
|---|---|
| Número da OAB/PR | `lib/content/credenciais.ts` |
| Associações (IBDFAM?) | `lib/content/credenciais.ts`, remover a linha se não houver |
| Horário correto: 17h ou 18h? | `lib/site.ts` |
| Decisão sobre os depoimentos no plural | `lib/content/depoimentos.ts` |
| Imagem de fundo do hero antiga tinha 670×450 | resolvido: hoje o hero usa a foto da Gláucia |
| Instagram, se houver perfil | removido do rodapé por estar morto |

### Observação sobre as credenciais

A pós-graduação é em **Direito Empresarial**, enquanto o site inteiro posiciona a Gláucia como
especialista em **Direito de Família**. É verdadeiro e comum, mas quem lê a tabela logo abaixo do
texto sobre direito de família pode estranhar a distância. Filiação ao IBDFAM, se existir, resolve
sozinha: é o selo que sustenta a especialidade.
