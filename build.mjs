import {table} from './table.mjs'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
const read=file=>JSON.parse(readFileSync(file,'utf8'))
const p=read('profile.json'), projects=read('projects.json')
const host='https://subachansubedi.github.io'
const paths=[]
const number=i=>String(i+1).padStart(2,'0')
const repo=x=>p.github+'/'+x.repo
const source=(x,f=x.source)=>repo(x)+'/blob/main/'+encodeURI(f)
const url=x=>'/projects/'+x.slug+'/'
const out='<span aria-hidden="true">↗</span>'
const social=`<a href="${p.github}">GitHub ${out}</a><a href="${p.linkedin}">LinkedIn ${out}</a>`
const resume=p.resume?`<a href="/${p.resume}">View résumé ${out}</a>`:''
const logo=`<a class="brand" href="/" aria-label="${p.name} home"><img src="/assets/ss.svg" width="48" height="43" alt=""></a>`
const header=`<a tabindex="0" class="skip" href="#main">Skip to content</a><header>${logo}<nav><a href="/#about">About</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a><a href="/#projects">Projects</a><a class="contact" href="/#contact">Contact ↓</a></nav></header>`
const footer=`<footer id="contact"><div class="tag">Contact</div><h2>Get in touch</h2><a class="email" href="mailto:${p.email}">${p.email} ${out}</a><div class="links">${social}${resume}${p.resume?`<a href="/${p.resume}" download>Download résumé</a>`:''}</div><div class="end"><small>© ${p.name} · ${p.location}</small><a href="#top">Back to top ↑</a></div></footer>`
function page(path,title,desc,body,info){
  const missing=path==='/404.html'
  if(!missing)paths.push(path)
  const file=missing?'404.html':'.'+path+'index.html'
  if(!missing)mkdirSync('.'+path,{recursive:true})
  writeFileSync(file,`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
${missing?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${host+path}">`}
<link rel="icon" href="/assets/ss.svg"><link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/newsreader.woff2">
<link rel="stylesheet" href="/style.css?v=3">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta property="og:url" content="${host+path}"><meta property="og:image" content="${host}/assets/share.jpg"><meta name="twitter:card" content="summary_large_image">
${info?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',url:host+path,...info})}</script>`:''}
</head><body id="top"><div class="wrap">${header}<main tabindex="-1" id="main">${body}</main>${footer}</div></body></html>`)
}
function chart(x){
 const {title,labels,values,unit,note}=x.chart
 if(labels.length!==values.length||!values.every(v=>v>=0))throw Error(x.slug)
 return `<figure class="chart"><figcaption>${title}</figcaption>${labels.map((label,i)=>`<div class="bar"><span>${label}</span><div><b style="${i===values.indexOf(Math.max(...values))?'background:var(--peak,#b43a21);':''}width:${100*values[i]/Math.max(...values)}%"></b></div><span>${unit==='$'?'$':''}${values[i].toFixed(2)}${unit==='$'?'M':unit}</span></div>`).join('')}<small>${note}</small></figure>`
}
const actions=x=>`<div class="links"><a class="under" href="${url(x)}">Read case study →</a><a href="${repo(x)}">GitHub ${out}</a></div>`
function feature(x,i){
 return `<article><div><div class="tag">${number(i)} &nbsp; / &nbsp; ${x.category}</div><h3><a href="${url(x)}">${x.title}</a></h3><p>${x.takeaway}</p><small>${x.tools}</small>${actions(x)}</div>${['insurance','churn'].includes(x.slug)&&x.preview?`<a class="thumb" href="${url(x)}"><img width="${x.size[0]}" height="${x.size[1]}" loading="lazy" src="/assets/${x.slug}.webp" alt="Explore the ${x.title} dashboard case study"></a>`:chart(x)}</article>`
}
const optional=(title,lines)=>lines.length?`<h3>${title}</h3>${lines.map(line=>`<p>${line}</p>`).join('')}`:''
for(const x of projects){
 if(!/^[a-z0-9-]+$/.test(x.slug)||!x.source||!x.summary)throw Error('Incomplete case study')
 if(x.preview&&(!x.size||!existsSync('assets/'+x.slug+'.webp')))throw Error('Missing preview for '+x.slug)
}
if(p.resume&&!existsSync(p.resume))throw Error('Missing résumé')
const home=`<section class="hero"><div>
<div class="tag role">${p.role}</div>
<h1>${p.name.split(' ')[0]} <em>${p.name.split(' ').slice(1).join(' ')}</em></h1>
<p>${p.intro}</p><div class="links"><a class="button" href="#projects">View projects ↓</a>${resume}<span class="contacts"><a href="mailto:${p.email}">Email me ${out}</a><a href="${p.linkedin}">LinkedIn ${out}</a></span></div></div>
<figure class="art"><img fetchpriority="high" src="/assets/analysis.webp" width="1080" height="720" alt="Insurance analysis on a laptop. Increasing the deductible from zero to €2,000 reduced modeled paid losses by 48.2%, from €59.91 million to €31.05 million.">${table}</figure></section>
<section id="about" class="split"><div><h2>About me</h2><ul class="facts">${p.about.map(([label,detail])=>`<li><strong>${label}</strong> ${detail}</li>`).join('')}</ul></div>
<div class="education"><h2>Education</h2>
<h3>${p.school}</h3><strong>${p.degree} · Minor in ${p.minor}</strong>
<p>Expected ${p.graduation} · ${p.location}<br>${p.honors}</p>
${optional('Actuarial exams',p.exams)}
<h3>${p.highSchool.name}</h3><strong>${p.highSchool.degree}</strong>
<p>${p.highSchool.dates} · ${p.highSchool.gpa} GPA<br>${p.highSchool.subjects.join(' · ')}</p>
<h3>Coursework</h3>
${Object.entries(p.courses).map(([area,rows])=>`<details><summary>${area}</summary><ul>${rows.map(row=>{
 const [code,title]=row.split('|')
 return `<li><span>${code}</span><div>${title}</div></li>`
}).join('')}</ul></details>`).join('')}
</div></section>
<section id="experience">
<div class="heading"><h2>Experience</h2><a class="under" href="${p.linkedin}">View LinkedIn ${out}</a></div>
${p.experience.map(job=>`<div class="position">
<div><h3>${job.role}</h3><strong>${job.organization}</strong><div class="period">${job.dates}</div></div>
<p>${job.summary}</p></div>`).join('')}
</section>
<section id="skills"><h2>Skills in practice</h2>${p.skills.map(([title,tools,slug])=>`<a class="skill" href="/projects/${slug}/"><strong>${title}</strong><span>${tools}</span><span aria-hidden="true">→</span></a>`).join('')}</section>
<section id="projects"><div class="heading"><h2>Selected projects</h2><span class="tag">${String(projects.length).padStart(2,'0')} case studies</span></div>
${projects.map(feature).join('')}</section>`
page('/',p.name+' | Actuarial & Risk Analytics',p.intro,home,{'@type':'Person',name:p.name,sameAs:[p.github,p.linkedin],affiliation:{'@type':'CollegeOrUniversity',name:p.school}})
for(const [i,x] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 const sections=(items)=>items.map(([title,field])=>`<section class="copy"><h2>${title}</h2><p>${x[field]}</p></section>`).join('')
 const body=`<div class="study"><div class="back"><a href="/#projects">← All projects</a><span class="tag">Case study ${number(i)}</span></div>
 <div class="tag">${x.category}</div><h1>${x.title}</h1><p class="lead">${x.summary}</p><small>${x.tools}</small>
 <div class="links"><a class="button" href="${repo(x)}">GitHub repository ${out}</a><a href="${source(x)}">Source file ${out}</a>${x.report?`<a href="${source(x,x.report)}">Report (PDF) ${out}</a>`:''}${x.model?`<a href="${source(x,x.model)}">Excel model ${out}</a>`:''}</div>
 <div class="analysis"><div><h2>${x.question}</h2><p>${x.findings}</p></div>${chart(x)}</div>
 ${sections([['Data & scope','scope'],['Preparation','prep'],['Method','method']])}
${x.preview?`<figure class="preview"><a href="${source(x,x.preview)}"><img src="/assets/${x.slug}.webp" width="${x.size[0]}" height="${x.size[1]}" loading="lazy" alt="Open original ${x.title} dashboard on GitHub"></a><figcaption>Project dashboard · <a href="${source(x,x.preview)}">Full resolution ${out}</a></figcaption></figure>`:''}
 ${sections([['Recommendation','advice'],['Limitations','limits']])}
 <a class="next" href="${url(next)}"><span class="tag">Next case study →</span>${next.title}</a></div>`
 page(url(x),x.title+' | '+p.name,x.summary,body,{'@type':'CreativeWork',name:x.title,author:{'@type':'Person',name:p.name},description:x.summary,sameAs:repo(x)})
}
page('/404.html','Page not found | '+p.name,'Find the portfolio and case studies.',`<section class="study"><div class="tag">404</div><h1>Page not found</h1><a class="button" href="/">Return home →</a></section>`)
writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n')
writeFileSync('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+host+path+'</loc></url>').join('')+'</urlset>')
