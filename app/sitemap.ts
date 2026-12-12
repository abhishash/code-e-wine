import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (!origin) return [];
  return ['', '/about', '/services', '/services/software-development', '/services/humanoid-robotics', '/technologies', '/services/embedded-systems', '/services/ai-intelligent-systems', '/services/iot-solutions', '/services/industrial-automation', '/projects', '/contact', '/careers'].map(path => ({
    url: `${origin}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
  }));
}
