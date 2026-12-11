const EMAIL = "machariageoffrey192@gmail.com";

export default function ContactForm() {
  return (
    <form action={`mailto:${EMAIL}`} method="post" encType="text/plain" className="border border-line bg-surface p-6 sm:p-8">
      <div className="mb-7">
        <p className="text-sm font-semibold">Send an enquiry</p>
        <p className="mt-1 text-xs leading-5 text-muted">Share a few details and I will get back to you.</p>
      </div>
      <label className="mb-5 block text-xs font-semibold">
        Your name
        <input required name="Name" type="text" autoComplete="name" placeholder="Enter your name" className="mt-2 block w-full border border-line bg-canvas px-3 py-3 text-sm font-normal outline-none placeholder:text-[#9AA3A8] focus:border-brand" />
      </label>
      <label className="mb-5 block text-xs font-semibold">
        Phone number
        <input required name="Phone" type="tel" autoComplete="tel" placeholder="+254 ..." className="mt-2 block w-full border border-line bg-canvas px-3 py-3 text-sm font-normal outline-none placeholder:text-[#9AA3A8] focus:border-brand" />
      </label>
      <label className="mb-6 block text-xs font-semibold">
        What do you need help with?
        <textarea required name="Message" rows={5} placeholder="Describe the site, equipment or system..." className="mt-2 block w-full resize-y border border-line bg-canvas px-3 py-3 text-sm font-normal outline-none placeholder:text-[#9AA3A8] focus:border-brand" />
      </label>
      <button type="submit" className="inline-flex items-center gap-2 bg-brand px-5 py-3 text-xs font-semibold text-white hover:bg-brandDark">
        Send enquiry <span aria-hidden="true">↗</span>
      </button>
      <p className="mt-4 text-[11px] leading-5 text-muted">The form opens your email application. Typical response time: within one business day.</p>
    </form>
  );
}