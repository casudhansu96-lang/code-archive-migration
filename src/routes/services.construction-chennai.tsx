import { createFileRoute } from '@tanstack/react-router';
import { LocalPage } from '@/components/local-page';
import { allPages, pageHead } from '@/content/local-seo';
const page = allPages.find(p => p.path === '/services/construction-chennai');
if (!page) throw new Error('Missing page content: services/construction-chennai');
const content = page;
export const Route = createFileRoute('/services/construction-chennai')({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <LocalPage page={content}/>; }
