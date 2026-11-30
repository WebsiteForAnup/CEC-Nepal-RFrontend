import React, { useEffect, Suspense, lazy } from 'react';
import NavbarRedesigned from '../components/Layout/Navbar.redesigned';
import HeroSlider from '../components/Sections/HeroSlider';
import NewsTicker from '../components/Sections/NewsTicker';
// ─── Data sources ─────────────────────────────────────────────────────────────
// Change any import path here to swap data without touching section components.
import heroJson from '../data/pages/home.json';
import aboutJson from '../data/pages/about.json';
import servicesJson from '../data/collections/services.json';
import projectsJson from '../data/collections/projects.json';
import statisticsJson from '../data/pages/home.json';
import { newsDbService } from '../services/newsDbService';
import { sliderDbService } from '../services/sliderDbService';
import { serviceDbService } from '../services/serviceDbService';
import companyJson from '../data/global/site-config.json';
import faqJson from '../data/collections/faq.json';
import profileJson from '../data/pages/company_profile.json';

import {
    getHero,
    getAbout,
    getProjects,
    getStatistics,
    getCompany,
    getCompanyProfile,
    getFAQs,
} from '../services/homeService';

const About = lazy(() => import('../components/Sections/About'));
const Services = lazy(() => import('../components/Sections/Services'));
const Projects = lazy(() => import('../components/Sections/Projects'));
const ProjectMap = lazy(() => import('../components/Sections/ProjectMap'));
const Statistics = lazy(() => import('../components/Sections/Statistics'));
const FAQ = lazy(() => import('../components/Sections/FAQ'));
const Team = lazy(() => import('../components/Sections/Team'));
const CompanyProfile = lazy(() => import('../components/Sections/CompanyProfile'));
const Contact = lazy(() => import('../components/Sections/Contact'));
const Footer = lazy(() => import('../components/Layout/Footer'));

const Home: React.FC = () => {
    const hero = getHero(heroJson);
    const about = getAbout(aboutJson);
    const projects = getProjects(projectsJson);
    const stats = getStatistics(statisticsJson);
    const [newsAndEvents, setNewsAndEvents] = React.useState<any[]>([]);
    const [dynamicHero, setDynamicHero] = React.useState<any>(hero);
    const [dynamicServices, setDynamicServices] = React.useState<any[]>([]);
    const company = getCompany(companyJson);
    const profile = getCompanyProfile(profileJson);
    const faqs = getFAQs(faqJson);

    useEffect(() => {
        if (company?.name) {
            document.title = `Home | ${company.name}`;
        }
    }, [company]);

    useEffect(() => {
        sliderDbService.getAllSliders()
            .then(data => {
                if (data && data.length > 0) {
                    setDynamicHero({ ...hero, slides: data });
                }
            })
            .catch(console.error);

        serviceDbService.getAllServices()
            .then(data => {
                if (data && data.length > 0) {
                    setDynamicServices(data);
                }
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        newsDbService.getNewsAndEvents()
            .then((data) => {
                const filtered = process.env.NODE_ENV === 'production'
                    ? data.filter(item => !item.isDemo)
                    : data;
                setNewsAndEvents(filtered);
            })
            .catch((err) => {
                console.error('Failed to load dynamic news on Home', err);
            });
    }, []);

    return (
        <>
            <NavbarRedesigned />
            <NewsTicker news={newsAndEvents} />
            <main>
                <HeroSlider hero={dynamicHero} news={newsAndEvents} />
                <Suspense fallback={<div style={{ padding: '5vh', textAlign: 'center' }}>Loading content...</div>}>
                    <CompanyProfile profile={profile} />
                    {/* <Team /> */}
                    <About about={about} />

                    <Services services={dynamicServices} />
                    <Projects projects={projects} />
                    <ProjectMap />
                    <Statistics stats={stats} />
                    <FAQ faqs={faqs} />
                    <Contact company={company} />
                </Suspense>
            </main>
            <Suspense fallback={null}>
                <Footer company={company} />
            </Suspense>
        </>
    );
};

export default Home;
