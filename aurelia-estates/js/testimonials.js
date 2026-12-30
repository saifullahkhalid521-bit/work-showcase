document.addEventListener("DOMContentLoaded", () => {
  const quote = document.querySelector("#testimonial-quote");
  if (!quote) return;
  const testimonials = [
    {quote:"Aurelia made a complicated process feel calm and considered. We always felt listened to, and the little details never got lost.",name:"Ananya & Rohan Mehta",meta:"BUYERS · MUMBAI"},
    {quote:"From the first conversation to the final handover, the team gave us clear advice and space to make the right decision for our family.",name:"Priya Shah",meta:"SELLER · PUNE"},
    {quote:"They understood what mattered to us and helped us find a home that feels right in every way. The experience was genuinely personal.",name:"Kabir & Mira Rao",meta:"BUYERS · BENGALURU"}
  ];
  let active = 0;
  const render = () => {
    const item = testimonials[active];
    quote.textContent = item.quote;
    document.querySelector("#testimonial-name").textContent = item.name;
    document.querySelector("#testimonial-meta").textContent = item.meta;
    document.querySelector("#testimonial-count").textContent = `${String(active + 1).padStart(2,"0")} / ${String(testimonials.length).padStart(2,"0")}`;
  };
  const move = direction => { active = (active + direction + testimonials.length) % testimonials.length; render(); };
  document.querySelector("#testimonial-prev").addEventListener("click", () => move(-1));
  document.querySelector("#testimonial-next").addEventListener("click", () => move(1));
  render();
  const homeGrid = document.querySelector("#home-journal-grid");
  if (homeGrid && typeof journalArticles !== "undefined") {
    homeGrid.innerHTML = journalArticles.slice(0,3).map(article => `
      <article class="journal-card reveal"><a class="journal-card-image" href="article.html?slug=${article.slug}"><img src="${article.image}" alt="${article.title}" loading="lazy"></a>
      <div class="journal-card-meta"><span>${article.category}</span><span>${article.readTime}</span></div><h3><a href="article.html?slug=${article.slug}">${article.title}</a></h3><p>${article.excerpt}</p><a class="journal-read" href="article.html?slug=${article.slug}">Read story ↗</a></article>`).join("");
  }
});
