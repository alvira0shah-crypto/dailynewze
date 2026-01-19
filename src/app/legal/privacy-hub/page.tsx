import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Hub | Daily Newze',
    description: 'Privacy Hub for Daily Newze. Learn about our privacy practices, legal policies, and data handling.',
};

export default function PrivacyHubPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Privacy Hub</h1>
            <p className="text-lg text-gray-600">
                Welcome to the Privacy Hub. This section contains all our legal and privacy-related documents.
            </p>
            {/* Add links to other policies here if needed */}
        </div>
    );
}
