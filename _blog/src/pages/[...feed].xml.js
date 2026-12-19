import rss from '@astrojs/rss'
import {name,posts,home} from '../posts'
export const getStaticPaths=()=>['es','en'].map(lang=>({params:{feed:home(lang).slice(1)+'rss'},props:{lang}}))
export function GET({site,props:{lang}}){return rss({title:name(lang),description:'Pol Ancochea',site,items:posts.filter(p=>p.lang===lang).map(p=>({title:p.title,link:p.url,description:p.description,pubDate:new Date(p.published??p.date)})),customData:'<language>'+lang+'</language>'})}
