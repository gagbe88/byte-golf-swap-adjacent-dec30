f=require('fs'),[n]=f.readdirSync(d='/input/'),o='/output/',s=f.readFileSync(d+n)+''
f.mkdirSync(o,{recursive:!0})
f.writeFileSync(o+n+'.out',(s&&s.replace(/\n?$/,'\n')).replace(/(.)(.)/gu,'$2$1'))