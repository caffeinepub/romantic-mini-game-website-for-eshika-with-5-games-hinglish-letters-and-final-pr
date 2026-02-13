import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { AppLayout } from './components/AppLayout';
import { StartPage } from './pages/StartPage';
import { ProposalPage } from './pages/ProposalPage';
import { LongFormPage } from './pages/LongFormPage';
import { StoryHubPage } from './pages/story/StoryHubPage';
import { StoryChapter1Page } from './pages/story/StoryChapter1Page';
import { StoryChapter2Page } from './pages/story/StoryChapter2Page';
import { StoryChapter3Page } from './pages/story/StoryChapter3Page';
import { StoryChapter4Page } from './pages/story/StoryChapter4Page';
import { StoryChapter5Page } from './pages/story/StoryChapter5Page';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: StartPage,
});

const longFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/long',
  component: LongFormPage,
});

const storyHubRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story',
  component: StoryHubPage,
});

const storyChapter1Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story/chapter1',
  component: StoryChapter1Page,
});

const storyChapter2Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story/chapter2',
  component: StoryChapter2Page,
});

const storyChapter3Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story/chapter3',
  component: StoryChapter3Page,
});

const storyChapter4Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story/chapter4',
  component: StoryChapter4Page,
});

const storyChapter5Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story/chapter5',
  component: StoryChapter5Page,
});

const proposalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/proposal',
  component: ProposalPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  longFormRoute,
  storyHubRoute,
  storyChapter1Route,
  storyChapter2Route,
  storyChapter3Route,
  storyChapter4Route,
  storyChapter5Route,
  proposalRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
