"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  Code,
  Palette,
  Smartphone,
  Globe,
  ChevronDown,
  Menu,
  X,
  Send,
  Star,
  Users,
  Coffee,
  Award,
} from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  liveDemo: string
  github: string
  category: "web" | "mobile" | "design"
}

interface Skill {
  name: string
  level: number
  icon: React.ReactNode
}

interface Stat {
  icon: React.ReactNode
  value: string
  label: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.",
    image: "/placeholder.svg?height=300&width=500&text=E-Commerce+Platform",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    liveDemo: "https://demo.example.com",
    github: "https://github.com/username/ecommerce",
    category: "web",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Modern task management application with drag-and-drop functionality, real-time updates, and team collaboration features.",
    image: "/placeholder.svg?height=300&width=500&text=Task+Management+App",
    technologies: ["React", "TypeScript", "Firebase", "Framer Motion"],
    liveDemo: "https://tasks.example.com",
    github: "https://github.com/username/task-app",
    category: "web",
  },
  {
    id: 3,
    title: "Weather Mobile App",
    description:
      "Cross-platform weather application with location-based forecasts, interactive maps, and beautiful animations.",
    image: "/placeholder.svg?height=300&width=500&text=Weather+Mobile+App",
    technologies: ["React Native", "TypeScript", "OpenWeather API"],
    liveDemo: "https://weather.example.com",
    github: "https://github.com/username/weather-app",
    category: "mobile",
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "Responsive portfolio website with modern design, smooth animations, and optimized performance.",
    image: "/placeholder.svg?height=300&width=500&text=Portfolio+Website",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveDemo: "https://portfolio.example.com",
    github: "https://github.com/username/portfolio",
    category: "web",
  },
  {
    id: 5,
    title: "Brand Identity Design",
    description:
      "Complete brand identity design including logo, color palette, typography, and brand guidelines for a tech startup.",
    image: "/placeholder.svg?height=300&width=500&text=Brand+Identity+Design",
    technologies: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    liveDemo: "https://behance.net/project",
    github: "#",
    category: "design",
  },
  {
    id: 6,
    title: "Fitness Tracker App",
    description: "Mobile fitness tracking application with workout plans, progress tracking, and social features.",
    image: "/placeholder.svg?height=300&width=500&text=Fitness+Tracker+App",
    technologies: ["React Native", "TypeScript", "Firebase", "Health Kit"],
    liveDemo: "https://fitness.example.com",
    github: "https://github.com/username/fitness-app",
    category: "mobile",
  },
]

const skills: Skill[] = [
  { name: "React", level: 95, icon: <Code className="w-6 h-6" /> },
  { name: "TypeScript", level: 90, icon: <Code className="w-6 h-6" /> },
  { name: "Node.js", level: 85, icon: <Globe className="w-6 h-6" /> },
  { name: "UI/UX Design", level: 88, icon: <Palette className="w-6 h-6" /> },
  { name: "Mobile Development", level: 82, icon: <Smartphone className="w-6 h-6" /> },
  { name: "Next.js", level: 92, icon: <Globe className="w-6 h-6" /> },
]

const stats: Stat[] = [
  { icon: <Star className="w-8 h-8" />, value: "50+", label: "Projects Completed" },
  { icon: <Users className="w-8 h-8" />, value: "30+", label: "Happy Clients" },
  { icon: <Coffee className="w-8 h-8" />, value: "1000+", label: "Cups of Coffee" },
  { icon: <Award className="w-8 h-8" />, value: "5+", label: "Years Experience" },
]

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
}

const cardVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  hover: {
    scale: 1.05,
    y: -10,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
}

const skillBarVariants = {
  hidden: { width: 0 },
  visible: (level: number) => ({
    width: `${level}%`,
    transition: {
      duration: 1.5,
      ease: "easeOut",
      delay: 0.5,
    },
  }),
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "web" | "mobile" | "design">("all")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const { scrollYProgress } = useScroll()
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -100])
  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 })

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
    alert("Message sent successfully!")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX: pathLength }}
      />

      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -150, 0],
            y: [0, 100, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 w-full z-40 bg-black/20 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer"
            >
              Portfolio
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["home", "about", "projects", "contact"].map((section) => (
                <motion.button
                  key={section}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors relative ${
                    activeSection === section ? "text-purple-400" : "text-white hover:text-purple-300"
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-purple-400"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 space-y-4 overflow-hidden"
              >
                {["home", "about", "projects", "contact"].map((section, index) => (
                  <motion.button
                    key={section}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left capitalize text-white hover:text-purple-300 transition-colors py-2"
                  >
                    {section}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative">
        <motion.div style={{ y: yRange }} className="container mx-auto px-4 text-center relative z-10">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1 cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="text-4xl font-bold text-white"
                >
                  JD
                </motion.span>
              </div>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-white">
              <motion.span initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                John{" "}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              >
                Developer
              </motion.span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
              Full-Stack Developer & UI/UX Designer passionate about creating amazing digital experiences
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => scrollToSection("projects")}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-purple-500/25"
                >
                  View My Work
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  onClick={() => scrollToSection("contact")}
                  className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 rounded-full text-lg font-semibold"
                >
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center space-x-6 mt-8">
              {[
                { icon: <Github className="w-6 h-6" />, href: "#" },
                { icon: <Linkedin className="w-6 h-6" />, href: "#" },
                { icon: <Mail className="w-6 h-6" />, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.3, rotate: 15, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-16"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                About{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
              </h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                I'm a passionate full-stack developer with 5+ years of experience creating digital solutions that make a
                difference. I love turning complex problems into simple, beautiful, and intuitive designs.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-purple-400 mb-4 flex justify-center"
                  >
                    {stat.icon}
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-3xl font-bold text-white mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills */}
            <motion.div variants={itemVariants} className="space-y-8">
              <h3 className="text-3xl font-bold text-white text-center">Skills & Expertise</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <motion.div whileHover={{ scale: 1.2, rotate: 10 }} className="text-purple-400">
                          {skill.icon}
                        </motion.div>
                        <span className="text-white font-semibold">{skill.name}</span>
                      </div>
                      <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-gray-400"
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        variants={skillBarVariants}
                        initial="hidden"
                        whileInView="visible"
                        custom={skill.level}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                My{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Here are some of my recent projects that showcase my skills and passion for development.
              </p>
            </motion.div>

            {/* Filter Buttons */}
            <motion.div variants={itemVariants} className="flex justify-center space-x-4 flex-wrap gap-2">
              {["all", "web", "mobile", "design"].map((category) => (
                <motion.div key={category} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => setFilter(category as any)}
                    variant={filter === category ? "default" : "outline"}
                    className={`capitalize relative overflow-hidden ${
                      filter === category
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                        : "border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white"
                    }`}
                  >
                    {category}
                    {filter === category && (
                      <motion.div
                        layoutId="activeFilter"
                        className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 -z-10"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Button>
                </motion.div>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="wait">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    whileHover="hover"
                    transition={{ delay: index * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <Card className="bg-white/5 backdrop-blur-sm border-white/10 overflow-hidden hover:border-purple-400/50 transition-all duration-300 h-full">
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-48 object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="absolute bottom-4 left-4 right-4"
                        >
                          <div className="flex space-x-2">
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button size="sm" asChild className="bg-white/20 backdrop-blur-sm hover:bg-white/30">
                                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-1" />
                                  Demo
                                </a>
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button
                                size="sm"
                                variant="outline"
                                asChild
                                className="border-white/30 text-white hover:bg-white/20 bg-transparent"
                              >
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                  <Github className="w-4 h-4 mr-1" />
                                  Code
                                </a>
                              </Button>
                            </motion.div>
                          </div>
                        </motion.div>
                      </div>
                      <CardContent className="p-6">
                        <motion.h3
                          whileHover={{ x: 5 }}
                          className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-200"
                        >
                          {project.title}
                        </motion.h3>
                        <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <motion.div key={techIndex} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                              <Badge
                                variant="secondary"
                                className="bg-purple-500/20 text-purple-300 border-purple-500/30 hover:bg-purple-500/30 transition-colors duration-200 cursor-pointer"
                              >
                                {tech}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Get In{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-gray-300 text-lg">Ready to work together? Let's create something amazing!</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div variants={itemVariants} className="space-y-8">
                <div className="space-y-6">
                  {[
                    { icon: <Mail className="w-6 h-6" />, label: "Email", value: "john@example.com" },
                    { icon: <Phone className="w-6 h-6" />, label: "Phone", value: "+1 (555) 123-4567" },
                    { icon: <MapPin className="w-6 h-6" />, label: "Location", value: "New York, NY" },
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      variants={cardVariants}
                      whileHover="hover"
                      className="flex items-center space-x-4 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 cursor-pointer"
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="text-purple-400"
                      >
                        {contact.icon}
                      </motion.div>
                      <div>
                        <div className="text-gray-400 text-sm">{contact.label}</div>
                        <div className="text-white font-semibold">{contact.value}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  variants={cardVariants}
                  whileHover="hover"
                  className="p-6 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 cursor-pointer"
                >
                  <h3 className="text-xl font-bold text-white mb-4">Let's Connect!</h3>
                  <p className="text-gray-300 mb-4">
                    I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd
                    like to work together!
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      asChild
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      <a href="/resume.pdf" download>
                        <Download className="w-4 h-4 mr-2" />
                        Download Resume
                      </a>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div variants={itemVariants}>
                <motion.div
                  variants={cardVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/5 backdrop-blur-sm border-white/10 rounded-lg p-6 border"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-white font-semibold mb-2">Name</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-purple-400 transition-colors duration-200"
                        placeholder="Your name"
                        required
                      />
                    </motion.div>
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-purple-400 transition-colors duration-200"
                        placeholder="your@email.com"
                        required
                      />
                    </motion.div>
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-white font-semibold mb-2">Message</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 min-h-[120px] focus:border-purple-400 transition-colors duration-200"
                        placeholder="Tell me about your project..."
                        required
                      />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 shadow-lg hover:shadow-purple-500/25"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </Button>
                    </motion.div>
                  </form>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-8 border-t border-white/10"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="text-gray-400 mb-4 md:mb-0"
            >
              © 2024 John Developer. All rights reserved.
            </motion.div>
            <motion.div initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="flex space-x-6">
              {[
                { icon: <Github className="w-5 h-5" />, href: "#" },
                { icon: <Linkedin className="w-5 h-5" />, href: "#" },
                { icon: <Mail className="w-5 h-5" />, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.3, rotate: 15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
