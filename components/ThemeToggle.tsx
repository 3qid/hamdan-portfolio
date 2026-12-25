import { identity } from "@/data/projects";

const script = `(function(){var b=document.getElementById('theme-toggle');if(!b)return;var k='h-portfolio-theme';function apply(t){if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.removeAttribute('data-theme');}b.textContent='Theme: '+(t==='system'?'auto':t);b.setAttribute('aria-label','Theme: '+(t==='system'?'auto':t)+'. Click to change colour mode.');}var s;try{s=localStorage.getItem(k);}catch(e){}apply(s==='dark'||s==='light'?s:'system');b.addEventListener('click',function(){var c=document.documentElement.getAttribute('data-theme')||'system';var n=c==='system'?'dark':c==='dark'?'light':'system';try{if(n==='system')localStorage.removeItem(k);else localStorage.setItem(k,n);}catch(e){}apply(n);});})();`;

export function ThemeToggle() {
  return (
    <>
      <button
        type="button"
        id="theme-toggle"
        className="tag cursor-pointer bg-transparent"
        aria-label="Theme: auto. Click to change colour mode."
      >
        Theme: auto
      </button>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
