import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { ProjectsSection } from '../../components/Sections/ProjectsSection';
import { ProjectDetailView } from '../../components/SiteComponents';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface ProjectsPageProps {
    lang: Lang;
    isEditable?: boolean;
}

const Projects: React.FC<ProjectsPageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedProject, setSelectedProject] = useState<any>(null);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_projects_${lang.toLowerCase()}`);
                if (data) setContent(data);
                else {
                    const globalData = await dbService.getSettings('site_content');
                    if (globalData && globalData[lang]) setContent(globalData[lang]);
                    else setContent(INITIAL_CONTENT[lang]);
                }
            } catch (error) {
                console.error("Fetch error:", error);
                setContent(INITIAL_CONTENT[lang]);
            }
            setLoading(false);
        };
        fetchContent();
    }, [lang]);

    if (loading || !content) return <div className="min-h-screen flex items-center justify-center font-serif tracking-widest uppercase">Loading Projects...</div>;

    const p = content.projects || {};

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable}>
            <SEO
                title={`${p.title || 'Projects'} | OBLISK`}
                description="Explore our premium interior design and renovation projects."
                canonical="https://www.oblisk.us/projects"
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />
            <ProjectsSection
                title={p.title}
                pageTitle={p.page_title}
                items={p.items || []}
                isEditable={isEditable}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
                onSelectProject={setSelectedProject}
            />
            {selectedProject && (
                <ProjectDetailView project={selectedProject} onClose={() => setSelectedProject(null)} t={content} />
            )}
        </Layout>
    );
};

export default Projects;
