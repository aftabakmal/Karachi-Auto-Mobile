const fs=require("node:fs"); const out="public/"; fs.mkdirSync(out,{recursive:true}); const assets=fs.readdirSync(".").filter(f=>fs.statSync(f).isFile() && (/\.(css|jpg|jpeg|png|webp|gif|svg|js\.download|woff2?|ttf|ico)$/i.test(f)||/^css(?:\(\d+\))?$/.test(f))); const images=assets.filter(f=>/\.(png|jpe?g|webp|gif|svg|ico)$/i.test(f)); const stem=f=>f.replace(/-\d+x\d+(?=\.[^.]+$)/,""); const dest=f=>f.replace(/\.download$/,"")+(/^css(?:\(\d+\))?$/.test(f)?".css":""); function patch(s){return s.replace(/\.\/Karachi Auto Mobile_files\//g,"./").replace(/https?:\/\/karachiautomobile\.com\/wp-content\/uploads\/[^\s"<>\x27()]+/gi,u=>{const f=u.split("/").pop();const m=images.find(x=>x===f)||images.find(x=>stem(x)===stem(f));return m?"/"+encodeURIComponent(m):u;});} for(const f of assets){if(dest(f).endsWith(".css"))fs.writeFileSync(out+dest(f),patch(fs.readFileSync(f,"utf8")));else fs.copyFileSync(f,out+dest(f));} let h=patch(fs.readFileSync("Index.html","utf8")).replace(/(src="[^"]+\.js)\.download"/gi,"$1\"").replace(/href="\.\/(css(?:\(\d+\))?)"/g,"href=\"./$1.css\"").replace(/href="https:\/\/karachiautomobile\.com\/(#[^"]*)?"/g,(_,hash)=>"href=\""+(hash||"/")+"\"").replace(/(<img\b[^>]*?)\s+srcset="[^"]*"/gi,"$1").replace(/<form\b[^>]*class="wpr-form"[^>]*>[\s\S]*?<\/form>/i,"<p>For enquiries, please call us using the phone numbers listed on this page.</p>"); 
h=h.replace('href="http://contact/"','href="#Contact"').replace("Level 1, 121 King Street Melbourne, 3000, Australia","Near Tarnol Plaza Islamabad");

function addContactAndVideos(html) {
  const email="Wajid.germany786@gmail.com";
  const handle="@amjidshah598";
  const profile="https://www.tiktok.com/"+handle;
  const clips=["7681908252690418964","7642020626194025749","7643326208691817748"];
  const linkAttrs='target="_blank" rel="noopener noreferrer"';
  const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M16.6 0c.3 2.6 1.9 4.2 4.4 4.4v3.2a8.1 8.1 0 0 1-4.4-1.4v9.7a7 7 0 1 1-7-7c.5 0 1 .1 1.5.2v3.3a3.7 3.7 0 1 0 2.3 3.5V0z"/></svg>';
  const card=(id,i)=>'<article class="ka-clip"><iframe src="https://www.tiktok.com/player/v1/'+id+'?autoplay=0&amp;rel=0" title="Karachi Automobile TikTok video '+(i+1)+'" loading="lazy" allow="fullscreen; encrypted-media" allowfullscreen></iframe><a href="'+profile+'/video/'+id+'" '+linkAttrs+'>Watch video '+(i+1)+' on TikTok <span aria-hidden="true">↗</span></a></article>';
  const css='<style>.ka-videos{width:min(100%,1200px);margin-inline:auto;padding:clamp(40px,7vw,82px) 24px;color:#fff;background:#111}.ka-videos h2{color:#fff;font-size:clamp(1.9rem,4vw,3rem);margin:0 0 10px}.ka-videos p{color:#ddd;margin:0 0 24px}.ka-clips{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));max-width:1000px}.ka-clip{margin:0;min-width:0;overflow:hidden;border:1px solid #414141;border-radius:16px;background:#191919}.ka-clip iframe{display:block;width:100%;border:0;aspect-ratio:9/16;background:#191919}.ka-clip a{display:block;text-align:center;color:#fff;padding:12px}.ka-clip a:hover,.ka-tiktok-contact a:hover{text-decoration:underline}.ka-tiktok-contact a{color:inherit}.ka-video-link:focus-visible,.ka-clip a:focus-visible,.ka-tiktok-contact a:focus-visible,.ka-tiktok-icon:focus-visible{outline:2px solid currentColor;outline-offset:3px}.ekit_social_media a.ka-tiktok-icon{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;padding:0 12px}</style>';
  const section='<section id="Videos" class="ka-videos" aria-labelledby="ka-video-title"><h2 id="ka-video-title">Featured Videos</h2><p>Watch the latest videos from Karachi Automobile.</p><div class="ka-clips">'+clips.map(card).join('')+'</div></section>';
  const mainEmail=/<a href="(?:https:\/\/karachiautomobile\.com\/)?#" class="ekit_global_links">((?:(?!<\/a>)[\s\S])*?)<p>abc@gmail\.com<\/p>/;
  const footerEmail='<p>abc3@gmail.com</p>';
  const socials=/<ul class="ekit_social_media">[\s\S]*?<\/ul>/;
  const contactStart=/<div class="elementor-element elementor-element-2df39698\b[^>]*\bid="Contact"[^>]*>/;
  if(![mainEmail,socials,contactStart].every(r=>r.test(html))||!html.includes(footerEmail)||!html.includes('</head>')) throw new Error('Missing homepage update marker');
  return html.replace('</head>',css+'</head>')
    .replace(mainEmail,(_,body)=>'<a href="mailto:'+email+'" class="ekit_global_links">'+body+'<p>'+email+'</p>')
    .replace(/(<p>Wajid\.germany786@gmail\.com<\/p>[\s\S]*?<\/a>)/,'$1<p class="ka-tiktok-contact">TikTok: <a href="'+profile+'" '+linkAttrs+'>'+handle+'</a></p>')
    .replace(footerEmail,'<p><a href="mailto:'+email+'" style="color:inherit">'+email+'</a></p>')
    .replace(socials,'<ul class="ekit_social_media"><li class="elementor-repeater-item-b11cb7b"><a href="'+profile+'" aria-label="TikTok: '+handle+'" class="ka-tiktok-icon" '+linkAttrs+'>'+icon+'<span>TikTok</span></a></li></ul>')
    .replace(contactStart,match=>section+match);
}
h=addContactAndVideos(h);

fs.writeFileSync(out+"index.html",h); console.log("Built the archived homepage and "+assets.length+" assets.");
