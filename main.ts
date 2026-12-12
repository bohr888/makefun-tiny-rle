f=require('fs');[q]=f.globSync('/input/*')
f.writeFileSync(q.replace(/in/g,'out'),`${f.readFileSync(q)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))