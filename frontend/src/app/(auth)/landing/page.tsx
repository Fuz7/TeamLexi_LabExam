"use client";
import Link from "next/link";
import Image from "next/image";
import logo from "@/resources/logo.jpg";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  GraduationCap,
  Award,
  ArrowRight,
  Menu,
  Code,
  Database,
  Users,
  BookOpen,
  Trophy,
  Star,
  Globe,
  Lightbulb,
  Target,
  Zap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { useAuth } from "@/hooks/auth";

export default function Home() {
  const { logout } = useAuth({
    middleware: "auth",
    redirectIfAuthenticated: "/login",
  });

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Image
                src={logo}
                alt="College of Computing Education Logo"
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <h1 className="text-lg font-bold text-foreground">CSG</h1>
                <p className="text-xs text-muted-foreground">
                  Computing Education
                </p>
              </div>
            </div>
            <div className="hidden md:flex  items-center space-x-8">
              <Link
                className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors"
                href="/landing"
              >
                Home
              </Link>
              <Link
                href="#about"
                className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="#programs"
                className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Programs
              </Link>
              <Link
                href="#resources"
                className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Resources
              </Link>
              <Link
                href="#testimonials"
                className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Testimonials
              </Link>
            </div>
            <Button
              size="sm"
              className="bg-primary text-white  hover:bg-primary/90"
              onClick={() => logout()}
            >
              Logout
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Award className="w-4 h-4 mr-2" />
              Announcing New Computing Programs for 2025
              <ArrowRight className="w-4 h-4 ml-2" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-balance mb-8 leading-tight">
            <span className="text-foreground">Excellence in</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-primary to-primary bg-clip-text text-transparent">
              Computing Education
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 text-balance leading-relaxed">
            Empowering the next generation of technology leaders through
            innovative programs in Information Technology, Computer Science, and
            Computing Education.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="#programs">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-lg"
              >
                Explore Programs
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="#about">
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg bg-transparent"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation First</h3>
              <p className="text-muted-foreground">
                Cutting-edge curriculum designed with industry leaders
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Career Focused</h3>
              <p className="text-muted-foreground">
                Direct pathways to high-demand tech careers
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Future Ready</h3>
              <p className="text-muted-foreground">
                Skills for tomorrow&apos;s technology landscape
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 my-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              About Our College
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              For over 25 years, the College of Computing Education has been at
              the forefront of technology education, shaping the minds that will
              build tomorrow's digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-25">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Award className="w-4 h-4 mr-2" />
                Established 1999
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                Pioneering Excellence in Computing Education
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Founded with a vision to democratize technology education, our
                college has grown from a small institution with 50 students to a
                leading center of computing excellence serving over 2,500
                students annually. We've consistently adapted our curriculum to
                meet the evolving demands of the technology industry while
                maintaining our commitment to academic rigor and practical
                application.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our faculty comprises industry veterans, renowned researchers,
                and passionate educators who bring real-world experience into
                the classroom. We believe in learning by doing, which is why our
                programs emphasize hands-on projects, internships, and
                collaborative research opportunities.
              </p>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-white/50 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      15,000+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Alumni Worldwide
                    </div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      85+
                    </div>
                    <div className="text-sm text-primary">
                      Expert Faculty
                    </div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl">
                    <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <BookOpen className="w-6 h-6 text-chart-3" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">12</div>
                    <div className="text-sm text-muted-foreground">
                      Degree Programs
                    </div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl">
                    <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Globe className="w-6 h-6 text-chart-4" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      40+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Countries Represented
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <Card className="border-0 shadow-lg bg-card text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Our Mission</h4>
              <p className="text-muted-foreground leading-relaxed">
                To provide world-class computing education that empowers
                students to become innovative leaders, critical thinkers, and
                ethical practitioners in the global technology landscape.
              </p>
            </Card>

            <Card className="border-0 shadow-lg bg-card text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Our Vision</h4>
              <p className="text-muted-foreground leading-relaxed">
                To be the premier destination for computing education,
                recognized globally for academic excellence, innovative
                research, and graduates who shape the future of technology.
              </p>
            </Card>

            <Card className="border-0 shadow-lg bg-card text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Our Values</h4>
              <p className="text-muted-foreground leading-relaxed">
                Excellence, Innovation, Integrity, Collaboration, and
                Inclusivity guide everything we do, from curriculum design to
                student support and community engagement.
              </p>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
              Accreditation & Recognition
            </h3>
            <p className="text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Our programs are accredited by the Computing Accreditation
              Commission of ABET and recognized by leading industry
              organizations. We maintain partnerships with top technology
              companies and research institutions worldwide.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-semibold text-foreground">
                  ABET Accredited
                </div>
                <div className="text-muted-foreground">Computing Programs</div>
              </div>
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-semibold text-foreground">IEEE Member</div>
                <div className="text-muted-foreground">
                  Professional Society
                </div>
              </div>
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-semibold text-foreground">
                  ACM Partnership
                </div>
                <div className="text-muted-foreground">Computing Machinery</div>
              </div>
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-semibold text-foreground">NSF Grants</div>
                <div className="text-muted-foreground">Research Funding</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="resources" className="py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              World-Class Resources
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access cutting-edge facilities and resources designed to enhance
              your learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Modern Learning Labs
                  </h3>
                  <p className="text-muted-foreground">
                    State-of-the-art computer labs with the latest hardware and
                    software for hands-on learning.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 " />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Industry Mentorship
                  </h3>
                  <p className="text-muted-foreground">
                    Connect with professionals from leading tech companies for
                    guidance and career development.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Global Partnerships
                  </h3>
                  <p className="text-muted-foreground">
                    Study abroad opportunities and international collaborations
                    with top universities worldwide.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  Award-Winning Programs
                </h3>
                <p className="text-muted-foreground mb-6">
                  Recognized nationally for excellence in computing education
                  and student outcomes.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="font-semibold">Best CS Program</div>
                    <div className="text-muted-foreground">2024</div>
                  </div>
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="font-semibold">Innovation Award</div>
                    <div className="text-muted-foreground">2023</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Leading Programs in Technology
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive curriculum prepares students for successful
              careers in the rapidly evolving tech industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-card hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  Information Technology
                </CardTitle>
                <CardDescription>
                  Master modern IT infrastructure, cybersecurity, and system
                  administration with hands-on experience.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Network Security & Administration</li>
                  <li>• Cloud Computing & DevOps</li>
                  <li>• Database Management</li>
                  <li>• IT Project Management</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Database className="w-6 h-6 text-" />
                </div>
                <CardTitle className="text-xl">Computer Science</CardTitle>
                <CardDescription>
                  Develop strong programming foundations and advanced
                  problem-solving skills for software development.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Software Engineering</li>
                  <li>• Data Structures & Algorithms</li>
                  <li>• Machine Learning & AI</li>
                  <li>• Mobile App Development</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-chart-3/20 transition-colors">
                  <GraduationCap className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-xl">Computing Education</CardTitle>
                <CardDescription>
                  Prepare to teach and inspire the next generation of computing
                  professionals and innovators.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Curriculum Development</li>
                  <li>• Educational Technology</li>
                  <li>• Assessment & Evaluation</li>
                  <li>• Research Methods</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Student Success Stories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from our graduates who are making their mark in the
              technology industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold">Alex Rodriguez</h4>
                    <p className="text-sm text-muted-foreground">
                      Software Engineer at Google
                    </p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  &quot;The hands-on approach and industry connections helped me
                  land my dream job right after graduation.&quot;
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold">Sarah Chen</h4>
                    <p className="text-sm text-muted-foreground">
                      Cybersecurity Analyst at Microsoft
                    </p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  &quot;The cybersecurity program gave me the skills and
                  confidence to protect organizations from threats.&quot;
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    M
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold">Marcus Johnson</h4>
                    <p className="text-sm text-muted-foreground">
                      Tech Educator & Startup Founder
                    </p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  &quot;The education track prepared me to teach and eventually
                  start my own EdTech company.&quot;
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">
                Graduate Employment Rate
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">2,500+</div>
              <div className="text-sm text-primary">Active Students</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chart-3">150+</div>
              <div className="text-sm text-muted-foreground">
                Industry Partners
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-chart-4">25</div>
              <div className="text-sm text-muted-foreground">
                Years of Excellence
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="apply"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-primary/90 text-primary-foreground"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl text-white/95 font-bold mb-6">
            Ready to Shape the Future of Technology?
          </h2>
          <p className="text-lg mb-8 text-white/95">
            Join our community of innovators, educators, and technology leaders.
            Start your journey in computing education today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="secondary"
                className="px-8 py-3 text-lg"
              >
                Apply Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="secondary"
              className="px-8 py-3 text-lg border-primary-foreground/20 text-black/90  bg-white"
            >
              Schedule a Visit
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5" fill="white" />
              </div>
              <div>
                <div className="font-semibold text-white/90">Call Us</div>
                <div className="text-white/90">(555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-white/90">Email Us</div>
                <div className=" text-white/80">
                  admissions@csg.edu
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-white/90">Visit Us</div>
                <div className="text-white/80">
                  123 Tech Campus Dr.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <Image
                src={logo}
                alt="College Logo"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div>
                <div className="font-semibold text-foreground">
                  College of Computing Education
                </div>
                <div className="text-sm text-muted-foreground">
                  Excellence in Technology Education
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <Link
                href="#"
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="hover:text-foreground transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 College of Computing Education. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
