"use client"

import { Button } from "@/components/ui/button"
import { Play, Volume2, Settings, Maximize, Minimize, Facebook, Instagram, MessageCircle } from "lucide-react"
import { useState, useEffect } from "react"

export default function Home() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = () => {
    const videoContainer = document.getElementById("video-container")
    if (!videoContainer) return

    if (!isFullscreen) {
      // Enter fullscreen
      if (videoContainer.requestFullscreen) {
        videoContainer.requestFullscreen()
      } else if ((videoContainer as any).webkitRequestFullscreen) {
        ;(videoContainer as any).webkitRequestFullscreen()
      } else if ((videoContainer as any).msRequestFullscreen) {
        ;(videoContainer as any).msRequestFullscreen()
      }
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen()
      } else if ((document as any).webkitExitFullscreen) {
        ;(document as any).webkitExitFullscreen()
      } else if ((document as any).msExitFullscreen) {
        ;(document as any).msExitFullscreen()
      }
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange)
    document.addEventListener("msfullscreenchange", handleFullscreenChange)

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange)
      document.removeEventListener("msfullscreenchange", handleFullscreenChange)
    }
  }, [])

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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#002B5C] text-white">
      {/* Header */}
      <header className="px-4 py-4 lg:px-8 fixed top-0 left-0 right-0 bg-[#002B5C]/95 backdrop-blur-sm z-40 border-b border-white/10">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-g4uqImPzVsqQHkcJxlaE1nOnVQWdDZ.png"
              alt="Soluthi Energy"
              className="h-12 transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm">
            <button
              onClick={() => scrollToSection("inicio")}
              className="relative hover:text-[#F26522] transition-all duration-300 hover:scale-105 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#F26522] after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="relative hover:text-[#F26522] transition-all duration-300 hover:scale-105 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#F26522] after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
            >
              Sobre nós
            </button>
            <button
              onClick={() => scrollToSection("unidades")}
              className="relative hover:text-[#F26522] transition-all duration-300 hover:scale-105 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#F26522] after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
            >
              Unidades
            </button>
            <a
              href="/trabalhe-conosco"
              className="relative hover:text-[#F26522] transition-all duration-300 hover:scale-105 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#F26522] after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
            >
              Trabalhe Conosco
            </a>
            <button
              onClick={() => scrollToSection("contato")}
              className="relative hover:text-[#F26522] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F26522]/30"
            >
              Contato
            </button>
          </div>
          <a
            href="/simule-seu-projeto"
            className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#F26522]/30 inline-block"
          >
            SIMULE SEU PROJETO
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="px-4 py-20 lg:px-8 pt-32 scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#F26522] text-lg mb-4 font-medium">Mais que energia!</p>
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              Uma marca inteligente para um consumidor de <span className="text-white">Energia Inteligente.</span>
            </h1>
          </div>

          <div className="relative">
            <div id="video-container" className="bg-black rounded-2xl overflow-hidden aspect-video relative group">
              {/* Video placeholder area */}
              <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <Play className="h-8 w-8 text-white ml-1" />
                  </div>
                </div>
              </div>

              {/* Video player controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <button className="text-white hover:text-[#F26522] transition-colors duration-200">
                      <Play className="h-5 w-5" />
                    </button>
                    <span className="text-white text-sm">--:--</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-white hover:text-[#F26522] transition-colors duration-200">
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button className="text-white hover:text-[#F26522] transition-colors duration-200">
                      <Settings className="h-4 w-4" />
                    </button>
                    <button
                      onClick={toggleFullscreen}
                      className="text-white hover:text-[#F26522] transition-colors duration-200"
                    >
                      {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-white/20 rounded-full h-1">
                  <div className="bg-[#F26522] h-1 rounded-full w-0 transition-all duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="max-w-7xl mx-auto mt-16 grid md:grid-cols-3 gap-8 scroll-animate">
          <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105">
            <div className="text-4xl lg:text-5xl font-bold text-[#F26522] mb-2 transition-all duration-300 group-hover:text-[#FF7A47] group-hover:scale-110">
              +de 6.000
            </div>
            <div className="text-lg transition-colors duration-300 group-hover:text-[#F26522]">Usinas Instaladas</div>
          </div>
          <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105">
            <div className="text-4xl lg:text-5xl font-bold text-[#F26522] mb-2 transition-all duration-300 group-hover:text-[#FF7A47] group-hover:scale-110">
              +de 35.000 <span className="text-2xl">kWp</span>
            </div>
            <div className="text-lg transition-colors duration-300 group-hover:text-[#F26522]">Potência Instalada</div>
          </div>
          <div className="text-center group cursor-pointer transition-all duration-300 hover:scale-105">
            <div className="text-4xl lg:text-5xl font-bold text-[#F26522] mb-2 transition-all duration-300 group-hover:text-[#FF7A47] group-hover:scale-110">
              R$ 36Milhões
            </div>
            <div className="text-lg transition-colors duration-300 group-hover:text-[#F26522]">
              +de 36Milhões em Economia Contínua
            </div>
          </div>
        </div>
      </section>

      {/* Energy Savings Section */}
      <section id="unidades" className="px-4 py-20 lg:px-8 bg-[#001A3D] scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#F26522] text-lg mb-4">Uma nova maneira de</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-16">ECONOMIZAR ENERGIA E DINHEIRO</h2>

          <div className="grid md:grid-cols-3 gap-8 scroll-animate">
            <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                  <div className="w-4 h-4 bg-yellow-300 rounded-full"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#F26522] transition-colors duration-300 group-hover:text-[#FF7A47]">
                De manhã
              </h3>
              <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                O sistema solar começa a gerar energia elétrica a partir do primeiro contato com a luz do dia, pela
                manhã.
              </p>
            </div>

            <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                  <div className="w-4 h-4 bg-yellow-300 rounded-full"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#F26522] transition-colors duration-300 group-hover:text-[#FF7A47]">
                Durante o dia
              </h3>
              <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                Até o final da tarde o sistema estará produzindo o suficiente para suprir a demanda elétrica diária e
                até gerar um excedente.
              </p>
            </div>

            <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-6 hover:shadow-lg">
              <div className="w-16 h-16 bg-[#F26522] rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                  <div className="w-4 h-4 bg-yellow-300 rounded-full"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#F26522] transition-colors duration-300 group-hover:text-[#FF7A47]">
                Pela noite
              </h3>
              <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                Os créditos gerados durante o dia serão usados à noite abatendo o valor excedente na conta de luz da
                concessionária.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="px-4 py-20 lg:px-8 scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-16">ATENDEMOS TODOS SETORES</h2>

          <div className="grid md:grid-cols-3 gap-8 scroll-animate">
            <div className="flex items-center space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                <img
                  src="/residential-house-solar-panels.png"
                  alt="Residências"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                  Residências
                </h3>
                <p className="text-sm transition-colors duration-300 group-hover:text-white/90">
                  Torne o futuro brilhante e deixe o sol pagar suas contas.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                <img src="/commercial-building-solar.png" alt="Empresas" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                  Empresas
                </h3>
                <p className="text-sm transition-colors duration-300 group-hover:text-white/90">
                  Temos a solução que você precisa para o seu negócio
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                <img src="/placeholder-7zzbr.png" alt="Agronegócio" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                  Agronegócio
                </h3>
                <p className="text-sm transition-colors duration-300 group-hover:text-white/90">
                  Bem-vindo a um mundo mais verde e mais brilhante.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="px-4 py-20 lg:px-8 bg-[#001A3D] scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-[#F26522]">Conheça a Soluthi Energy</h2>
            <div className="w-16 h-1 bg-[#F26522] mb-8 transition-all duration-300 hover:w-24"></div>

            <div className="space-y-6 text-sm leading-relaxed">
              <p>
                O Pensamento incorporado a missão da SOLUTHI é um: "Promover qualidade de vida com sustentabilidade e
                economia"
              </p>
              <p>
                Temos esse nome para evidenciar a nossa principal especialidade que é solucionar os problemas do cliente
                em relação à sua insatisfação no valor das contas de energia, buscando fomentar a economia e o bem-estar
                com a geração própria de energia.
              </p>
              <p>
                Acreditamos na qualidade de vida, economia e realização de sonhos por meio da independência energética
                sustentável. Estamos comprometidos a levar a melhor experiência e relacionamento com nossos clientes
                entregando uma experiência completa, desde o contato inicial ao pós-venda. Dominamos e implementamos
                estratégias de eficiência energética para fazer com que o cliente alcance o que almeja.
              </p>
            </div>
          </div>

          <div className="relative">
            <img
              src="/solar-worker-orange-hat.png"
              alt="Trabalhador Soluthi Energy"
              className="w-full h-auto rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 py-20 lg:px-8 scroll-animate border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              O que faz a <span className="text-[#F26522]">Energia Solar da Soluthi</span> valer tanto a pena?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 scroll-animate">
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
                <div className="w-12 h-12 bg-[#F26522] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                    Qualidade
                  </h3>
                  <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                    Os sistemas Soluthi têm vida útil de no mínimo 25 anos com baixíssimas manutenções, sendo necessário
                    apenas 1 ou 2 vezes no ano. Além de equipamentos de alta qualidade e uma equipe técnica pronta para
                    te atender em qualquer situação.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
                <div className="w-12 h-12 bg-[#F26522] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                  <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                    <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#F26522] mb-2 transition-colors duration-300 group-hover:text-[#FF7A47]">
                    Cuide do planeta
                  </h3>
                  <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                    A energia solar é limpa e inesgotável, não impacta nos recursos naturais ou gera poluentes. Ao
                    instalar um sistema fotovoltaico você salva em média 270 árvores de serem cortadas.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
                <div className="w-12 h-12 bg-[#F26522] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                  <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                    <span className="text-xs font-bold text-white">$</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-[#F26522] transition-colors duration-300 group-hover:text-[#FF7A47]">
                    Lucre com energia solar
                  </h3>
                  <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                    Você obtém todo o retorno do seu investimento de 3 à 5 anos, e passa no mínimo os próximos 20 anos
                    colocando no bolso o valor da economia gerada. A longo prazo o investimento supera a poupança e o
                    CDI.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5 rounded-lg p-4 hover:shadow-lg">
                <div className="w-12 h-12 bg-[#F26522] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#F26522]/30">
                  <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                    <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-[#F26522] transition-colors duration-300 group-hover:text-[#FF7A47]">
                    Valorização do imóvel
                  </h3>
                  <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                    Bancos e financiadoras apoiam o investimento em energias renováveis com linhas de crédito maiores e
                    redução da taxa de juros para pessoa física.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 scroll-animate">
            <Button className="bg-[#F26522] hover:bg-[#E55A1F] text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#F26522]/40 hover:-translate-y-1">
              TENHA ACESSO A UMA CONSULTORIA GRÁTIS
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-[#001A3D] px-4 py-12 lg:px-8 scroll-animate">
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
