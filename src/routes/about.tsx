import { createFileRoute } from '@tanstack/react-router';
import { LocalPage } from '@/components/local-page';
import { allPages, pageHead } from '@/content/local-seo';
const page = allPages.find(p => p.path === '/about');
if (!page) throw new Error('Missing page content: about');
const content = page;
export const Route = createFileRoute('/about')({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <LocalPage page={content}/>; }
