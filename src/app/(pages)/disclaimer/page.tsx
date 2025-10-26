import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer | Daily Newze',
  description: 'Read the disclaimer for Daily Newze.',
};

export default function DisclaimerPage() {
  return (
    <>
      <h1>Disclaimer</h1>
      <p>
        The information provided by Daily Newze ("we," "us," or "our") on https://www.dailynewze.com/ (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
      </p>
      <p>
        UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY AT YOUR OWN RISK.
      </p>
      <h2>External Links Disclaimer</h2>
      <p>
        The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
      </p>
    </>
  );
}
