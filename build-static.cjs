const fs=require("node:fs"); const out="public/"; fs.mkdirSync(out,{recursive:true}); const assets=fs.readdirSync(".").filter(f=>fs.statSync(f).isFile() && (/\.(css|jpg|jpeg|png|webp|gif|svg|js\.download|woff2?|ttf|ico)$/i.test(f)||/^css(?:\(\d+\))?$/.test(f))); const images=assets.filter(f=>/\.(png|jpe?g|webp|gif|svg|ico)$/i.test(f)); const stem=f=>f.replace(/-\d+x\d+(?=\.[^.]+$)/,""); const dest=f=>f.replace(/\.download$/,"")+(/^css(?:\(\d+\))?$/.test(f)?".css":""); const legacyPhotoFallbacks={
 "2148970737.jpg":"truck-transmission-repair-service-8.webp",
 "tim-mossholder-V37iTrYZz2E-unsplash.jpg":"64f26aa943a2bac89747eca6_troubleshooting-electrical-equipment-in-heavy-duty-trucks.webp",
 "57041.jpg":"adfasd.jpg"
 }; function patch(s){return s.replace(/\.\/Karachi Auto Mobile_files\//g,"./").replace(/https?:\/\/karachiautomobile\.com\/wp-content\/uploads\/[^\s"<>\x27()]+/gi,u=>{const f=u.split("/").pop();const m=images.find(x=>x===f)||images.find(x=>stem(x)===stem(f))||images.find(x=>x===legacyPhotoFallbacks[f]);return m?"/"+encodeURIComponent(m):u;});} for(const f of assets){if(dest(f).endsWith(".css"))fs.writeFileSync(out+dest(f),patch(fs.readFileSync(f,"utf8")));else fs.copyFileSync(f,out+dest(f));} let h=patch(fs.readFileSync("Index.html","utf8")).replace(/(src="[^"]+\.js)\.download"/gi,"$1\"").replace(/href="\.\/(css(?:\(\d+\))?)"/g,"href=\"./$1.css\"").replace(/href="https:\/\/karachiautomobile\.com\/(#[^"]*)?"/g,(_,hash)=>"href=\""+(hash||"/")+"\"").replace(/(<img\b[^>]*?)\s+srcset="[^"]*"/gi,"$1").replace(/<form\b[^>]*class="wpr-form"[^>]*>[\s\S]*?<\/form>/i,"<p>For enquiries, please call us using the phone numbers listed on this page.</p>"); 
h=h.replace(/href="http:\/\/contact\/"/g,'href="#Contact"').replace("Level 1, 121 King Street Melbourne, 3000, Australia","Near Tarnol Plaza Islamabad");

function addContactAndVideos(html) {
  const email="Wajid.germany786@gmail.com";
  const handle="@amjidshah598";
  const profile="https://www.tiktok.com/"+handle;
  const clips=["7681908252690418964","7642020626194025749","7643326208691817748"];
  const linkAttrs='target="_blank" rel="noopener noreferrer"';
  const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M16.6 0c.3 2.6 1.9 4.2 4.4 4.4v3.2a8.1 8.1 0 0 1-4.4-1.4v9.7a7 7 0 1 1-7-7c.5 0 1 .1 1.5.2v3.3a3.7 3.7 0 1 0 2.3 3.5V0z"/></svg>';
  const card=(id,i)=>'<article class="ka-clip"><div class="ka-player"><iframe src="https://www.tiktok.com/player/v1/'+id+'?autoplay=0&amp;rel=0" title="Karachi Automobile TikTok video '+(i+1)+'" loading="lazy" allow="fullscreen; encrypted-media" allowfullscreen></iframe></div><a href="'+profile+'/video/'+id+'" '+linkAttrs+'>Watch video '+(i+1)+' on TikTok <span aria-hidden="true">↗</span></a></article>';
  const css='<style>.ka-videos{box-sizing:border-box;width:min(100%,1200px);margin-inline:auto;padding:clamp(36px,7vw,82px) clamp(12px,4vw,24px);color:#fff;background:#111}.ka-videos h2{color:#fff;font-size:clamp(1.9rem,4vw,3rem);margin:0 0 10px}.ka-videos p{color:#ddd;margin:0 0 24px}.ka-clips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;max-width:1050px;margin-inline:auto}.ka-clip{margin:0;min-width:0;overflow:hidden;border:1px solid #414141;border-radius:16px;background:#191919}.ka-player{position:relative;aspect-ratio:9/16;background:#191919}.ka-player iframe{position:absolute!important;inset:0;display:block;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;border:0}.ka-clip a{display:block;text-align:center;color:#fff;padding:12px}.ka-clip a:hover,.ka-contact-card a:hover{text-decoration:underline}.ka-contact-cards{display:grid;gap:24px;width:100%;min-width:0}.ka-contact-card{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;align-items:start}.ka-contact-glyph{width:40px;height:40px;display:grid;place-items:center;color:#fff;background:#2d2d2d;border-radius:8px}.ka-contact-glyph svg,.ka-static-glyph svg{width:22px;height:22px;display:inline-block;vertical-align:middle}.ka-contact-card h3{color:#9bddff;font-size:18px;font-weight:700;line-height:1.25;margin:0 0 5px}.ka-contact-card p{margin:0 0 7px}.ka-contact-card a{color:inherit;overflow-wrap:anywhere}.ekit_social_media a.ka-tiktok-icon{display:inline-flex!important;align-items:center;justify-content:center;width:42px!important;height:42px!important;padding:0!important;line-height:1!important}.ka-tiktok-icon svg{display:block;flex:none;width:19px;height:19px}.ka-tiktok-icon:hover{transform:translateY(-2px)}.ka-clip a:focus-visible,.ka-contact-card a:focus-visible,.ka-tiktok-icon:focus-visible{outline:2px solid currentColor;outline-offset:3px}@media(max-width:767px){.ka-clips{grid-template-columns:minmax(0,1fr);max-width:440px}.ka-clip iframe{min-height:0!important}}</style>';
  const section='<section id="Videos" class="ka-videos" aria-labelledby="ka-video-title"><h2 id="ka-video-title">Featured Videos</h2><p>Watch the latest videos from Karachi Automobile.</p><div class="ka-clips">'+clips.map(card).join('')+'</div></section>';
  const glyphs={
    pin:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    mail:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>',
    phone:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2z"/></svg>',
    tiktok:icon
  };
  const people=[
    {name:"Syed Amjad Shah",numbers:["0311-6743891","0321-2743891"]}
  ];
  const tel=number=>'<a href="tel:+92'+number.replace(/\D/g,'').slice(1)+'">'+number+'</a>';
  const contactCard=(glyph,title,body)=>'<div class="ka-contact-card"><span class="ka-contact-glyph">'+glyphs[glyph]+'</span><div><h3>'+title+'</h3>'+body+'</div></div>';
  const contact='<div class="ka-contact-cards">'+
    contactCard('pin','Workshop Address','<p>Near Tarnol Plaza Islamabad</p>')+
    contactCard('mail','Email','<p><a href="mailto:'+email+'">'+email+'</a></p>')+
    contactCard('phone','Contact Numbers',people.map(p=>'<p><strong>'+p.name+'</strong><br>'+p.numbers.map(tel).join('<br>')+'</p>').join(''))+
    contactCard('tiktok','TikTok','<p><a href="'+profile+'" '+linkAttrs+'>'+handle+'</a></p>')+
    '</div>';
  const oldContact=/<div class="elementor-element elementor-element-31d06929\b[\s\S]*?<div class="elementor-element elementor-element-16d0213\b/;
  const retiredFooterContact=/<div class="elementor-element elementor-element-6967a400\b[\s\S]*?(?=<div class="elementor-element elementor-element-dbf7451\b)/;
  const footerEmail='<p>abc3@gmail.com</p>';
  const socials=/<ul class="ekit_social_media">[\s\S]*?<\/ul>/;
  const contactStart=/<div class="elementor-element elementor-element-2df39698\b[^>]*\bid="Contact"[^>]*>/;
  if(![oldContact,retiredFooterContact,socials,contactStart].every(r=>r.test(html))||!html.includes(footerEmail)||!html.includes('</head>')) throw new Error('Missing homepage update marker');
  return html.replace('</head>',css+'</head>')
    .replace(retiredFooterContact,"")
    .replace(oldContact,contact+'</div><div class="elementor-element elementor-element-16d0213')
    .replace(/<i aria-hidden="true" class="elementkit-infobox-icon icon icon-(phone-call1|envelope2|map-marker1)"><\/i>/g,(_,id)=>'<span class="ka-static-glyph">'+glyphs[{"phone-call1":"phone",envelope2:"mail","map-marker1":"pin"}[id]]+'</span>')
    .replace(/(?<=<p>|<br>|\n)(0311-6743891|0321-2743891)(?=<\/p>|<br>)/g,tel)
    .replace(footerEmail,'<p><a href="mailto:'+email+'" style="color:inherit">'+email+'</a></p>')
    .replace(socials,'<ul class="ekit_social_media"><li class="elementor-repeater-item-b11cb7b"><a href="'+profile+'" aria-label="TikTok: '+handle+'" class="ka-tiktok-icon" '+linkAttrs+'>'+icon+'</a></li></ul>')
    .replace(contactStart,match=>section+match);
}
h=addContactAndVideos(h);
if (/Syed Farooq Shah|(?:0321[- ]?|92321)5230569/i.test(h)) throw new Error("Removed contact is still rendered");

fs.writeFileSync(out+"index.html",h); console.log("Built the archived homepage and "+assets.length+" assets.");
