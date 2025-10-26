import type { Article, Category } from '@/types';

const categories: Category[] = [
  { id: '1', name: 'Technology', slug: 'technology' },
  { id: '2', name: 'Health', slug: 'health' },
  { id: '3', name: 'Apps', slug: 'apps' },
];

const articles: Article[] = [
  {
    id: '1',
    slug: 'the-future-of-ai',
    title: 'The Future of AI: Trends to Watch in 2024',
    author: 'Jane Doe',
    date: '2024-07-20T10:00:00Z',
    categorySlug: 'technology',
    image: 'tech-1',
    excerpt: 'Artificial Intelligence is evolving at an unprecedented pace. Here are the key trends that will shape the industry this year.',
    content: `
<p>Artificial Intelligence (AI) is no longer a futuristic concept; it's a present-day reality transforming industries, economies, and our daily lives. As we move further into 2024, several key trends are emerging that signal where AI is headed. From advancements in generative models to the increasing importance of ethical AI, here’s what you need to keep an eye on.</p>
<h2 class="text-2xl font-bold my-4">1. Generative AI Goes Multimodal</h2>
<p>While 2023 was the year of the large language model (LLM), 2024 is seeing a shift towards multimodal AI. These systems can understand and generate content across various formats, including text, images, and audio. Imagine an AI that can create a video from a simple text prompt or write a piece of music based on a picture. This convergence of modalities will unlock new creative and practical applications.</p>
<h2 class="text-2xl font-bold my-4">2. The Rise of Small Language Models (SLMs)</h2>
<p>While massive models like GPT-4 dominate headlines, there's a growing movement towards smaller, more efficient models. Small Language Models (SLMs) are designed to run on-device, offering lower latency, enhanced privacy, and reduced operational costs. These are perfect for specialized applications on smartphones and other edge devices, bringing powerful AI capabilities directly into the hands of users without relying on the cloud.</p>
`
  },
  {
    id: '2',
    slug: 'mindful-eating-for-a-healthier-life',
    title: 'Mindful Eating: A Beginner\'s Guide to a Healthier Life',
    author: 'John Smith',
    date: '2024-07-19T14:30:00Z',
    categorySlug: 'health',
    image: 'health-1',
    excerpt: 'Discover how the practice of mindful eating can transform your relationship with food and improve your overall well-being.',
    content: `
<p>In our fast-paced world, we often eat on autopilot, barely registering the food we consume. Mindful eating is the practice of paying full attention to the experience of eating and drinking, both inside and outside the body. It’s about using all your senses to savor your food, which can lead to better digestion, improved weight management, and a more profound sense of satisfaction from your meals.</p>
<h2 class="text-2xl font-bold my-4">How to Practice Mindful Eating</h2>
<p>Start small. For your next meal, try to eliminate distractions like your phone or the TV. Pay attention to the colors, smells, and textures of your food. Chew slowly and deliberately, noticing all the flavors. By focusing on the present moment, you can start to rebuild a healthier and more enjoyable relationship with food.</p>
`
  },
  {
    id: '3',
    slug: 'top-5-productivity-apps',
    title: 'The Top 5 Productivity Apps You Need to Try This Month',
    author: 'Emily White',
    date: '2024-07-18T09:00:00Z',
    categorySlug: 'apps',
    image: 'apps-1',
    excerpt: 'Boost your efficiency and organize your life with these must-have productivity applications for your smartphone and desktop.',
    content: `
<p>In a world filled with distractions, staying productive can be a challenge. Thankfully, there are countless apps designed to help us focus, manage our tasks, and achieve our goals. We've sifted through the noise to bring you the top 5 productivity apps that are making waves in 2024.</p>
<ol class="list-decimal list-inside space-y-2 my-4">
  <li><strong>Notion:</strong> The all-in-one workspace for your notes, tasks, wikis, and databases.</li>
  <li><strong>Todoist:</strong> A powerful yet simple to-do list and task manager.</li>
  <li><strong>Forest:</strong> Stay focused and plant virtual trees. A great way to beat phone addiction.</li>
  <li><strong>Trello:</strong> A visual collaboration tool that creates a shared perspective on any project.</li>
  <li><strong>Evernote:</strong> The classic note-taking app that helps you capture and prioritize ideas.</li>
</ol>
`
  },
  {
    id: '4',
    slug: 'quantum-computing-explained',
    title: 'Quantum Computing Explained in Simple Terms',
    author: 'Jane Doe',
    date: '2024-07-17T11:00:00Z',
    categorySlug: 'technology',
    image: 'tech-2',
    excerpt: 'What is quantum computing and how will it change the world? We break down the complex concepts into an easy-to-understand guide.',
    content: `
<p>Quantum computing represents a monumental leap in computational power. Unlike classical computers that use bits (0s and 1s), quantum computers use qubits, which can exist in multiple states at once thanks to a phenomenon called superposition. This allows them to solve complex problems that are currently intractable for even the most powerful supercomputers.</p>
<p>Potential applications range from discovering new medicines and materials to breaking modern encryption and developing more advanced AI. While still in its early stages, quantum computing promises to revolutionize science, industry, and society.</p>
`
  },
  {
    id: '5',
    slug: 'benefits-of-meditation',
    title: 'The Surprising Benefits of a Daily Meditation Practice',
    author: 'John Smith',
    date: '2024-07-16T16:00:00Z',
    categorySlug: 'health',
    image: 'health-2',
    excerpt: 'From reducing stress to improving focus, the science-backed benefits of meditation are too significant to ignore.',
    content: `
<p>Meditation is an ancient practice that is more relevant than ever in our modern, over-stimulated world. Taking just 10-20 minutes a day to sit in stillness can have profound effects on your mental and physical health. Studies have shown that regular meditation can reduce anxiety, lower blood pressure, improve sleep quality, and increase your ability to concentrate.</p>
<p>Getting started is simple. Find a quiet place, sit comfortably, close your eyes, and focus on your breath. Your mind will wander, and that's okay. The goal isn't to stop thinking, but to gently bring your focus back to your breath each time you get distracted. This simple act trains your attention and cultivates a sense of inner peace.</p>
`
  },
    {
    id: '6',
    slug: 'the-rise-of-super-apps',
    title: 'The Rise of "Super Apps": One App to Rule Them All',
    author: 'Emily White',
    date: '2024-07-15T08:00:00Z',
    categorySlug: 'apps',
    image: 'apps-2',
    excerpt: 'Originating in Asia, the "super app" model is gaining traction globally. What does this mean for the future of mobile?',
    content: `
<p>A "super app" is a mobile application that provides a wide range of services, including messaging, social networking, payments, and e-commerce, all within a single, integrated interface. Think of it as a digital Swiss Army knife for your phone. Apps like WeChat in China and Grab in Southeast Asia have pioneered this model, creating ecosystems where users can manage nearly every aspect of their digital lives without leaving the app.</p>
<p>Now, Western companies are taking notice. The convenience of a single, trusted platform for multiple services is undeniable. As this trend grows, it could fundamentally change the app economy, shifting focus from single-purpose apps to all-encompassing platforms.</p>
`
  }
];

export const getCategories = (): Category[] => {
  return categories;
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((c) => c.slug === slug);
};

export const getArticles = (): Article[] => {
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getArticleBySlug = (slug: string): Article | undefined => {
  return articles.find((a) => a.slug === slug);
};

export const getArticlesByCategory = (categorySlug: string): Article[] => {
  return getArticles().filter((a) => a.categorySlug === categorySlug);
};
