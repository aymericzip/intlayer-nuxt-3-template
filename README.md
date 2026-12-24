# Nuxt 3 + Intlayer template

A Nuxt 3 app in English, French and Spanish, with one URL per language and a language switcher.

[Live demo](https://nuxt-3.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/nuxt-and-vue) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

```sh
git clone https://github.com/aymericzip/intlayer-nuxt-3-template.git my-app
cd my-app
npm install
npm run dev
```

Open <http://localhost:3000>.

## Make it yours

| To                       | Do this                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Change a text            | Edit [`pages/index.content.ts`](./pages/index.content.ts), or any other `*.content` file |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts)                           |
| Translate missing texts  | `npx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill))     |

## Why Intlayer

- Each component keeps its texts in a file beside it, and TypeScript flags a missing or misspelled key.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/nuxt-and-vue)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs
