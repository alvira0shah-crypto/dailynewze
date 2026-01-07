import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DMCA Policy | Daily Newze',
  description: 'Daily Newze respects intellectual property rights and complies with the DMCA. Learn how to submit a copyright infringement notice.',
  openGraph: {
    title: 'DMCA Policy | Daily Newze',
    description: 'Learn how to submit a DMCA notice of alleged infringement to Daily Newze.',
    url: 'https://dailynewze.com/dmca',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'DMCA Policy | Daily Newze',
    description: 'Learn how to submit a DMCA notice of alleged infringement to Daily Newze.',
  },
};

export default function DMCA() {
  return (
    <>
      <h1>DMCA Policy</h1>
      <p>
        Daily Newze respects the intellectual property rights of others. We comply with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at http://www.copyright.gov/legislation/dmca.pdf.
      </p>
      <p>
        We will respond expeditiously to claims of copyright infringement committed using the Daily Newze service and/or the Daily Newze website (the “Site”) if such claims are reported to our Designated Copyright Agent identified in the sample notice below.
      </p>
      <h2>DMCA Notice of Alleged Infringement ("Notice")</h2>
      <p>
        If you are a copyright owner, authorized to act on behalf of one, or authorized to act under any exclusive right under copyright, please report alleged copyright infringements taking place on or through the Site by completing the following DMCA Notice of Alleged Infringement and delivering it to our Designated Copyright Agent. Upon receipt of the Notice as described below, we will take whatever action, in our sole discretion, we deem appropriate, including removal of the challenged content from the Site.
      </p>
      <p>
        1. Identify the copyrighted work that you claim has been infringed.
        <br/>
        2. Identify the material or link you claim is infringing and that is to be removed or access to which is to be disabled and information reasonably sufficient to permit us to locate the material.
        <br/>
        3. Provide your mailing address, telephone number, and, if available, email address.
      </p>
    </>
  );
}
