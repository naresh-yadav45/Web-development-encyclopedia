import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ModulePage from './pages/ModulePage';
import TopicPage from './pages/TopicPage';
import QuizPage from './pages/QuizPage';
import Roadmap from './pages/Roadmap';
import LearningPaths from './pages/LearningPaths';
import Resources from './pages/Resources';
import Bookmarks from './pages/Bookmarks';
import Dashboard from './pages/Dashboard';
import PlaygroundPage from './pages/PlaygroundPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/learn/:moduleId" element={<ModulePage />} />
        <Route path="/learn/:moduleId/:topicId" element={<TopicPage />} />
        <Route path="/quiz/:moduleId" element={<QuizPage />} />
        <Route path="/paths" element={<LearningPaths />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
