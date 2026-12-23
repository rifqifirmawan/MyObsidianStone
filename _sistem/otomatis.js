// Memperbarui indeks Otak Video, lalu commit. Push hanya kalau file _sistem/push-aktif ada.
process.chdir(require("path").join(__dirname,".."));
const fs=require('fs'),path=require('path');
const H='C:/Users/Asus',O='Otak Video';
fs.mkdirSync(O,{recursive:true});
const EXCL=/My Editing\/ADWF|node_modules|AppData/i;
const walk=(d,out=[])=>{let l;try{l=fs.readdirSync(d,{withFileTypes:true})}catch{return out}for(const e of l){const p=d+'/'+e.name;if(EXCL.test(p))continue;e.isDirectory()?walk(p,out):out.push(p)}return out};
const all=['Desktop','Documents','Downloads','Videos','Pictures','Music','OneDrive'].flatMap(d=>walk(H+'/'+d)).filter(p=>!p.startsWith(H+'/Documents/Obsidian Vault'));
const ext=p=>path.extname(p).slice(1).toLowerCase();
const rel=p=>p.slice(H.length+1);
const url=p=>'file:///'+encodeURI(p).replace(/#/g,'%23').replace(/\(/g,'%28').replace(/\)/g,'%29');
const link=(p,t)=>`[${(t||path.basename(p)).replace(/[\[\]]/g,'')}](${url(p)})`;
const size=p=>{try{const s=fs.statSync(p).size;return s>1e9?(s/1e9).toFixed(1)+' GB':(s/1e6).toFixed(1)+' MB'}catch{return''}};
const by=(l,k)=>l.reduce((m,x)=>(m[k(x)]=m[k(x)]||[]).push(x)&&m,{});
const note=(name,body,tag='otak-video')=>fs.writeFileSync(`${O}/${name}.md`,`---\ntags: [${tag}]\n---\n# ${name}\n\n${body}\n\nKembali ke [[00 Otak Video]].\n`);
const groups=l=>Object.entries(by(l,p=>path.dirname(p))).sort();

const vids=all.filter(p=>['mp4','mov','mkv','webm','gif'].includes(ext(p)));
const camera=p=>/\/Pictures\/|Video SOM/.test(p);
const work=vids.filter(p=>!camera(p)),raw=vids.filter(camera);
note('Video dan Proyek Animasi',`Berisi ${work.length} video hasil, referensi, dan proyek. Klik untuk membuka file aslinya (tidak disalin ke vault).\n\n`+
 groups(work).map(([d,l])=>`## ${rel(d)}\n\n`+l.map(p=>`- ${link(p)} (${size(p)})`).join('\n')).join('\n\n')+
 `\n\n## Rekaman kamera (${raw.length} video)\n\n`+groups(raw).map(([d,l])=>`- ${link(d,rel(d))}: ${l.length} video`).join('\n'));

const au=all.filter(p=>['mp3','wav','m4a','aac','ogg','flac'].includes(ext(p)));
const gfx=all.filter(p=>['ai','psd','svg','eps','cube'].includes(ext(p)));
note('Aset Audio dan Grafis',`## Audio (${au.length})\n\n`+au.map(p=>`- ${link(p,rel(p))}`).join('\n')+`\n\n## Grafis: Illustrator, Photoshop, SVG, LUT (${gfx.length})\n\n`+groups(gfx).map(([d,l])=>`### ${rel(d)}\n\n`+l.map(p=>`- ${link(p)}`).join('\n')).join('\n\n'));

const fonts=all.filter(p=>['ttf','otf'].includes(ext(p)));
const fam=by(fonts,p=>path.basename(p).replace(/\.[^.]+$/,'').split(/[-_\[]/)[0].trim());
note('Aset Font',`${Object.keys(fam).length} keluarga font, ${fonts.length} file. Cek lisensinya sebelum dipakai untuk komersial.\n\n| Font | File | Lokasi |\n|---|---|---|\n`+Object.entries(fam).sort().map(([k,l])=>`| ${k} | ${l.length} | ${link(path.dirname(l[0]),'buka folder')} |`).join('\n'));

const ae=all.filter(p=>['aep','prproj','blend','drp'].includes(ext(p)));
const cap=H+'/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft';
let drafts=[];try{drafts=fs.readdirSync(cap,{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name)}catch{}
note('Template dan File Proyek',`## After Effects dan lainnya (${ae.length})\n\n`+groups(ae).map(([d,l])=>`### ${rel(d)}\n\n`+l.map(p=>`- ${link(p)}`).join('\n')).join('\n\n')+`\n\n## Draft CapCut\n\n`+(drafts.map(d=>`- ${link(cap+'/'+d,d)}`).join('\n')||'- Tidak ada'));


const cp=require("child_process");const git=(...a)=>cp.execFileSync("git",a,{encoding:"utf8"});
git("add","-A");
if(git("status","--porcelain").trim())git("commit","-m","vault: pembaruan otomatis");
if(fs.existsSync("_sistem/push-aktif"))git("push","-u","origin","main");
console.log("selesai");
