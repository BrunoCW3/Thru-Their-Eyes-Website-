const oldHub=window.insights;
window.insights=function(){
  oldHub();
  const book=document.querySelectorAll(".hub .boxes svg")[1];
  if(!book)return;
  const page=document.createElementNS("http://www.w3.org/2000/svg","path");
  page.setAttribute("d","M12 6C15 4 18 4 21 5v14c-3-1-6-1-9 1");
  page.setAttribute("class","page");
  book.append(page);
};

/* BACK TO CONDITIONS */
const hubNoBack=window.insights;
window.insights=function(){
  hubNoBack();
  const b=document.createElement("button");
  b.className="btn ghost";
  b.textContent="← Back to conditions";
  b.style.cssText="margin-top:28px;flex:none;padding:10px 24px;font-size:15px;border-radius:30px;color:#fff;background:rgba(255,255,255,.14);border-color:#fff7";
  b.onclick=()=>{close_();location.hash="explore"};
  document.querySelector(".hub").append(b);
};
