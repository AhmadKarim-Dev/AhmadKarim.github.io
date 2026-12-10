# Custom effects

Put `.astro` components here for one-off effects (an animated header, a shader background, an interactive demo).

A system or article uses one by naming it in its front matter:

```yaml
customHero: MyEffect   # → src/components/custom/MyEffect.astro
```

It is drawn at the top of that page, above the video or the article title. Nothing else needs to change.

In `.mdx` articles you can also import any component directly inside the text.
