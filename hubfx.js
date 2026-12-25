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
