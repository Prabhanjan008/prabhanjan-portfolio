import { useEffect, useState } from 'react'
import {
  Award,
  BadgeCheck,
  Brain,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Shield,
  Sun,
  Terminal,
  Trophy,
  Wrench,
  X,
} from 'lucide-react'
import HeroSection44 from '@/components/ui/shadcn-studio-hero-section-44'
import type { BrandLogo } from '@/components/ui/shadcn-studio-hero-section-44'
import TopoField from '@/components/ui/topo-field'

type Project = {
  title: string
  category: string
  status?: string
  description: string
  stack: string[]
  github?: string
  demo?: string
}

const TECH_STACK_LOGOS: BrandLogo[] = [
  { name: 'Python', image: 'https://cdn.simpleicons.org/python' },
  { name: 'Linux', image: 'https://cdn.simpleicons.org/linux' },
  { name: 'Ubuntu', image: 'https://cdn.simpleicons.org/ubuntu' },
  { name: 'Kali Linux', image: 'https://cdn.simpleicons.org/kalilinux' },
  { name: 'Wireshark', image: 'https://cdn.simpleicons.org/wireshark' },
  { name: 'Docker', image: 'https://cdn.simpleicons.org/docker' },
  { name: 'PostgreSQL', image: 'https://cdn.simpleicons.org/postgresql' },
  { name: 'SQLite', image: 'https://cdn.simpleicons.org/sqlite' },
  { name: 'MySQL', image: 'https://cdn.simpleicons.org/mysql' },
  { name: 'Scikit-learn', image: 'https://cdn.simpleicons.org/scikitlearn' },
  { name: 'Flask', image: 'https://cdn.simpleicons.org/flask' },
  { name: 'Jupyter', image: 'https://cdn.simpleicons.org/jupyter' },
  { name: 'Git', image: 'https://cdn.simpleicons.org/git' },
  { name: 'GitHub', image: 'https://cdn.simpleicons.org/github' },
  { name: 'OpenSSL', image: 'https://cdn.simpleicons.org/openssl' },
  { name: 'Cisco', image: 'https://cdn.simpleicons.org/cisco' },
]

const PROJECTS: Project[] = [
  {
    title: 'NEXUS-NDR – Network Detection & Response SOC Console',
    category: 'Network Security / SOC',
    status: 'In Progress',
    description:
      'Developing a live network monitoring and SOC console that captures packets, detects anomalous traffic in real time using Isolation Forest, and persists alerts in PostgreSQL/SQLite.',
    stack: ['Python', 'Scapy', 'Isolation Forest', 'PostgreSQL', 'SQLite'],
    github: 'https://github.com/Prabhanjan008/NEXUS-NDR',
  },
  {
    title: 'CyberNet',
    category: 'Cybersecurity / Web Platform',
    description:
      'TypeScript-based cybersecurity platform built to explore network security concepts, threat monitoring, and interactive security workflows.',
    stack: ['TypeScript', 'React', 'Cybersecurity', 'Networking'],
    github: 'https://github.com/Prabhanjan008/CyberNet',
  },
  {
    title: 'Tello Drone Control & Network Analysis',
    category: 'Networking / Cybersecurity',
    description:
      'Controlled a Ryze Tello drone via Python SDK while performing deep packet capture, UDP port scanning, and multi-controller network traffic analysis with Wireshark and Nmap.',
    stack: ['Python', 'Ryze Tello SDK', 'Wireshark', 'Nmap'],
    github: 'https://github.com/Prabhanjan008/Tello-Drone-Network-Control',
  },
  {
    title: 'AI-Based Penetration Testing Assistant',
    category: 'AI / Offensive Security',
    description:
      'Built an AI-assisted penetration testing tool combining Groq API, Nmap, SSL analysis, and automated web security checks to streamline reconnaissance and vulnerability assessment.',
    stack: ['Python', 'Groq API', 'Nmap', 'SSL Analysis', 'Web Security'],
  },
  {
    title: 'SSH Honeypot Simulation',
    category: 'Cybersecurity / Threat Intelligence',
    description:
      'Built a Python-based SSH honeypot that emulates an SSH service, captures brute-force attempts, and logs attacker credentials and activity for threat analysis.',
    stack: ['Python', 'SSH', 'Socket Programming', 'Logging'],
    github: 'https://github.com/Prabhanjan008/honeypot-simulation',
  },
  {
    title: 'Mini Certificate Authority (OpenSSL)',
    category: 'Cryptography / PKI',
    description:
      'Implemented a local Certificate Authority using OpenSSL to generate root keys, sign digital certificates, and demonstrate end-to-end HTTPS/TLS communication.',
    stack: ['OpenSSL', 'PKI', 'X.509', 'HTTPS / TLS'],
    github: 'https://github.com/Prabhanjan008/mini-certificate-authority',
  },
  {
    title: 'Mario CTF Platform',
    category: 'Cybersecurity / CTF',
    description:
      'Designed and built a Mario-themed Capture The Flag (CTF) challenge platform in Python for cybersecurity events hosted by Digital Verse Club (SANKETA) at Chanakya University.',
    stack: ['Python', 'CTF', 'Web Security', 'Event Platform'],
    github: 'https://github.com/Prabhanjan008/Mario_CTF',
  },
  {
    title: 'LaneSight – Traffic Scene Understanding',
    category: 'Computer Vision / AI',
    description:
      'AI-powered traffic scene understanding web application for detecting lanes, vehicles, and road scene elements in real time, deployed live on Render.',
    stack: ['Python', 'Computer Vision', 'Deep Learning', 'Web App'],
    github: 'https://github.com/Prabhanjan008/lanesight-traffic-scene-understanding',
    demo: 'https://lanesight-traffic-scene-understanding.onrender.com/',
  },
  {
    title: 'ActivityLens',
    category: 'Analytics / Monitoring',
    description:
      'Activity tracking and analysis tool designed to monitor, visualize, and surface actionable insights from user and system activity patterns.',
    stack: ['Python', 'Data Analytics', 'Monitoring'],
    github: 'https://github.com/Prabhanjan008/ActivityLens',
  },
]

const SKILL_GROUPS = [
  {
    title: 'Offensive & Network Security',
    subtitle: 'Reconnaissance, traffic inspection, and intrusion detection',
    icon: Shield,
    items: [
      'Network Reconnaissance',
      'Packet Capture',
      'Network Traffic Analysis',
      'Intrusion Detection',
      'Vulnerability Assessment',
      'Penetration Testing',
      'Ethical Hacking',
      'Threat Analysis',
    ],
  },
  {
    title: 'Security & Recon Toolkit',
    subtitle: 'Hands-on scanning, web auditing, and packet crafting tools',
    icon: Wrench,
    items: [
      'Kali Linux',
      'Nmap',
      'Wireshark',
      'Burp Suite',
      'Scapy',
      'SQLmap',
      'Nuclei',
      'Nikto',
      'WPScan',
      'FFUF',
      'Dirsearch',
    ],
  },
  {
    title: 'AI & Anomaly Detection',
    subtitle: 'Machine learning models and LLM workflows for security automation',
    icon: Brain,
    items: ['Scikit-learn', 'Feature Engineering', 'Isolation Forest', 'K-means', 'Anomaly Detection', 'Groq API'],
  },
  {
    title: 'Engineering, Systems & Data',
    subtitle: 'Programming, databases, Linux environments, and deployment',
    icon: Terminal,
    items: ['Python', 'C', 'R', 'SQL', 'PostgreSQL', 'SQLite', 'MySQL', 'Flask', 'Docker', 'Linux (Ubuntu)', 'Git & GitHub'],
  },
]

const CERTIFICATIONS = [
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/d173a3a3-337c-44ed-8583-87818a1a561a/public_url',
    skills: ['IPv4 & IPv6', 'Ethernet', 'Routing', 'Wireless Security', 'Troubleshooting'],
    summary:
      'Student-level credential covering network communication, standards and protocols, IPv4/IPv6 addressing, router configuration, and connectivity troubleshooting.',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/01c59428-5b1f-4250-b0be-2b29469f1754/public_url',
    skills: ['Threat Analysis', 'Vulnerabilities', 'Online Safety', 'Cyber Defense'],
    summary:
      'Student-level credential covering common cyber threats, attacks, vulnerabilities, personal online protection, and organizational defense fundamentals.',
  },
]

const ACHIEVEMENTS = [
  {
    title: '36-Hour Hackathon Participation',
    subtitle: 'Team Brainstorming, Prototyping & Mentor Feedback',
    date: 'Featured on LinkedIn',
    description:
      'Collaborated intensively over 36 hours to brainstorm, iterate on mentor feedback, and build a working prototype under hackathon time constraints.',
    url: 'https://lnkd.in/p/gYZUUjdk',
    linkLabel: 'View LinkedIn Post',
  },
  {
    title: 'Hackathon Achievement & Innovation',
    subtitle: 'Competitive Prototyping & Problem Solving',
    date: 'Featured on LinkedIn',
    description:
      'Recognized for innovative technical execution and teamwork during a competitive hackathon, turning an ambitious concept into a working solution.',
    url: 'https://lnkd.in/p/g3XVm6EW',
    linkLabel: 'View LinkedIn Post',
  },
  {
    title: 'GeeksforGeeks AI Hackathon',
    subtitle: 'AI & Machine Learning Track',
    date: 'Featured on LinkedIn',
    description:
      'Participated in the GeeksforGeeks AI Hackathon, building and presenting an AI-driven solution focused on practical real-world impact.',
    url: 'https://lnkd.in/p/gwnzpH8G',
    linkLabel: 'View LinkedIn Post',
  },
  {
    title: 'Mario-Themed Capture The Flag (CTF)',
    subtitle: 'Event Organizer & Challenge Designer · Chanakya University',
    date: 'Cybersecurity Event',
    description:
      'Designed, built, and hosted a Mario-themed CTF competition featuring hands-on security challenges, custom scoring, and live participant engagement.',
    url: 'https://github.com/Prabhanjan008/Mario_CTF',
    linkLabel: 'View CTF Platform',
  },
]

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className='text-foreground relative min-h-screen transition-colors duration-300'>
      {/* Animated WebGL Topographic Background */}
      <TopoField
        mode={dark ? 'dark' : 'light'}
        speed={0.65}
        opacity={dark ? 0.55 : 0.65}
        className='pointer-events-none fixed inset-0 z-0'
      />

      <div className='relative z-10'>
      {/* Sticky Navbar */}
      <header className='bg-background/80 border-border sticky top-0 z-40 border-b backdrop-blur-md'>
        <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8'>
          <a href='#top' className='text-lg font-bold tracking-tight'>
            Prabhanjan More<span className='text-muted-foreground'>.</span>
          </a>

          <nav aria-label='Main navigation' className='hidden items-center gap-7 md:flex'>
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className='text-muted-foreground hover:text-foreground text-sm font-medium transition-colors'
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className='flex items-center gap-2'>
            <a
              href='https://github.com/Prabhanjan008'
              target='_blank'
              rel='noreferrer'
              aria-label='GitHub'
              className='border-border bg-card hover:bg-muted hidden size-9 items-center justify-center rounded-full border transition-colors sm:inline-flex'
            >
              <Github className='size-4' />
            </a>
            <a
              href='https://www.linkedin.com/in/prabhanjan-more'
              target='_blank'
              rel='noreferrer'
              aria-label='LinkedIn'
              className='border-border bg-card hover:bg-muted hidden size-9 items-center justify-center rounded-full border transition-colors sm:inline-flex'
            >
              <Linkedin className='size-4' />
            </a>
            <a
              href='https://www.instagram.com/tf.prabhuu'
              target='_blank'
              rel='noreferrer'
              aria-label='Instagram'
              className='border-border bg-card hover:bg-muted hidden size-9 items-center justify-center rounded-full border transition-colors sm:inline-flex'
            >
              <Instagram className='size-4' />
            </a>
            <button
              type='button'
              onClick={() => setDark(d => !d)}
              aria-label='Toggle theme'
              className='border-border bg-card hover:bg-muted inline-flex size-9 items-center justify-center rounded-full border transition-colors'
            >
              {dark ? <Sun className='size-4' /> : <Moon className='size-4' />}
            </button>
            <button
              type='button'
              onClick={() => setMobileNavOpen(o => !o)}
              aria-label='Toggle menu'
              className='border-border bg-card hover:bg-muted inline-flex size-9 items-center justify-center rounded-full border transition-colors md:hidden'
            >
              {mobileNavOpen ? <X className='size-4' /> : <Menu className='size-4' />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileNavOpen && (
          <nav
            aria-label='Mobile navigation'
            className='border-border bg-background border-t px-4 py-4 md:hidden'
          >
            <div className='flex flex-col gap-3'>
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className='text-muted-foreground hover:text-foreground py-1.5 text-sm font-medium transition-colors'
                >
                  {link.label}
                </a>
              ))}
              <div className='border-border mt-2 flex items-center gap-3 border-t pt-3 sm:hidden'>
                <a
                  href='https://github.com/Prabhanjan008'
                  target='_blank'
                  rel='noreferrer'
                  aria-label='GitHub'
                  className='border-border bg-card hover:bg-muted inline-flex size-9 items-center justify-center rounded-full border transition-colors'
                >
                  <Github className='size-4' />
                </a>
                <a
                  href='https://www.linkedin.com/in/prabhanjan-more'
                  target='_blank'
                  rel='noreferrer'
                  aria-label='LinkedIn'
                  className='border-border bg-card hover:bg-muted inline-flex size-9 items-center justify-center rounded-full border transition-colors'
                >
                  <Linkedin className='size-4' />
                </a>
                <a
                  href='https://www.instagram.com/tf.prabhuu'
                  target='_blank'
                  rel='noreferrer'
                  aria-label='Instagram'
                  className='border-border bg-card hover:bg-muted inline-flex size-9 items-center justify-center rounded-full border transition-colors'
                >
                  <Instagram className='size-4' />
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Hero Section with 3D Hanging ID Card */}
      <div id='top'>
        {/* Mobile/Tablet Profile Fallback (shown below lg where 3D ID card is hidden) */}
        <div className='mx-auto flex max-w-6xl items-center gap-4 px-4 pt-8 sm:px-6 lg:hidden'>
          <img
            src='/images/profile.jpg'
            alt='Prabhanjan More'
            className='border-border size-16 rounded-full border-2 object-cover shadow-sm'
          />
          <div>
            <p className='text-sm font-semibold'>Prabhanjan More</p>
            <p className='text-muted-foreground text-xs'>Bangalore, India · CGPA 8.89</p>
          </div>
        </div>

        <HeroSection44
          greetings={['Hello,', 'नमस्ते,', 'ನಮಸ್ಕಾರ,', 'Hola,']}
          name='Prabhanjan'
          role='Cybersecurity & AI Engineer'
          availabilityLabel='Available for Opportunities'
          description='BCA (Data Hons.) student with a Minor in Cybersecurity at Chanakya University (CGPA 8.89). I build AI-driven intrusion detection systems, real-time SOC consoles, and penetration testing tools.'
          profileImage='/images/profile.jpg'
          downloadAction={{ label: 'Download CV', href: '/Prabhanjan_More_Resume.pdf' }}
          connectAction={{ label: "Let's connect", href: '#contact' }}
          brandLogos={TECH_STACK_LOGOS}
          className='bg-transparent'
        />
      </div>

      {/* About & Education */}
      <section id='about' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-8 space-y-2'>
            <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>About Me</span>
            <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Securing systems with code &amp; AI</h2>
          </div>

          <div className='space-y-6'>
            <div className='border-border bg-card space-y-4 rounded-2xl border-2 p-6'>
              <p className='text-muted-foreground leading-relaxed'>
                I&apos;m <strong className='text-foreground'>Prabhanjan More</strong>, pursuing{' '}
                <strong className='text-foreground'>BCA (Data Hons.)</strong> with a{' '}
                <strong className='text-foreground'>Minor in Cybersecurity</strong> at Chanakya University. I&apos;m
                driven by curiosity about how digital systems are built, monitored, and defended.
              </p>
              <p className='text-muted-foreground leading-relaxed'>
                My hands-on work spans Python development, network traffic analysis, penetration testing, and
                machine-learning-based anomaly detection. I enjoy turning complex security challenges into practical,
                automated tools. I&apos;m actively seeking internships and real-world opportunities in{' '}
                <strong className='text-foreground'>cybersecurity</strong>,{' '}
                <strong className='text-foreground'>AI security</strong>, and{' '}
                <strong className='text-foreground'>software engineering</strong>.
              </p>

              <div className='flex flex-wrap gap-3 pt-1 text-sm'>
                <span className='border-border bg-muted/60 inline-flex items-center gap-1.5 rounded-full border px-3 py-1'>
                  <MapPin className='size-3.5' /> Bangalore, India
                </span>
                <span className='border-border bg-muted/60 inline-flex items-center gap-1.5 rounded-full border px-3 py-1'>
                  <Database className='size-3.5' /> Active on GitHub &amp; Medium
                </span>
              </div>
            </div>

            <div className='grid gap-6 md:grid-cols-2'>
              <div className='border-border bg-card flex flex-col justify-between rounded-2xl border-2 p-6'>
                <div>
                  <div className='mb-3 flex items-center gap-2.5'>
                    <GraduationCap className='size-5' />
                    <h3 className='font-semibold'>Education</h3>
                  </div>
                  <p className='text-sm font-medium'>Chanakya University, Bangalore</p>
                  <p className='text-muted-foreground mt-1 text-sm'>BCA (Data Hons.) · Minor in Cybersecurity</p>
                  <p className='text-muted-foreground mt-1 text-xs'>Expected May 2027 · Up to Semester 7</p>
                </div>
                <div className='border-border bg-muted/60 mt-4 inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-semibold'>
                  CGPA: 8.89
                </div>
              </div>

              <div className='border-border bg-card rounded-2xl border-2 p-6'>
                <div className='mb-3 flex items-center gap-2.5'>
                  <Trophy className='size-5' />
                  <h3 className='font-semibold'>Leadership</h3>
                </div>
                <p className='text-sm font-medium'>Club Convener — Digital Verse (SANKETA)</p>
                <p className='text-muted-foreground mt-0.5 text-xs'>Chanakya University · Oct 2026 – Present</p>
                <ul className='text-muted-foreground mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed'>
                  <li>
                    <strong className='text-foreground'>Flagship Event:</strong> Conceptualised &amp; hosted{' '}
                    <em>Mario: The Cyber Heist</em> CTF (Wireshark, SQLi, Python bytecode) during Ojas.
                  </li>
                  <li>
                    <strong className='text-foreground'>Team &amp; Operations:</strong> Leading an 8-member core team
                    across outreach, documentation &amp; external collaborations.
                  </li>
                  <li>
                    <strong className='text-foreground'>Community Impact:</strong> Drove campus-wide participation
                    across tech and non-tech departments.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id='certifications' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-10 space-y-2'>
            <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>Verified Credentials</span>
            <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Certifications</h2>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {CERTIFICATIONS.map(cert => (
              <a
                key={cert.title}
                href={cert.url}
                target='_blank'
                rel='noreferrer'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-6 transition-colors'
              >
                <div>
                  <div className='mb-4 flex items-center justify-between gap-2'>
                    <span className='bg-muted inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium'>
                      <BadgeCheck className='size-3.5' /> Verified by Credly
                    </span>
                  </div>
                  <div className='flex items-start gap-3'>
                    <span className='bg-muted mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg'>
                      <Award className='size-4' />
                    </span>
                    <div>
                      <h3 className='text-lg font-semibold group-hover:underline'>{cert.title}</h3>
                      <p className='text-muted-foreground text-sm font-medium'>{cert.issuer}</p>
                    </div>
                  </div>
                  <p className='text-muted-foreground mt-3 text-sm leading-relaxed'>{cert.summary}</p>
                  <div className='mt-4 flex flex-wrap gap-1.5'>
                    {cert.skills.map(skill => (
                      <span
                        key={skill}
                        className='border-border bg-background text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs'
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <span className='mt-5 inline-flex items-center gap-1.5 text-sm font-medium'>
                  View Official Certificate <ExternalLink className='size-3.5' />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id='skills' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-10 space-y-2'>
            <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>Capabilities</span>
            <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Skills &amp; Toolkit</h2>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {SKILL_GROUPS.map(group => {
              const Icon = group.icon

              return (
                <div
                  key={group.title}
                  className='border-border bg-card hover:border-foreground/50 rounded-2xl border-2 p-6 transition-colors'
                >
                  <div className='mb-4 flex items-start gap-3'>
                    <span className='bg-muted mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl'>
                      <Icon className='size-4.5' />
                    </span>
                    <div>
                      <h3 className='font-semibold tracking-tight'>{group.title}</h3>
                      <p className='text-muted-foreground mt-0.5 text-xs'>{group.subtitle}</p>
                    </div>
                  </div>
                  <div className='flex flex-wrap gap-2'>
                    {group.items.map(item => (
                      <span
                        key={item}
                        className='border-border bg-background text-foreground/85 rounded-full border px-3 py-1 text-xs font-medium'
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id='projects' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-10 flex flex-wrap items-end justify-between gap-4'>
            <div className='space-y-2'>
              <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>Selected Work</span>
              <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Featured Projects</h2>
            </div>
            <a
              href='https://github.com/Prabhanjan008'
              target='_blank'
              rel='noreferrer'
              className='text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors'
            >
              View all on GitHub <ExternalLink className='size-3.5' />
            </a>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {PROJECTS.map(project => (
              <article
                key={project.title}
                className='border-border bg-card hover:border-foreground/50 flex flex-col justify-between rounded-2xl border-2 p-6 transition-colors'
              >
                <div>
                  <div className='mb-3 flex items-center justify-between gap-2'>
                    <span className='text-muted-foreground text-xs font-medium'>{project.category}</span>
                    {project.status && (
                      <span className='border-border bg-muted rounded-full border px-2.5 py-0.5 text-[11px] font-medium'>
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 className='text-lg font-semibold tracking-tight'>{project.title}</h3>
                  <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>{project.description}</p>
                </div>

                <div className='mt-5 space-y-4'>
                  <div className='flex flex-wrap gap-1.5'>
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        className='border-border bg-background text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs'
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.github || project.demo) && (
                    <div className='flex flex-wrap items-center gap-4'>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target='_blank'
                          rel='noreferrer'
                          className='bg-primary text-primary-foreground inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-90'
                        >
                          Live Demo <ExternalLink className='size-3.5' />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target='_blank'
                          rel='noreferrer'
                          className='text-foreground hover:text-muted-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors'
                        >
                          <Github className='size-4' /> Source Code <ExternalLink className='size-3.5' />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Participation & Achievements */}
      <section id='achievements' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-10 space-y-2'>
            <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>Highlights</span>
            <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Participation &amp; Achievements</h2>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {ACHIEVEMENTS.map(item => (
              <a
                key={item.title}
                href={item.url}
                target='_blank'
                rel='noreferrer'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-6 transition-colors'
              >
                <div>
                  <div className='mb-3 flex items-center justify-between gap-2'>
                    <span className='bg-muted inline-flex size-9 items-center justify-center rounded-lg'>
                      <Trophy className='size-4' />
                    </span>
                    <span className='text-muted-foreground text-xs font-medium'>{item.date}</span>
                  </div>
                  <h3 className='text-lg font-semibold group-hover:underline'>{item.title}</h3>
                  <p className='text-muted-foreground mt-0.5 text-sm font-medium'>{item.subtitle}</p>
                  <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>{item.description}</p>
                </div>

                <span className='mt-5 inline-flex items-center gap-1.5 text-sm font-medium'>
                  {item.linkLabel} <ExternalLink className='size-3.5' />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id='contact' className='border-border border-t-2 py-14 sm:py-16'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='grid gap-10 lg:grid-cols-2'>
            <div className='space-y-4'>
              <span className='text-muted-foreground text-xs font-semibold tracking-widest uppercase'>Get in Touch</span>
              <h2 className='text-3xl font-bold tracking-tight sm:text-4xl'>Let&apos;s build something secure together</h2>
              <p className='text-muted-foreground leading-relaxed'>
                Actively seeking internships and opportunities in cybersecurity, AI security, and software engineering.
                Feel free to reach out!
              </p>
            </div>

            <div className='grid gap-4 sm:grid-cols-2'>
              <a
                href='mailto:prabhanjanmorem@gmail.com?subject=Portfolio%20Inquiry'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-5 transition-colors'
              >
                <div className='flex items-center justify-between'>
                  <span className='bg-muted inline-flex size-10 items-center justify-center rounded-xl'>
                    <Mail className='size-4.5' />
                  </span>
                  <ExternalLink className='text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </div>
                <div className='mt-5'>
                  <h3 className='font-semibold'>Email Me</h3>
                  <p className='text-muted-foreground mt-0.5 text-xs'>Fastest way for internships &amp; roles</p>
                </div>
              </a>

              <a
                href='https://wa.me/917676865008'
                target='_blank'
                rel='noreferrer'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-5 transition-colors'
              >
                <div className='flex items-center justify-between'>
                  <span className='bg-muted inline-flex size-10 items-center justify-center rounded-xl'>
                    <MessageCircle className='size-4.5' />
                  </span>
                  <ExternalLink className='text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </div>
                <div className='mt-5'>
                  <h3 className='font-semibold'>WhatsApp</h3>
                  <p className='text-muted-foreground mt-0.5 text-xs'>Direct chat · +91 7676865008</p>
                </div>
              </a>

              <a
                href='https://www.linkedin.com/in/prabhanjan-more'
                target='_blank'
                rel='noreferrer'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-5 transition-colors'
              >
                <div className='flex items-center justify-between'>
                  <span className='bg-muted inline-flex size-10 items-center justify-center rounded-xl'>
                    <Linkedin className='size-4.5' />
                  </span>
                  <ExternalLink className='text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </div>
                <div className='mt-5'>
                  <h3 className='font-semibold'>LinkedIn</h3>
                  <p className='text-muted-foreground mt-0.5 text-xs'>Connect &amp; message directly</p>
                </div>
              </a>

              <a
                href='https://github.com/Prabhanjan008'
                target='_blank'
                rel='noreferrer'
                className='border-border bg-card hover:border-foreground/50 group flex flex-col justify-between rounded-2xl border-2 p-5 transition-colors'
              >
                <div className='flex items-center justify-between'>
                  <span className='bg-muted inline-flex size-10 items-center justify-center rounded-xl'>
                    <Github className='size-4.5' />
                  </span>
                  <ExternalLink className='text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                </div>
                <div className='mt-5'>
                  <h3 className='font-semibold'>GitHub</h3>
                  <p className='text-muted-foreground mt-0.5 text-xs'>Explore code &amp; collaborate</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-border border-t py-8'>
        <div className='text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm sm:px-6 lg:px-8'>
          <p>&copy; {new Date().getFullYear()} Prabhanjan More. All rights reserved.</p>
          <a href='/Prabhanjan_More_Resume.pdf' target='_blank' rel='noreferrer' className='hover:text-foreground transition-colors'>
            View Resume (PDF)
          </a>
        </div>
      </footer>
      </div>
    </div>
  )
}
