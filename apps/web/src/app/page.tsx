import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Kassa SaaS</h1>
              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">BETA</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-500 hover:text-gray-900">Funktioner</a>
              <a href="#pricing" className="text-gray-500 hover:text-gray-900">Priser</a>
              <a href="#contact" className="text-gray-500 hover:text-gray-900">Kontakt</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-6xl">
            Modernt kassasystem<br />
            <span className="text-blue-600">som faktiskt fungerar</span>
          </h2>
          <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto">
            Billigare och enklare än Trivec/Onslip. Byggd för svenska småföretagare inom mat, restaurang och events.
          </p>
          
          <div className="mt-10 flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Kom på väntelistan
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Se demo
            </button>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💳</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Modern POS</h3>
            <p className="text-gray-500">iPad-optimerad kassaklient med snabb och intuitiv design för ditt team.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-funktioner</h3>
            <p className="text-gray-500">Smart lagerhantering och automatisk bokföring som sparar tid.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🇸🇪</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Svenskt fokus</h3>
            <p className="text-gray-500">Swish, Fortnox, Kivra och svensk support på riktigt svenska.</p>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Varför välja oss över konkurrenterna?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">❌ Problem med nuvarande lösningar:</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• iZettle — Begränsad lagerhantering</li>
                <li>• SumUp — Inga restaurangfunktioner</li> 
                <li>• Trivec — Dyrt och gammalmodigt (1500-3000 SEK/mån)</li>
                <li>• Onslip — OK men fortfarande dyrt (500-1500 SEK/mån)</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">✅ Vår lösning:</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>299-699 SEK/mån</strong> (transparent prissättning)</li>
                <li>• Modern iPad-first design</li>
                <li>• AI-driven lager och bokföring</li>
                <li>• Fullständiga restaurangfunktioner</li>
                <li>• Svensk support och integrationer</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Waitlist CTA */}
        <div className="mt-16 text-center bg-blue-600 text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">Kom på väntelistan idag</h3>
          <p className="mb-6 text-blue-100">
            Lansering Q2 2026. Tidiga användare får 50% rabatt första året.
          </p>
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="din@email.se"
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-900"
            />
            <button className="bg-blue-800 px-6 py-3 rounded-r-lg font-semibold hover:bg-blue-900 transition-colors">
              Registrera
            </button>
          </div>
        </div>

        {/* Development Status */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            🚧 Under utveckling • Skapad 2026-02-14 • 
            <a href="https://github.com/diffen77/kassa-saas" className="text-blue-600 hover:underline ml-1">
              GitHub →
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}