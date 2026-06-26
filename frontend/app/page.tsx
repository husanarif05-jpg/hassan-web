import { getBio, getEducation, getSkills, getExperience, getProjects } from '@/lib/api';
import Navbar from '@/components/Navbar';
import BioSection from '@/components/Bio';
import EducationSection from '@/components/Education';
import SkillsSection from '@/components/Skills';
import ExperienceSection from '@/components/Experience';
import ProjectsSection from '@/components/Projects';
import Footer from '@/components/Footer';

export default async function Home() {
  const [bioList, education, skills, experience, projects] = await Promise.allSettled([
    getBio(),
    getEducation(),
    getSkills(),
    getExperience(),
    getProjects(),
  ]);

  const bio = bioList.status === 'fulfilled' ? bioList.value[0] ?? null : null;
  const educationData = education.status === 'fulfilled' ? education.value : [];
  const skillsData = skills.status === 'fulfilled' ? skills.value : [];
  const experienceData = experience.status === 'fulfilled' ? experience.value : [];
  const projectsData = projects.status === 'fulfilled' ? projects.value : [];

  return (
    <>
      <Navbar name={bio?.name} />
      <main>
        <BioSection data={bio} />
        <EducationSection data={educationData} />
        <SkillsSection data={skillsData} />
        <ExperienceSection data={experienceData} />
        <ProjectsSection data={projectsData} />
      </main>
      <Footer bio={bio} />
    </>
  );
}
