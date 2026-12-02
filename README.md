# @aliens-syndicate/utilities

> **Pacote opcional do [Aliens Framework](https://github.com/AliensSyndicate/aliens-syndicate-framework-core).** Classes utilitárias: escreva `.style` com nomes do Tailwind CSS, como `flex gap-4 md:flex-row`.

| | |
|---|---|
| **Pacote npm** | [`@aliens-syndicate/utilities`](https://www.npmjs.com/package/@aliens-syndicate/utilities) |
| **Repositório** | [`aliens-syndicate-framework-utilities`](https://github.com/AliensSyndicate/aliens-syndicate-framework-utilities) |
| **Versão** | 0.1.1 |
| **Licença** | MIT (arquivo [LICENSE](LICENSE)) |
| **Requer** | Node.js >=22.13 e um projeto Aliens |
| **Depende de** | nenhum outro pacote do escopo |
| **Compatível com o Core** | `@aliens-syndicate/core` >=0.2.0 (a faixa é revisada a cada release) |

## Instalação opcional

O Core **não** instala este pacote. Num projeto Aliens, use o CLI (que escreve a linha no `.config` e instala):

```sh
aliens add utilities
```

Ou instale sozinho:

```sh
npm install @aliens-syndicate/utilities
```

Sobre este repositório: [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [CHANGELOG.md](CHANGELOG.md). A documentação pública navegável fica no site oficial do Framework (repositório [`aliens-syndicate-framework-site`](https://github.com/AliensSyndicate/aliens-syndicate-framework-site)).

Referência da API pública (gerada do código): [docs/api.md](docs/api.md) · exemplo validado na CI: [examples/smoke.mjs](examples/smoke.mjs).

> O restante deste README é a documentação técnica do pacote, mantida junto do código. A tradução para o inglês e a divisão em `docs/` estão previstas e ainda não foram feitas.

---

The utility classes of [Aliens](https://github.com/AliensSyndicate/aliens-syndicate-framework), the AI-era front-end framework.

Aliens reads plain CSS by default: inside a `.style` selector, every line is a `property: value` declaration. This package is optional. A project that installs it and declares it in `.config` can also write lines of utilities, with the same names as Tailwind CSS v4.

## Use it in an Aliens project

```bash
npm install @aliens-syndicate/utilities
```

Declare it in `.config`:

```
utilities:
   from: @aliens-syndicate/utilities
```

Then mix utilities and declarations in any `.style`:

```
Style SiteHeader
   site-header
      sticky top-0 z-5 border-b bg-(--page)/82 backdrop-blur-md
      flex items-center gap-7 max-lg:min-h-14.5
      transition: color .15s, background-color .15s
   nav-item
      text-(--muted) hover:text-(--ink) aria-[current=page]:font-[650]
```

- A line written as `property: value` stays a CSS declaration; any other line lists utilities.
- Variants such as `md:`, `max-lg:`, `hover:` and `dark:` write the `@media` rule or the selector.
- Brackets take any value, as in `w-[1240px]`, and parentheses read a custom property, as in `text-(--muted)`.
- Each `--color-<name>` in the global styles becomes a color, as in `bg-brand`.
- An unknown utility stops the build with the file and the line.

Without the package, a utility line stops the build and tells you to install it. Icon words that read utilities, like `icon add-01 size-4 blue-500`, need it too.

## API

```js
import { resolveUtility, propertyRule, splitSelectors } from '@aliens-syndicate/utilities';

resolveUtility('md:hover:bg-red-500/50');
// { variants: [...], declarations: [['background-color', 'color-mix(...)']], properties: [], keyframes: null, ... }
```

| Export | Description |
| --- | --- |
| `resolveUtility(token, { colors })` | Turns one utility into declarations plus the variants that wrap them, or `{ error }`. `colors` lists the theme color names. |
| `propertyRule(name)` | The `@property` rule of a `--tw-*` helper a utility reads. |
| `splitSelectors(selector)` | Splits a selector list on its top-level commas. |
| `groups`, `variantCatalog`, `describeVariant`, `breakpoints`, `paletteNames`, `shadeSteps`, `registeredDefaults` | The catalog, used to generate the Styles documentation page. |

## License

MIT. The names, scales, palette and variants follow Tailwind CSS (MIT licensed, © Tailwind Labs, Inc.).
