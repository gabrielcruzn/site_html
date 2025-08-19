"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function SimuleSeuProjeto() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    cidade: "",
    estado: "TO",
    valorConta: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui será implementada a lógica de envio do formulário
    console.log("Dados do formulário:", formData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002B5C] via-[#003A75] to-[#002B5C] text-white">
      {/* Header */}
      <header className="px-4 py-4 lg:px-8">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center">
            <a href="/">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-g4uqImPzVsqQHkcJxlaE1nOnVQWdDZ.png"
                alt="Soluthi Energy"
                className="h-12 transition-transform duration-300 hover:scale-110"
              />
            </a>
          </div>
          <a href="/" className="text-white hover:text-[#F26522] transition-colors duration-300">
            ← Voltar ao site
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <div className="px-4 py-12 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Simule aqui o<br />
                seu <span className="text-[#F26522]">Projeto.</span>
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <p className="text-xl lg:text-2xl">Receba uma proposta personalizada para você</p>
              <div className="flex items-center">
                <div className="w-16 h-0.5 bg-[#F26522]"></div>
                <div className="w-0 h-0 border-l-[20px] border-l-[#F26522] border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-2"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-[#001A3D] rounded-2xl p-8 shadow-2xl border border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Nome <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Digite seu nome completo"
                  className="w-full px-4 py-3 bg-white text-black rounded-lg border border-gray-300 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 outline-none transition-all duration-300"
                  required
                />
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Telefone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  placeholder="Digite seu telefone com DDD"
                  className="w-full px-4 py-3 bg-white text-black rounded-lg border border-gray-300 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 outline-none transition-all duration-300"
                  required
                />
              </div>

              {/* Cidade e Estado */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Cidade <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    placeholder="Escreva o nome da sua cidade"
                    className="w-full px-4 py-3 bg-white text-black rounded-lg border border-gray-300 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 outline-none transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Estado <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white text-black rounded-lg border border-gray-300 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 outline-none transition-all duration-300"
                    required
                  >
                    <option value="TO">TO</option>
                    <option value="AC">AC</option>
                    <option value="AL">AL</option>
                    <option value="AP">AP</option>
                    <option value="AM">AM</option>
                    <option value="BA">BA</option>
                    <option value="CE">CE</option>
                    <option value="DF">DF</option>
                    <option value="ES">ES</option>
                    <option value="GO">GO</option>
                    <option value="MA">MA</option>
                    <option value="MT">MT</option>
                    <option value="MS">MS</option>
                    <option value="MG">MG</option>
                    <option value="PA">PA</option>
                    <option value="PB">PB</option>
                    <option value="PR">PR</option>
                    <option value="PE">PE</option>
                    <option value="PI">PI</option>
                    <option value="RJ">RJ</option>
                    <option value="RN">RN</option>
                    <option value="RS">RS</option>
                    <option value="RO">RO</option>
                    <option value="RR">RR</option>
                    <option value="SC">SC</option>
                    <option value="SP">SP</option>
                    <option value="SE">SE</option>
                  </select>
                </div>
              </div>

              {/* Valor da Conta */}
              <div>
                <label className="block text-sm font-medium mb-4">
                  Qual o valor médio da sua conta de energia? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors duration-300">
                    <input
                      type="radio"
                      name="valorConta"
                      value="300-500"
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#F26522] border-gray-300 focus:ring-[#F26522]"
                      required
                    />
                    <span>De R$ 300,00 a R$ 500,00</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors duration-300">
                    <input
                      type="radio"
                      name="valorConta"
                      value="500-800"
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#F26522] border-gray-300 focus:ring-[#F26522]"
                      required
                    />
                    <span>De R$ 500,00 a R$ 800,00</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors duration-300">
                    <input
                      type="radio"
                      name="valorConta"
                      value="800-1500"
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#F26522] border-gray-300 focus:ring-[#F26522]"
                      required
                    />
                    <span>De R$ 800,00 a R$ 1.500,00</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors duration-300">
                    <input
                      type="radio"
                      name="valorConta"
                      value="1500+"
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#F26522] border-gray-300 focus:ring-[#F26522]"
                      required
                    />
                    <span>Acima de R$ 1.500,00</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/30"
              >
                ACESSAR O ORÇAMENTO AGORA
              </Button>

              {/* WhatsApp Note */}
              <p className="text-center text-sm text-gray-300 mt-4">* Você será atendido(a) pelo WhatsApp</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
