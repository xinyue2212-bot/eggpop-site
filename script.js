const copy = {
  zh:{watch:"看视频",why:"为什么好玩",price:"价格",buy:"联系购买",kicker:"咸蛋黄爆浆捏捏",titleA:"捏碎它，",titleB:"爆出快乐。",intro:"马来西亚人最爱的咸蛋黄，现在可以捏了。外脆内爆浆，一颗会“碎”、会“流”、还能继续捏的解压蛋。",play:"立即看它爆浆",offer:"查看优惠"},
  en:{watch:"Watch",why:"Why EGGPOP",price:"Price",buy:"Contact to buy",kicker:"Salted Egg Yolk Squishy",titleA:"Crack it.",titleB:"Pop the fun.",intro:"Malaysia's favourite salted egg yolk, now made to squeeze. A crackable shell, an oozing centre, and a satisfying pop that helps you relax.",play:"Watch it pop",offer:"See the offer"},
  ms:{watch:"Tonton",why:"Kenapa EGGPOP",price:"Harga",buy:"Hubungi untuk beli",kicker:"Squishy Telur Masin",titleA:"Picit sampai",titleB:"pecah!",intro:"Kegemaran rakyat Malaysia kini boleh dipicit. Kulit yang boleh retak, kuning yang meleleh dan sensasi pop untuk bersantai.",play:"Tonton ia meleleh",offer:"Lihat tawaran"}
};
document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>{
  const lang=button.dataset.lang;
  document.documentElement.lang=lang==="zh"?"zh-Hans":lang;
  document.querySelectorAll("[data-copy]").forEach(el=>el.textContent=copy[lang][el.dataset.copy]);
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b===button));
}));

document.querySelectorAll("video[data-cover-time]").forEach(video=>{
  const showCoverFrame=()=>{
    if(video.dataset.coverReady)return;
    video.dataset.coverReady="true";
    video.currentTime=Number(video.dataset.coverTime);
    video.pause();
  };
  if(video.readyState>=1)showCoverFrame();
  else video.addEventListener("loadedmetadata",showCoverFrame,{once:true});
  video.addEventListener("play",()=>{
    if(video.dataset.coverReady==="true"&&Math.abs(video.currentTime-Number(video.dataset.coverTime))<0.2){
      video.currentTime=0;
      video.dataset.coverReady="played";
    }
  });
});
