const EMAIL = "machariageoffrey192@gmail.com";
const PHONE_DISPLAY = "+254 791735349";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-shell flex flex-col gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold tracking-[.12em] text-ink">GEOFFREY NJIHIA</p>
        <p>© {new Date().getFullYear()} Geoffrey Njihia. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          <a className="hover:text-brand" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="hover:text-brand" href={`tel:${PHONE_DISPLAY}`}>{PHONE_DISPLAY}</a>
        </div>
      </div>
    </footer>
  );
}