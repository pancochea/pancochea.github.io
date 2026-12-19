import {cpSync,existsSync} from "node:fs"
if(!existsSync('../_blog/package.json')) throw Error("Run inside _blog")
cpSync('dist','..',{recursive:true})
