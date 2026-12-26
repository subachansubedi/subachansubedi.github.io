// Display layer for the laptop. Source: auto study, outputs/deductible_analysis.csv
const rows=[
 ['Deductible','Paid losses','Decrease'],
 ['€0','€59.91M','0.0%'],
 ['€250','€53.73M','10.3%'],
 ['€500','€48.09M','19.7%'],
 ['€1,000','€38.27M','36.1%'],
 ['€2,000','€31.05M','48.2%']
]
export const table=`<svg aria-hidden="true" viewBox="0 0 1536 1024" xmlns="http://www.w3.org/2000/svg">
<defs>
<clipPath id="screen"><path d="M470 185L1081 229 1054 347Q985 375 928 380L933 537 377 494Z"/></clipPath></defs>
<g clip-path="url(#screen)"><path fill="#fbf9f2" d="M320 140H1120V580H320Z"/>
<g transform="matrix(1 .077 -.28 .91 466 184)" text-anchor="middle" font-family="Arial,sans-serif" font-weight="600" font-size="29">
${rows.map((row,i)=>`<rect x="-5" y="${i*55}" width="700" height="55" fill="${!i?'#973119':i%2?'#fcfaf4':'#efdcca'}" stroke="#655247" stroke-width="2"/>${row.map((v,j)=>`<text x="${[96,276,431][j]}" y="${i*55+39}" fill="${i?'#19262a':'white'}">${v}</text>`).join('')}`).join('')}
<path d="M191 0V350M362 0V338" stroke="#675749" stroke-width="2"/></g></g></svg>`
