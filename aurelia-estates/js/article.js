document.addEventListener("DOMContentLoaded",()=>{
  const root=document.querySelector("#article-root"),slug=new URLSearchParams(window.location.search).get("slug");
  const article=journalArticles.find(item=>item.slug===slug);
  if(!article){root.innerHTML=`<section class="article-not-found"><p class="eyebrow">AURELIA JOURNAL</p><h1>Story not found.</h1><p>This article may have moved or the link may be incomplete.</p><a class="text-link" href="journal.html">Back to the journal ↗</a></section>`;return;}
  document.title=`${article.title} — Aurelia Estates`;
  const pageDescription=document.querySelector('meta[name="description"]');
  if(pageDescription) pageDescription.content=article.excerpt;
  const socialTitle=document.querySelector('meta[property="og:title"]');
  if(socialTitle) socialTitle.content=document.title;
  const socialDescription=document.querySelector('meta[property="og:description"]');
  if(socialDescription) socialDescription.content=article.excerpt;
  const related=journalArticles.filter(item=>item.slug!==article.slug&&item.categoryKey===article.categoryKey).slice(0,3);
  const fallback=related.length?related:journalArticles.filter(item=>item.slug!==article.slug).slice(0,3);
  root.innerHTML=`<article><header class="article-hero"><a class="article-back" href="journal.html">← Back to journal</a><p class="article-kicker">${article.category} · ${article.date}</p><h1>${article.title}</h1><p class="article-excerpt">${article.excerpt}</p><div class="article-byline"><span>By ${article.author}</span><span>${article.readTime}</span></div></header><div class="article-cover"><img src="${article.image}" alt="${article.title}" decoding="async"></div><div class="article-content">${article.body.map(paragraph=>`<p>${paragraph}</p>`).join("")}<p class="article-endnote">A considered perspective from Aurelia Estates.</p></div></article><section class="article-related"><p class="section-kicker">CONTINUE READING</p><h2>More from<br><em>the journal.</em></h2><div class="journal-preview-grid">${fallback.map(item=>`<article class="journal-card"><a class="journal-card-image" href="article.html?slug=${item.slug}"><img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async"></a><div class="journal-card-meta"><span>${item.category}</span><span>${item.readTime}</span></div><h3><a href="article.html?slug=${item.slug}">${item.title}</a></h3><p>${item.excerpt}</p><a class="journal-read" href="article.html?slug=${item.slug}">Read story ↗</a></article>`).join("")}</div></section>`;
});
