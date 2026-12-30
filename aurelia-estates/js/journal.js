document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#journal-grid"), featuredWrap = document.querySelector("#journal-featured");
  const search = document.querySelector("#journal-search"), empty = document.querySelector("#journal-empty");
  let category = "all";
  let renderTimer;
  let renderVersion = 0;
  const card = article => `<article class="journal-card"><a class="journal-card-image" href="article.html?slug=${article.slug}"><img src="${article.image}" alt="${article.title}" loading="lazy" decoding="async"></a><div class="journal-card-meta"><span>${article.category}</span><span>${article.date}</span></div><h3><a href="article.html?slug=${article.slug}">${article.title}</a></h3><p>${article.excerpt}</p><a class="journal-read" href="article.html?slug=${article.slug}">Read story ↗</a></article>`;
  function render(){
    const version = ++renderVersion;
    const term=search.value.trim().toLowerCase();
    const filtered=journalArticles.filter(a=>(category==="all"||a.categoryKey===category)&&`${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(term));
    const featured=journalArticles.find(a=>a.featured);
    const cards=filtered.filter(a=>!(category==="all"&&!term&&a.featured));
    const paint = () => {
      if (version !== renderVersion) return;
      featuredWrap.innerHTML=category==="all"&&!term&&featured?`<article class="journal-featured"><a class="journal-featured-image" href="article.html?slug=${featured.slug}"><img src="${featured.image}" alt="${featured.title}"></a><div class="journal-featured-copy"><p class="section-kicker">EDITOR’S PICK · ${featured.category.toUpperCase()}</p><h2>${featured.title}</h2><p>${featured.excerpt}</p><a class="text-link" href="article.html?slug=${featured.slug}">Read the story <span>↗</span></a></div></article>`:"";
      grid.innerHTML=cards.map(card).join("");
      empty.hidden=cards.length>0||!!featuredWrap.innerHTML;
      grid.classList.remove("is-filtering"); featuredWrap.classList.remove("is-filtering");
      if (cards.length) {
        grid.classList.add("is-filtered");
        window.setTimeout(() => grid.classList.remove("is-filtered"), 650);
      }
    };
    window.clearTimeout(renderTimer);
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && (grid.children.length || featuredWrap.children.length);
    if (animate) {
      grid.classList.add("is-filtering"); featuredWrap.classList.add("is-filtering");
      renderTimer = window.setTimeout(paint, 155);
    } else paint();
  }
  document.querySelectorAll(".journal-category").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".journal-category").forEach(b=>b.classList.remove("active"));button.classList.add("active");category=button.dataset.category;render();}));
  search.addEventListener("input",render); render();
});
