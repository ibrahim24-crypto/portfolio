import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BlenderIcon } from '@/components/icons/blender-icon';
import { AspireIcon } from '@/components/icons/aspire-icon';
import { JsIcon } from '@/components/icons/js-icon';
import { 
  ArrowUpRight, 
  Code, 
  Paintbrush, 
  Cuboid, 
  BrainCircuit, 
  Users, 
  Briefcase,
  Gamepad2,
  Store,
  CreditCard,
  Mail
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const technicalSkills = [
  { name: 'HTML', icon: Code },
  { name: 'CSS', icon: Paintbrush },
  { name: 'JavaScript', icon: JsIcon },
  { name: 'Blender', icon: BlenderIcon },
  { name: 'Rhino 3D', icon: Cuboid },
  { name: 'Vectric Aspire', icon: AspireIcon },
];

const softSkills = [
  { name: 'Creativity', icon: BrainCircuit },
  { name: 'Problem-solving', icon: BrainCircuit },
  { name: 'Teamwork', icon: Users },
];

const projects: { name: string; description: string; technologies: string[]; link: string; icon: LucideIcon }[] = [
  {
    name: 'Screen Clicker',
    description: 'A clicking game with leaderboard and login (Google, email, anonymous).',
    technologies: ['Deepseek', 'Firebase Auth', 'Firestore'],
    link: 'https://ibrahim24-crypto.github.io/SC',
    icon: Gamepad2,
  },
  {
    name: 'Sky Fall Boomer',
    description: 'Game where players click falling balls before they hit the bottom. Includes login and a secret explosive mode.',
    technologies: ['Vercel', 'Game Development'],
    link: 'https://sf-two-steel.vercel.app/',
    icon: Gamepad2,
  },
  {
    name: 'Himo App Store',
    description: 'Sample app store with search and free paid apps, including two of my apps.',
    technologies: ['App Store', 'UI/UX'],
    link: 'https://hcs-beta.vercel.app/',
    icon: Store,
  },
  {
    name: 'YGO Card Vectorization and Store',
    description: 'Vectorized Yugioh cards for laser printing and an online store selling cards.',
    technologies: ['Vector Design', 'E-commerce'],
    link: 'https://hcs-beta.vercel.app/',
    icon: CreditCard,
  },
];

const Section = ({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={`w-full py-16 md:py-24 lg:py-32 ${className}`}>
    <div className="container mx-auto px-4 md:px-6">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-center mb-12">
    {children}
  </h2>
);

const HeroSection = () => (
  <Section id="home" className="min-h-screen flex items-center justify-center text-center !py-0 bg-primary/5">
    <div className="flex flex-col items-center space-y-4">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter font-headline bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
        Ibrahim Ezzine
      </h1>
      <p className="text-lg md:text-xl font-medium text-foreground/80">
        3D Designer & Web Developer
      </p>
      <p className="max-w-2xl text-muted-foreground md:text-lg">
        I am a 15-year-old boy who creates websites and 3D models. I build websites hosted on GitHub Pages and 3D models using Blender.
      </p>
      <div className="flex gap-4 pt-4">
        <Button asChild size="lg">
          <Link href="#projects">View My Work</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="#contact">Contact Me</Link>
        </Button>
      </div>
    </div>
  </Section>
);

const SkillsSection = () => (
  <Section id="skills" className="bg-background">
    <SectionTitle>My Skills</SectionTitle>
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <h3 className="text-2xl font-bold font-headline mb-6 text-center">Technical Skills</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {technicalSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card transition-transform hover:scale-105 hover:shadow-lg w-32 text-center">
                <Icon className="w-10 h-10 text-primary" />
                <span className="font-medium">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold font-headline mb-6 text-center">Soft Skills</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {softSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card transition-transform hover:scale-105 hover:shadow-lg w-32 text-center">
                <Icon className="w-10 h-10 text-primary" />
                <span className="font-medium">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </Section>
);

const ProjectsSection = () => (
  <Section id="projects" className="bg-primary/5">
    <SectionTitle>Projects</SectionTitle>
    <div className="grid gap-8 md:grid-cols-2">
      {projects.map((project) => {
        const Icon = project.icon;
        return (
        <Card key={project.name} className="flex flex-col overflow-hidden transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Icon className="w-8 h-8 text-accent"/>
              <CardTitle className="font-headline text-2xl">{project.name}</CardTitle>
            </div>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full" variant="outline">
              <Link href={project.link} target="_blank" rel="noopener noreferrer">
                View Project <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      )})}
    </div>
  </Section>
);

const ExperienceSection = () => (
  <Section id="experience" className="bg-background">
    <SectionTitle>Experience</SectionTitle>
    <div className="max-w-3xl mx-auto">
      <Card className="p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-primary/10 p-3 rounded-full">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-headline">Freelance Vector Artist</h3>
            <p className="text-muted-foreground">Client Project</p>
            <p className="mt-2">
              Vectorized Yugioh cards for a client; prepared files for laser engraving with meticulous detail.
            </p>
          </div>
        </div>
      </Card>
    </div>
  </Section>
);

const ContactSection = () => (
  <Section id="contact" className="bg-primary/5 text-center">
    <SectionTitle>Get In Touch</SectionTitle>
    <p className="max-w-xl mx-auto mb-8 text-muted-foreground">
      I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out.
    </p>
    <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
      <a href="mailto:ibrahimezzine09@gmail.com">
        <Mail className="mr-2 h-5 w-5" /> Say Hello
      </a>
    </Button>
  </Section>
);


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
