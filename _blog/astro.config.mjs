import {defineConfig} from 'astro/config'
import sitemap from '@astrojs/sitemap'
export default defineConfig({site:'https://pancochea.github.io', build:{assets:'media',inlineStylesheets:'always'},integrations:[sitemap()],vite:{build:{assetsInlineLimit:0}}})
