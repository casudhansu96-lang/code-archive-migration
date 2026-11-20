import { createFileRoute } from '@tanstack/react-router';
import { LocalPage } from '@/components/local-page';
import { allPages, pageHead } from '@/content/local-seo';
const page = allPages.find(p => p.path === '/services/renovation-chennai');
if (!page) throw new Error('Missing page content: services/renovation-chennai');
const content = page;
export const Route = createFileRoute('/services/renovation-chennai')({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <LocalPage page={content}/>; }
