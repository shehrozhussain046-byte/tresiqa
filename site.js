/* ========= YAHAN APNI DETAILS BADLEIN (sirf yehi file edit karni hai) ========= */
const SITE = {
  name: "Tresiqa",            // brand ka pehla hissa
  suffix: "Media",            // brand ka doosra hissa
  tagline: "PR, press releases and media features.",
  whatsapp: "920000000000",   // country code ke sath, bina + ke
  email: "tresiqshehroze@gmai.com",
  linkedin: "https://www.linkedin.com/",
  menu: [["Services","services.html"],["Industries","industries.html"],["Get Featured","get-featured.html"],["Process & FAQ","process.html"],["About","about.html"],["Blog","blog.html"],["Contact","contact.html"]]
};
/* ============================================================================ */
const here = location.pathname.split("/").pop() || "index.html";
const nav = SITE.menu.map(([t,u]) => `<a href="${u}"${u===here?' aria-current="page"':''}>${t}</a>`).join("");
document.getElementById("site-header").innerHTML =
`<header><div class="wrap"><a class="logo" href="index.html">${SITE.name}<span>.</span>${SITE.suffix}</a>
<nav>${nav}<a class="btn" href="contact.html">Get a quote</a></nav></div></header>`;
document.getElementById("site-footer").innerHTML =
`<footer><div class="wrap"><div><b style="color:#fff">${SITE.name}.${SITE.suffix}</b><br>${SITE.tagline}</div>
<div>${SITE.menu.map(([t,u])=>`<a href="${u}">${t}</a>`).join(" &nbsp;·&nbsp; ")}</div>
<div><a href="mailto:${SITE.email}">${SITE.email}</a><br>&copy; ${new Date().getFullYear()} ${SITE.name} ${SITE.suffix}. All rights reserved.</div></div></footer>`;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href="https://wa.me/"+SITE.whatsapp;a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-mail]").forEach(a=>a.href="mailto:"+SITE.email);
document.querySelectorAll("[data-linkedin]").forEach(a=>{a.href=SITE.linkedin;a.target="_blank";a.rel="noopener"});
const f=document.getElementById("quote-form");
if(f)f.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(f);
const msg=`Hi, I'm ${d.get("name")}.\nEmail: ${d.get("email")}\nService: ${d.get("service")}\n\n${d.get("message")}`;
window.open("https://wa.me/"+SITE.whatsapp+"?text="+encodeURIComponent(msg),"_blank")});
