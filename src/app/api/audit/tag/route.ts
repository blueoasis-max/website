import { GA_MEASUREMENT_ID } from "@/lib/public-config";

/**
 * Analytics for the AI Growth Audit (public/audit/index.html). That page is plain
 * HTML outside the site layout, so it gets neither the site's GA4 loader nor its
 * cookie banner; this script gives it both. It follows the same rules as the rest of
 * the site (src/lib/analytics.ts, src/lib/consent.ts): Google Analytics loads only
 * after the visitor accepts, the choice is stored under the same "bo:consent" key
 * (so a choice made on the main site carries over, and the other way round), and no
 * personal details or typed answers are ever sent.
 *
 * The page calls window.boTrack(event, params). Without a GA4 ID, or without
 * consent, every call is dropped.
 */

const script = (id: string) => `(function(){
var ID=${JSON.stringify(id)},KEY="bo:consent",on=false,loaded=false;
window.boTrack=function(e,p){if(on&&window.gtag)window.gtag("event",e,p||{})};
if(!ID)return;
function read(){try{var v=localStorage.getItem(KEY);return v==="granted"||v==="denied"?v:null}catch(e){return null}}
function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function enable(){
 window["ga-disable-"+ID]=false;window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 if(!loaded){loaded=true;
  window.gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"});
  window.gtag("consent","update",{analytics_storage:"granted"});
  window.gtag("js",new Date());window.gtag("config",ID);
  var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(ID);document.head.appendChild(s);
 }
 on=true;
}
function banner(){
 var b=document.createElement("section");b.setAttribute("aria-labelledby","bo-ck-t");
 b.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:420px;margin:0 auto;padding:18px;border-radius:16px;background:#fff;color:#0B1F3F;box-shadow:0 12px 40px rgba(11,31,63,.25);font:14px/1.5 Inter,system-ui,sans-serif";
 b.innerHTML='<h2 id="bo-ck-t" style="margin:0 0 6px;font:600 17px Montserrat,Inter,sans-serif">Cookies</h2>'
  +'<p style="margin:0">We\\u2019d like to use Google Analytics cookies to see how people use this page, so we can improve it. They stay off unless you accept. <a href="/privacy" style="color:#004AAD;font-weight:600">Privacy policy</a></p>'
  +'<div style="display:flex;gap:10px;margin-top:14px"><button type="button" data-v="granted">Accept analytics</button><button type="button" data-v="denied">Decline</button></div>';
 [].forEach.call(b.querySelectorAll("button"),function(x){
  x.style.cssText="flex:1;min-height:44px;border-radius:999px;border:1px solid #004AAD;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;"+(x.dataset.v==="granted"?"background:#004AAD;color:#fff":"background:#fff;color:#004AAD");
  x.addEventListener("click",function(){save(x.dataset.v);b.remove();if(x.dataset.v==="granted")enable()});
 });
 document.body.appendChild(b);
}
var c=read();
if(c==="granted")enable();
else if(c===null){if(document.body)banner();else document.addEventListener("DOMContentLoaded",banner)}
})();`;

export function GET() {
  return new Response(script(GA_MEASUREMENT_ID), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
