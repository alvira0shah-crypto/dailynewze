import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Daily Newze',
  description: 'Get in touch with the Daily Newze team.',
};

export default function ContactUsPage() {
  return (
    <>
      <h1>Contact Us</h1>
      <p>
        We'd love to hear from you! Whether you have a question about our articles, a news tip, or any other inquiry, please feel free to reach out.
      </p>
      <h2>General Inquiries</h2>
      <p>
        For all general questions, feedback, and comments, please email us at:
        <br />
        <a href="mailto:contact@dailynewze.com">contact@dailynewze.com</a>
      </p>
      <h2>Press & Media</h2>
      <p>
        For press inquiries, please contact our media relations team at:
        <br />
        <a href="mailto:press@dailynewze.com">press@dailynewze.com</a>
      </p>
      <p>
        We do our best to respond to all inquiries within 48 business hours. We appreciate your patience and thank you for your interest in Daily Newze.
      </p>
    </>
  );
}
