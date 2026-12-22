import HeroSection from '@/components/sections/HeroSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import AboutSection from '@/components/sections/AboutSection'
import EducationSection from '@/components/sections/EducationSection'
import ContactSection from '@/components/sections/ContactSection'
import BookACallSection from '@/components/sections/BookACallSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <AboutSection />
      <EducationSection />
      <ContactSection />
      <BookACallSection />
      <Footer />
    </div>
  )
}
