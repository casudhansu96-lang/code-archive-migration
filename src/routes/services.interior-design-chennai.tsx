import { createFileRoute } from '@tanstack/react-router';
import { LocalPage } from '@/components/local-page';
import { allPages, pageHead } from '@/content/local-seo';
const page = allPages.find(p => p.path === '/services/interior-design-chennai');
if (!page) throw new Error('Missing page content: services/interior-design-chennai');
const content = page;
export const Route = createFileRoute('/services/interior-design-chennai')({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <LocalPage page={content}/>; }
