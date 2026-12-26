// Cross sections are lognormal densities with the observed median held fixed.
// Oblique projection. Paint rear curves first for hidden-line removal.
export function surface(){
  const median=1172
  const point=(i,j)=>{
    const t=i/52, x=10+j*56, sigma=.33+.89*t
    const density=Math.exp(-.5*(Math.log(x/median)/sigma)**2)/(x*sigma*Math.sqrt(2*Math.PI))
    return [(20+j*4.65+189*t).toFixed(1),(320+j*.73-135*t-density*244000).toFixed(1)].join(',')
  }
  const rows=Array.from({length:53},(_,i)=>Array.from({length:89},(_,j)=>point(i,j)))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" fill="none">
  <g stroke="#b43720" stroke-width="1.1" stroke-linejoin="round">
  ${rows.map((r,i)=>`<path d="M${r.join(' ')}" fill="#faf8f2"/>`+
    (i?`<path stroke-opacity=".66" stroke-width=".8" d="${r.map((v,j)=>j%2?'':'M'+v+' '+rows[i-1][j]).join('')}"/>`:'')).reverse().join('\n')}
  </g></svg>`
}
