export const masthead={
 es:['Me apetece escribir cosas','para quien le apetezca leerlas'],
 en:['I feel like writing','for anyone who feels like reading']
}
export const name=lang=>masthead[lang].join(' ')
export const home=l=>l==='es'?'/':'/en/'
export const posts=Object.entries(import.meta.glob('./content/*/*.md',{eager:true})).map(([path,m])=>{
 const [, ,lang,file]=path.split('/')
 const slug=file.slice(0,-3)
 return {...m.frontmatter,lang,slug,Content:m.Content,url:home(lang)+slug+'/',minutes:Math.ceil(m.rawContent().split(/\s+/).length/220)}
}).sort((a,b)=>b.date.localeCompare(a.date))
export function date(p){return new Date(p.date).toLocaleDateString(p.lang==='es'?'es-ES':'en-GB',{dateStyle:'long',timeZone:'UTC'})}
