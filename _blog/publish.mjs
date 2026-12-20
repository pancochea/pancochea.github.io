import {copyFileSync,cpSync,existsSync,readFileSync} from "node:fs"
if(!existsSync('../_blog/package.json')) throw Error("Run inside _blog")

// Keep Astro's existing sitemap URLs working for crawlers that already use them.
// Expose the URL set directly until Astro splits it into multiple files.
const index = 'dist/sitemap-index.xml'
const entries = readFileSync(index,'utf8').match(/<sitemap>/g) ?? []
if (!entries.length) throw Error('Empty sitemap index')
copyFileSync(entries.length === 1 ? 'dist/sitemap-0.xml' : index, 'dist/sitemap.xml')
cpSync('dist','..',{recursive:true})
