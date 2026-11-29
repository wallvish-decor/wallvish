import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { routes } from './data/site';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import CustomizedWallpaper from './pages/CustomizedWallpaper';
import StandardWallpapers from './pages/StandardWallpapers';
import Curtains from './pages/Curtains';
import WindowBlinds from './pages/WindowBlinds';
import WoodenFlooring from './pages/WoodenFlooring';
import VinylFlooring from './pages/VinylFlooring';
import OurProjects from './pages/OurProjects';
import ProjectDetail from './pages/ProjectDetail';
import OurProcess from './pages/OurProcess';
import DesignConsultation from './pages/DesignConsultation';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={routes.home} element={<Home />} />
        <Route path={routes.story} element={<OurStory />} />
        <Route path={routes.customWallpaper} element={<CustomizedWallpaper />} />
        <Route path={routes.standardWallpapers} element={<StandardWallpapers />} />
        <Route path={routes.curtains} element={<Curtains />} />
        <Route path={routes.blinds} element={<WindowBlinds />} />
        <Route path={routes.woodenFlooring} element={<WoodenFlooring />} />
        <Route path={routes.vinylFlooring} element={<VinylFlooring />} />
        <Route path={routes.projects} element={<OurProjects />} />
        <Route path={routes.projectDetail} element={<ProjectDetail />} />
        <Route path={routes.process} element={<OurProcess />} />
        <Route path={routes.consultation} element={<DesignConsultation />} />
        <Route path={routes.contact} element={<Contact />} />
        <Route path={routes.faq} element={<Faq />} />
        <Route path={routes.privacy} element={<PrivacyPolicy />} />
        <Route path={routes.terms} element={<TermsConditions />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
