import { createFileRoute } from '@tanstack/react-router';
import { LocalPage } from '@/components/local-page';
import { allPages, pageHead } from '@/content/local-seo';
const page = allPages.find(p => p.path === '/contact');
if (!page) throw new Error('Missing page content: contact');
const content = page;
export const Route = createFileRoute('/contact')({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <LocalPage page={content}/>; }
