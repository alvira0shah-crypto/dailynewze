import type { Article, Category } from '@/types';

const categories: Category[] = [
  { id: '1', name: 'Technology', slug: 'technology' },
  { id: '2', name: 'Health', slug: 'health' },
  { id: '3', name: 'Apps', slug: 'apps' },
];

const articles: Article[] = [
  {
    id: '7',
    slug: 'the-heart-a-powerful-pump',
    title: 'The Heart: A Powerful Pump Maintaining Life',
    author: 'John Smith',
    date: '2024-07-25T10:00:00Z',
    categorySlug: 'health',
    image: 'health-3',
    excerpt: 'The heart, a vital organ, tirelessly pumps blood throughout our body, delivering oxygen and nutrients to every cell. This muscular marvel resides in the thoracic cavity, nestled between the lungs and enclosed within a protective sac called the pericardium.',
    content: `
      <p>The heart, a vital organ, tirelessly pumps blood throughout our body, delivering oxygen and nutrients to every cell. This muscular marvel resides in the thoracic cavity, nestled between the lungs and enclosed within a protective sac called the pericardium.</p>

      <h2>Understanding the Heart's Location:</h2>
      <p>Imagine the chest cavity as a protective cage for your internal organs. The heart sits within this cavity, specifically in a region called the mediastinum. This central location allows the heart to efficiently distribute blood to various parts of the body.</p>

      <h2>Delving into the Heart's Internal Structure</h2>
      <p>In understanding the intricacies of human physiology, perhaps no organ holds as much mystique and importance as the heart. Not merely a mechanical pump, the heart symbolizes life, emotion, and resilience. However, its internal structure reveals a complexity far beyond its symbolic significance.</p>
      <p>At the core of the heart's structure lies a delicate balance of chambers, valves, and tissues, orchestrated with remarkable precision. The four chambers - two atria and two ventricles - work synchronously to ensure efficient blood circulation throughout the body. Each chamber plays a distinct role, receiving and pumping blood with exquisite timing and coordination.</p>
      <p>Central to the heart's functionality are the valves, guardians that permit blood flow in one direction while preventing backflow. These valves, including the mitral, tricuspid, aortic, and pulmonary valves, operate seamlessly to maintain circulation integrity, underscoring the heart's engineering marvel.</p>
      <p>Moreover, the heart's internal structure extends beyond its physical components. It embodies a network of nerves, vessels, and specialized cells that regulate its rhythm, responding dynamically to physiological demands. The intricate conduction system, comprising the sinoatrial node, atrioventricular node, and Purkinje fibers, orchestrates each heartbeat with astonishing accuracy.</p>
      <p>Yet, within this complexity lies vulnerability. Structural abnormalities, congenital defects, or acquired conditions can disrupt the heart's harmonious function, leading to cardiovascular diseases of varying severity. Understanding the nuances of the heart's internal structure becomes imperative in diagnosing and treating such conditions effectively.</p>
      <p>In essence, delving into the heart's internal structure unveils a marvel of biological engineering, intertwining form and function with an elegance that continues to captivate medical science. Beyond its mechanical prowess, the heart symbolizes the essence of life itself, reminding us of the profound interplay between structure, function, and the human experience.</p>

      <p>The heart's interior comprises four chambers:</p>
      <ul>
        <li><b>Right atrium:</b> Receives deoxygenated blood returning from the body.</li>
        <li><b>Right ventricle:</b> Pumps deoxygenated blood to the lungs for oxygenation.</li>
        <li><b>Left atrium:</b> Receives oxygenated blood from the lungs.</li>
        <li><b>Left ventricle:</b> Pumps oxygenated blood throughout the body via the aorta.</li>
      </ul>

      <h2>Blood Flow Through the Heart:</h2>
      <ol>
        <li>Deoxygenated blood enters the right atrium from the body via the superior and inferior vena cava.</li>
        <li>It then flows into the right ventricle.</li>
        <li>The right ventricle contracts, pumping blood to the lungs through the pulmonary trunk.</li>
        <li>In the lungs, the blood picks up oxygen and becomes oxygenated.</li>
        <li>Oxygenated blood returns to the heart through the pulmonary veins and enters the left atrium.</li>
        <li>From the left atrium, blood flows into the left ventricle, the heart's strongest chamber.</li>
        <li>The left ventricle contracts forcefully, pumping oxygenated blood into the aorta, the main artery supplying the body.</li>
      </ol>

      <h2>Key Points to Remember:</h2>
      <ul>
        <li>The heart's walls are thicker in the ventricles, especially the left ventricle, as they require more force to pump blood.</li>
        <li>Blood vessels carrying deoxygenated blood are typically depicted in blue, while those carrying oxygenated blood are shown in red on anatomical models.</li>
      </ul>

      <h2>The Heart's Rhythmic Beat: A Coordinated Electrical Dance</h2>
      <p>The human heart, a tireless pump, maintains life through its rhythmic contractions. But how does this intricate organ achieve such coordinated action? The answer lies in its specialized electrical system and the unique properties of its muscle cells.</p>
      <h3>Functional Units: Atria and Ventricles</h3>
      <p>Microscopically, the heart is divided into two distinct functional units called syncytia:</p>
      <ul>
        <li><b>Atrial syncytium:</b> Responsible for contracting the atria (upper chambers).</li>
        <li><b>Ventricular syncytium:</b> Responsible for contracting the ventricles (lower chambers).</li>
      </ul>
      <p>These syncytia contract sequentially, not simultaneously, ensuring efficient blood flow.</p>

      <h3>The Electrical Maestro: The Cardiac Conduction System</h3>
      <p>Within the heart's muscle tissue lies a specialized network called the cardiac conduction system. This system acts like an electrical maestro, coordinating the heart's contractions:</p>
      <ul>
        <li><b>Sinoatrial (SA) Node:</b> Located in the right atrium, the SA node acts as the heart's pacemaker. It generates electrical impulses that rapidly spread across the atrial syncytium, causing the atria to contract.</li>
        <li><b>Atrioventricular (AV) Node:</b> Situated between the atria and ventricles, the AV node acts as a control checkpoint. It briefly delays the electrical signal, allowing the atria to complete contraction before stimulating the ventricles.</li>
        <li><b>AV Bundle and Bundle Branches:</b> These pathways transmit the delayed signal from the AV node down into the ventricles.</li>
        <li><b>Purkinje Fibers:</b> These specialized fibers spread the signal rapidly throughout the ventricles, ensuring their coordinated contraction.</li>
      </ul>

      <h3>Understanding the Electrocardiogram (ECG)</h3>
      <p>An ECG is a non-invasive test that measures the heart's electrical activity. By recording the electrical signals generated by the cardiac conduction system, an ECG can reveal:</p>
      <ul>
        <li>The heart rate and rhythm.</li>
        <li>Abnormalities in the conduction system, such as delays or blockages.</li>
        <li>Potential damage to the heart muscle.</li>
      </ul>
      <p>By understanding the intricate interplay between the heart's structure, electrical system, and function, we gain a deeper appreciation for this remarkable organ and its vital role in sustaining life.</p>
    `
  },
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
