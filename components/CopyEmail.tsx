import { identity } from "@/data/projects";

const script = `(function(){var b=document.getElementById('copy-email');if(!b)return;var e=b.getAttribute('data-email')||'';b.addEventListener('click',function(){if(!navigator.clipboard){return;}navigator.clipboard.writeText(e).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy email';},2000);}).catch(function(){});});})();`;

export function CopyEmail() {
  return (
    <>
      <button
        type="button"
        id="copy-email"
        className="btn btn-ghost"
        aria-label="Copy email address"
        data-email={identity.email}
      >
        Copy email
      </button>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
