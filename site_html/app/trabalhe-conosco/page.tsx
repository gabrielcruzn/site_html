"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Instagram, MessageCircle, ArrowLeft, Users, Target, Award, Clock } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

export default function TrabalheConosco() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -100px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
          entry.target.classList.remove("animate-fade-out-down")
        } else {
          entry.target.classList.remove("animate-fade-in-up")
          entry.target.classList.add("animate-fade-out-down")
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(".scroll-animate")
    animatedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[#002B5C] text-white">
      {/* Header */}
      <header className="px-4 py-4 lg:px-8 fixed top-0 left-0 right-0 bg-[#002B5C]/95 backdrop-blur-sm z-40 border-b border-white/10">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 hover:text-[#F26522] transition-colors duration-300">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">Voltar</span>
            </Link>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-g4uqImPzVsqQHkcJxlaE1nOnVQWdDZ.png"
              alt="Soluthi Energy"
              className="h-12 transition-transform duration-300 hover:scale-110"
            />
          </div>
          <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F26522]/30">
            SIMULE SEU PROJETO
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-20 lg:px-8 pt-32 scroll-animate">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Trabalhe <span className="text-[#F26522]">Conosco</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Faça parte da revolução da energia solar e construa um futuro mais sustentável
          </p>
        </div>
      </section>

      {/* Company Culture Section */}
      <section className="px-4 py-20 lg:px-8 bg-[#001A3D] scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Por que trabalhar na <span className="text-[#F26522]">Soluthi Energy</span>?
            </h2>
            <div className="w-24 h-1 bg-[#F26522] mx-auto mb-8"></div>
          </div>

          {/* Placeholder for company description */}
          <div className="bg-white/5 rounded-lg p-8 mb-12 scroll-animate">
            <h3 className="text-2xl font-bold text-[#F26522] mb-4">Nossa Cultura</h3>
            <div className="space-y-4 text-gray-300">
              <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-600 rounded animate-pulse w-5/6"></div>
              <div className="h-4 bg-gray-600 rounded animate-pulse w-4/5"></div>
              <div className="h-4 bg-gray-600 rounded animate-pulse w-3/4"></div>
            </div>
            <p className="text-sm text-[#F26522] mt-4 italic">* Descrição da cultura da empresa será adicionada aqui</p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 scroll-animate">
            <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                Equipe Unida
              </h3>
              <p className="text-sm text-gray-300">Trabalhe com profissionais apaixonados por energia sustentável</p>
            </div>

            <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                Crescimento
              </h3>
              <p className="text-sm text-gray-300">Oportunidades de desenvolvimento profissional e pessoal</p>
            </div>

            <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                Reconhecimento
              </h3>
              <p className="text-sm text-gray-300">Valorizamos e reconhecemos o talento e dedicação</p>
            </div>

            <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                Flexibilidade
              </h3>
              <p className="text-sm text-gray-300">Ambiente de trabalho que valoriza o equilíbrio vida-trabalho</p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="px-4 py-20 lg:px-8 scroll-animate">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Vagas <span className="text-[#F26522]">Disponíveis</span>
            </h2>
            <p className="text-gray-300 text-lg">Encontre a oportunidade perfeita para sua carreira</p>
          </div>

          {/* Placeholder for job listings */}
          <div className="space-y-6 scroll-animate">
            {/* Job Card Placeholder 1 */}
            <div className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border border-white/10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="h-6 bg-gray-600 rounded animate-pulse w-48 mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded animate-pulse w-32"></div>
                </div>
                <div className="h-8 bg-[#F26522] rounded animate-pulse w-24"></div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-3 bg-gray-600 rounded animate-pulse"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-5/6"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-4/5"></div>
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-600 rounded animate-pulse w-24"></div>
                <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105">
                  Ver Detalhes
                </Button>
              </div>
            </div>

            {/* Job Card Placeholder 2 */}
            <div className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border border-white/10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="h-6 bg-gray-600 rounded animate-pulse w-56 mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded animate-pulse w-28"></div>
                </div>
                <div className="h-8 bg-[#F26522] rounded animate-pulse w-24"></div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-3 bg-gray-600 rounded animate-pulse"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-4/5"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-5/6"></div>
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-600 rounded animate-pulse w-32"></div>
                <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105">
                  Ver Detalhes
                </Button>
              </div>
            </div>

            {/* Job Card Placeholder 3 */}
            <div className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border border-white/10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="h-6 bg-gray-600 rounded animate-pulse w-44 mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded animate-pulse w-36"></div>
                </div>
                <div className="h-8 bg-[#F26522] rounded animate-pulse w-24"></div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="h-3 bg-gray-600 rounded animate-pulse"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-3/4"></div>
                <div className="h-3 bg-gray-600 rounded animate-pulse w-5/6"></div>
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-600 rounded animate-pulse w-28"></div>
                <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105">
                  Ver Detalhes
                </Button>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-[#F26522] italic">* Vagas específicas serão adicionadas aqui</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-20 lg:px-8 bg-[#001A3D] scroll-animate">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Não encontrou a vaga ideal?</h2>
          <p className="text-gray-300 text-lg mb-8">Envie seu currículo e faça parte do nosso banco de talentos</p>
          <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#F26522]/40 hover:-translate-y-1">
            ENVIAR CURRÍCULO
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001A3D] px-4 py-12 lg:px-8 scroll-animate border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7TFtpICtbZWuxOkH6nEl0trMIgTKCi.png"
                alt="Soluthi Energy"
                className="h-12 mb-4 transition-transform duration-300 hover:scale-110"
              />
            </div>

            <div>
              <h3 className="text-[#F26522] font-bold mb-2">Contatos</h3>
              <p className="text-sm hover:text-[#F26522] transition-colors duration-300 cursor-pointer">
                contato@soluthi energy.com.br
              </p>
            </div>

            <div>
              <h3 className="text-[#F26522] font-bold mb-2">Redes sociais</h3>
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 hover:text-[#F26522] cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1" />
                <Instagram className="w-5 h-5 hover:text-[#F26522] cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-1" />
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button className="bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-pulse hover:animate-none">
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
