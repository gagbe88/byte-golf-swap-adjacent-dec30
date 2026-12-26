f=require('fs'),[n]=f.readdirSync(d='/input/'),s=f.readFileSync(d+n)+''
f.mkdirSync('/output',{recursive:!0})
f.writeFileSync('/output/'+n+'.out',(s&&s.replace(/\n?$/,'\n')).replace(/([^\n])([^\n])/gu,'$2$1'))