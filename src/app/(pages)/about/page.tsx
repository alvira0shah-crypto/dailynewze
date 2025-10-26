import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Daily Newze',
  description: 'Learn more about Daily Newze, our mission, and our team.',
};

export default function AboutUsPage() {
  return (
    <>
      <h1>About Us</h1>
      <p>
        Welcome to Daily Newze, your number one source for the latest news and insights on Technology, Health, and Apps. We're dedicated to giving you the very best of information, with a focus on reliability, timeliness, and depth.
      </p>
      <p>
        Founded in 2024, Daily Newze has come a long way from its beginnings. When we first started out, our passion for delivering clear, unbiased, and helpful content drove us to start this platform. We now serve readers all over the world and are thrilled that we're able to turn our passion into our own website.
      </p>
      <h2>Our Mission</h2>
      <p>
        Our mission is to empower our readers by providing them with accurate and up-to-date information that matters. In an age of information overload, we strive to be a trusted voice that cuts through the noise, offering clear, concise, and well-researched articles that help you stay informed about the world around you.
      </p>
      <p>
        We hope you enjoy our articles as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
      </p>
    </>
  );
}
