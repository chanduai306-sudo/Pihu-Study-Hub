import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Lightbulb, 
  PenTool, 
  User, 
  Mail, 
  Search, 
  Moon, 
  Sun, 
  Menu, 
  X,
  Github,
  Twitter,
  Instagram,
  Download,
  ArrowRight,
  ChevronRight,
  Timer,
  Brain,
  Repeat,
  ExternalLink
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

import { NOTES, TIPS, BLOG_POSTS } from './constants';
import { Note, Tip, BlogPost } from './types';

// --- Components ---

const Navbar = ({ activeSection, setActiveSection, darkMode, toggleDarkMode }: any) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'materials', label: 'Study Materials' },
    { id: 'tips', label: 'Study Tips' },
    { id: 'blog', label: 'Blog' },
    { id: 'about', label: 'About Me' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveSection('home')}>
          <div className="bg-primary p-1.5 rounded-lg">
            <BookOpen className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:inline-block">Pihu Sharma Study Hub</span>
          <span className="font-bold text-xl tracking-tight sm:hidden">Pihu Hub</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                activeSection === item.id ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
          <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b bg-background"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-lg font-medium py-2 ${
                    activeSection === item.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">Pihu Sharma Study Hub</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Empowering students with quality study materials, practical tips, and the motivation needed to excel in their academic journey.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-primary">Home</button></li>
              <li><button className="hover:text-primary">Study Materials</button></li>
              <li><button className="hover:text-primary">Study Tips</button></li>
              <li><button className="hover:text-primary">Blog</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Pihu Sharma. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-primary">Privacy Policy</button>
            <button className="hover:text-primary">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Sections ---

const Home = ({ onExplore }: { onExplore: () => void }) => {
  return (
    <div className="flex flex-col gap-20 py-10">
      <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm font-medium">
            Welcome to my Study Hub
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 font-serif">
            Hi, I'm <span className="text-primary italic">Pihu Sharma</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            I'm a student on a mission to help fellow learners excel. Here you'll find organized notes, effective study strategies, and the motivation you need to succeed.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8" onClick={onExplore}>
              Explore Notes <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              About Me
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden bg-brand-100 dark:bg-brand-900/20 relative z-10">
            <img 
              src="https://picsum.photos/seed/student-girl/800/800" 
              alt="Pihu Sharma" 
              className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal opacity-90"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-200 dark:bg-brand-800 rounded-full -z-0 blur-2xl opacity-60" />
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-300 dark:bg-brand-700 rounded-full -z-0 blur-3xl opacity-40" />
        </motion.div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4 font-serif">What You'll Find Here</h2>
            <p className="text-muted-foreground">Everything you need to boost your academic performance in one place.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: 'Quality Notes', desc: 'Subject-wise, well-organized notes for quick revision.' },
              { icon: Lightbulb, title: 'Study Tips', desc: 'Proven strategies for time management and exam prep.' },
              { icon: PenTool, title: 'Blog Articles', desc: 'Insights on student life, productivity, and motivation.' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-8 rounded-2xl border hover:shadow-lg transition-shadow"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const StudyMaterials = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('all');

  const filteredNotes = NOTES.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         note.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || note.subject.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  const subjects = ['All', ...new Set(NOTES.map(n => n.subject))];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-4 font-serif">Study Materials</h2>
          <p className="text-muted-foreground max-w-md">Browse through my collection of subject-wise notes and downloadable PDFs.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search notes..." 
            className="pl-10 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="mb-8 flex-wrap h-auto bg-transparent gap-2">
          {subjects.map(subject => (
            <TabsTrigger 
              key={subject} 
              value={subject.toLowerCase()}
              className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border"
            >
              {subject}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full flex flex-col hover:border-primary/50 transition-colors group">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 border-brand-200">
                        {note.subject}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{note.category}</span>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">{note.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{note.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto pt-0">
                    <Button variant="secondary" className="w-full rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No notes found matching your criteria.</p>
          </div>
        )}
      </Tabs>
    </div>
  );
};

const StudyTips = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Timer': return <Timer className="h-6 w-6" />;
      case 'Brain': return <Brain className="h-6 w-6" />;
      case 'Repeat': return <Repeat className="h-6 w-6" />;
      default: return <Lightbulb className="h-6 w-6" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 font-serif text-center">Study Tips & Hacks</h2>
        <p className="text-muted-foreground text-center mb-16">Smart strategies to help you study more effectively, not just harder.</p>

        <div className="grid gap-8">
          {TIPS.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-6 items-start bg-muted/20 p-8 rounded-3xl border border-transparent hover:border-primary/20 transition-all"
            >
              <div className="bg-primary text-primary-foreground p-4 rounded-2xl shrink-0">
                {getIcon(tip.icon)}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">{tip.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {tip.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold mb-8 font-serif text-center">Frequently Asked Questions</h3>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I stay focused for long hours?</AccordionTrigger>
              <AccordionContent>
                The key is not to study for hours at a stretch. Use the Pomodoro technique, stay hydrated, and ensure your study environment is free from distractions like your phone.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What is the best time to study?</AccordionTrigger>
              <AccordionContent>
                This depends on your personal circadian rhythm. Some people are night owls, while others are early birds. Experiment with both and see when you feel most alert and productive.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How to manage exam stress?</AccordionTrigger>
              <AccordionContent>
                Preparation is the best antidote to stress. Start early, make a plan, and don't forget to take breaks, exercise, and get enough sleep.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold mb-4 font-serif">Blog & Articles</h2>
      <p className="text-muted-foreground mb-12">Insights, stories, and motivation for your student journey.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <Card key={post.id} className="overflow-hidden flex flex-col hover:shadow-xl transition-shadow border-none bg-muted/20">
            <div className="aspect-video overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <CardHeader>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.author}</span>
              </div>
              <CardTitle className="leading-tight hover:text-primary cursor-pointer transition-colors">
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm line-clamp-3">
                {post.excerpt}
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button variant="link" className="p-0 h-auto text-primary font-semibold group">
                Read More <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-bold mb-6 font-serif">About Me</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Hi! I'm <span className="text-foreground font-semibold">Pihu Sharma</span>, a passionate student and a dedicated study helper. I've always believed that learning should be accessible, organized, and even fun!
              </p>
              <p>
                My journey started when I realized how much I enjoyed organizing my own study materials and helping my friends understand complex topics. This hub is an extension of that passion.
              </p>
              <p>
                My mission is to provide students with the tools and motivation they need to not just survive their academic years, but to thrive and enjoy the process of learning.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-2xl border">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-xs uppercase tracking-wider">Notes</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-2xl border">
                <div className="text-2xl font-bold text-primary">10k+</div>
                <div className="text-xs uppercase tracking-wider">Readers</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-2xl border">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-xs uppercase tracking-wider">Free</div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/pihu-about/800/1000" 
                alt="Pihu Sharma" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <section className="bg-primary/5 p-12 rounded-3xl border border-primary/10">
          <h3 className="text-2xl font-bold mb-6 text-center font-serif">My Core Values</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-background w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-primary font-bold">01</span>
              </div>
              <h4 className="font-bold mb-2">Clarity</h4>
              <p className="text-sm text-muted-foreground">Simplifying complex topics into easy-to-understand notes.</p>
            </div>
            <div className="text-center">
              <div className="bg-background w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-primary font-bold">02</span>
              </div>
              <h4 className="font-bold mb-2">Consistency</h4>
              <p className="text-sm text-muted-foreground">Building habits that lead to long-term academic success.</p>
            </div>
            <div className="text-center">
              <div className="bg-background w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-primary font-bold">03</span>
              </div>
              <h4 className="font-bold mb-2">Community</h4>
              <p className="text-sm text-muted-foreground">Supporting each other through the ups and downs of student life.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold mb-6 font-serif">Get in Touch</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Have a question about a specific topic? Want to request notes for a subject? Or just want to say hi? I'd love to hear from you!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-muted-foreground">hello@pihusharma.com</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Instagram className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Instagram</div>
                <div className="text-muted-foreground">@pihu_studyhub</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Twitter className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Twitter</div>
                <div className="text-muted-foreground">@pihusharma_edu</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-muted/20 p-8 rounded-3xl border">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div className="bg-green-100 dark:bg-green-900/20 p-4 rounded-full mb-6">
                <X className="h-10 w-10 text-green-600 rotate-45" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-muted-foreground">Thank you for reaching out. I'll get back to you as soon as possible.</p>
              <Button variant="outline" className="mt-8 rounded-full" onClick={() => setSubmitted(false)}>
                Send another message
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input placeholder="Your Name" required className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="Your Email" required className="rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Input placeholder="What is this about?" required className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <Textarea placeholder="Your message..." required className="min-h-[150px] rounded-xl" />
              </div>
              <Button type="submit" className="w-full rounded-xl py-6 text-lg">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return <Home onExplore={() => setActiveSection('materials')} />;
      case 'materials': return <StudyMaterials />;
      case 'tips': return <StudyTips />;
      case 'blog': return <Blog />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      default: return <Home onExplore={() => setActiveSection('materials')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} 
      />
      
      <main className="pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
