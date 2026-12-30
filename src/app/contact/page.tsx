import type { Metadata } from 'next'
import EnquiryForm from '@/components/EnquiryForm'
import { COMPANY, COPY } from '@/constants/copy'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell Big Bright Day what you are planning — a public event, a wedding, a company day or a private party — and we will reply with questions or a first plan.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)]">
        <div className="wrap">
          <h1 className="max-w-[20ch] text-[clamp(36px,5.4vw,52px)]">{COPY.enquiry.heading}</h1>
          <p className="mt-4 max-w-[52ch] text-[19px]">{COPY.enquiry.lead}</p>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap grid grid-cols-1 items-start gap-x-[70px] gap-y-9 min-[800px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-[clamp(28px,3.4vw,36px)]">Where to find us</h2>
            {/* TODO before launch. Shown as a gap rather than filled in: the
                brief forbids inventing a company name or address, and a made-up
                one on a contact page is the worst place for it. */}
            <p className="mt-4">
              {COMPANY.legalName || 'Registered company name: to be added'}
              <br />
              {COMPANY.address || 'Company address: to be added'}
            </p>
            <p className="mt-4">
              {COMPANY.email
                ? <a href={`mailto:${COMPANY.email}`} className="font-semibold underline">{COMPANY.email}</a>
                : 'Contact email: to be added'}
            </p>
            <p className="mt-6 text-[15px]">{COPY.enquiry.note}</p>
          </div>

          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
