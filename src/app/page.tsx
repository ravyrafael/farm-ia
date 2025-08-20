import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">FarmDu.IA</h1>
            </div>
            <Link
              href="/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Inteligência Artificial para sua{" "}
            <span className="text-blue-600">Farmácia</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Revolucione o atendimento farmacêutico com análises inteligentes de
            receitas e exames. Ofereça recomendações personalizadas e melhore a
            experiência dos seus clientes.
          </p>
          <Link
            href="/login"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-block"
          >
            Começar Agora
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Como a FarmDu.IA pode ajudar sua farmácia
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">
                Análise de Receitas
              </h4>
              <p className="text-gray-600">
                Identifique interações medicamentosas e sugira produtos
                complementares automaticamente.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">
                Interpretação de Exames
              </h4>
              <p className="text-gray-600">
                Analise resultados laboratoriais e recomende suplementos
                baseados nos dados.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">
                Atendimento Inteligente
              </h4>
              <p className="text-gray-600">
                Chat interativo que orienta farmacêuticos com recomendações
                personalizadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Benefícios para sua Farmácia
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-4 text-green-600">
                💰 Aumento das Vendas
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Recomendações automáticas de produtos complementares</li>
                <li>• Identificação de oportunidades de venda cruzada</li>
                <li>• Sugestões baseadas em perfil do cliente</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-4 text-blue-600">
                ⚡ Eficiência Operacional
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Redução do tempo de atendimento</li>
                <li>• Automatização de análises complexas</li>
                <li>• Padronização do atendimento farmacêutico</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-4 text-purple-600">
                🎯 Atendimento Personalizado
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Recomendações baseadas em histórico</li>
                <li>• Alertas sobre interações medicamentosas</li>
                <li>• Orientações farmacêuticas precisas</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-4 text-red-600">
                🛡️ Segurança e Confiabilidade
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Validação automática de prescrições</li>
                <li>• Alertas de segurança em tempo real</li>
                <li>• Backup de todas as interações</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Pronto para revolucionar sua farmácia?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Comece hoje mesmo e veja os resultados em poucos dias.
          </p>
          <Link
            href="/login"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Começar Gratuitamente
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 FarmDu.IA. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
