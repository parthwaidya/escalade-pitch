import { Database, MessageSquare, BarChart3, Eye, CheckCircle2, TrendingUp, Cog, Truck, Users, ArrowRight } from 'lucide-react';
import logo from 'figma:asset/f542d03f7bc82242642fc4bb113c35c407a3fefc.png';
import logoMonogram from 'figma:asset/cd4ef48cfed70b983cb581b1a0cb91a46aea1775.png';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="flex items-start justify-between gap-8">
            <div className="flex-1 space-y-6">
              <img src={logo} alt="Escalade Labs" className="h-12" />
              <h1 className="text-gray-900 max-w-2xl">AI-Powered Decision Intelligence Platform</h1>
              <p className="text-gray-600 max-w-xl">
                Empowering business managers to generate insights from enterprise data and make decisions without depending on analysts or static BI dashboards.
              </p>
            </div>
            <div className="hidden lg:block bg-gradient-to-br from-[#0F5959] to-[#135D5B] rounded-xl p-8 text-white min-w-[240px]">
              <div className="space-y-2">
                <p className="opacity-90">Startup Stage</p>
                <p className="text-lg">Prototype → MVP</p>
                <div className="pt-4 border-t border-white/20 mt-4">
                  <p className="opacity-90">Seeking</p>
                  <p>Seed Funding</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-12 space-y-12">
        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section 1 - The Problem */}
          <section className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <h2 className="text-gray-900 mb-6 pb-3 border-b border-slate-200">The Problem</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-[#EF3E42] mt-1">×</span>
                <span>Enterprise data is fragmented across tools and teams</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EF3E42] mt-1">×</span>
                <span>Business decisions are slow and analyst-dependent</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EF3E42] mt-1">×</span>
                <span>Dashboards and reports become outdated quickly</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#EF3E42] mt-1">×</span>
                <span>Managers struggle to move from data to decisions</span>
              </li>
            </ul>
          </section>

          {/* Section 2 - The Solution */}
          <section className="bg-gradient-to-br from-[#0F5959] to-[#135D5B] text-white rounded-xl p-8 shadow-lg">
            <h2 className="mb-6 pb-3 border-b border-white/20">Our Solution</h2>
            <p className="mb-6 opacity-95">
              An AI-driven decision intelligence platform that transforms how business teams interact with enterprise data.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Unified access to structured and unstructured data</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Natural-language conversational analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Real-time visual insights and AI-powered recommendations</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Section 3 - How It Works */}
        <section className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-gray-900 mb-8 text-center">How It Works</h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex flex-col items-center text-center space-y-3 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0F5959] to-[#135D5B] flex items-center justify-center shadow-md">
                <Database className="w-7 h-7 text-white" />
              </div>
              <span className="text-gray-900">Connect</span>
            </div>
            <ArrowRight className="w-6 h-6 text-[#0F5959] rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center space-y-3 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#EF3E42] to-[#E02B30] flex items-center justify-center shadow-md">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <span className="text-gray-900">Ask</span>
            </div>
            <ArrowRight className="w-6 h-6 text-[#0F5959] rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center space-y-3 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0F5959] to-[#135D5B] flex items-center justify-center shadow-md">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <span className="text-gray-900">Analyse</span>
            </div>
            <ArrowRight className="w-6 h-6 text-[#0F5959] rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center space-y-3 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#EF3E42] to-[#E02B30] flex items-center justify-center shadow-md">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <span className="text-gray-900">Visualise</span>
            </div>
            <ArrowRight className="w-6 h-6 text-[#0F5959] rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center space-y-3 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0F5959] to-[#135D5B] flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <span className="text-gray-900">Decide</span>
            </div>
          </div>
        </section>

        {/* Section 4 - Key Use Cases */}
        <section>
          <h2 className="text-gray-900 mb-6">Key Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border-l-4 border-[#0F5959] rounded-lg p-6 space-y-2 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#0F5959]" />
                <h3 className="text-gray-900">Sales</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Forecasting, pipeline and pricing insights → faster revenue decisions
              </p>
            </div>
            <div className="bg-white border-l-4 border-[#EF3E42] rounded-lg p-6 space-y-2 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <Cog className="w-6 h-6 text-[#EF3E42]" />
                <h3 className="text-gray-900">Operations</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Process optimisation, cost and capacity insights → improved efficiency
              </p>
            </div>
            <div className="bg-white border-l-4 border-[#0F5959] rounded-lg p-6 space-y-2 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-[#0F5959]" />
                <h3 className="text-gray-900">Supply Chain</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Demand forecasting, risk detection → stronger resilience
              </p>
            </div>
            <div className="bg-white border-l-4 border-[#EF3E42] rounded-lg p-6 space-y-2 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-[#EF3E42]" />
                <h3 className="text-gray-900">Marketing & Customer</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Churn and journey insights → better retention and ROI
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Grid - Why It Matters & Current Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section 5 - Why It Matters */}
          <section className="lg:col-span-2 bg-slate-900 text-white rounded-xl p-8 shadow-lg">
            <h2 className="mb-6 pb-3 border-b border-white/10">Why This Matters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0F5959]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#0F5959] bg-[#0F5959] bg-clip-text" style={{ WebkitTextFillColor: '#4FD1C5' }}>✓</span>
                  </div>
                  <span>Reduces dependency on BI analysts</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0F5959]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#0F5959]" style={{ color: '#4FD1C5' }}>✓</span>
                  </div>
                  <span>Shortens data-to-decision cycles</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0F5959]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span style={{ color: '#4FD1C5' }}>✓</span>
                  </div>
                  <span>Makes enterprise data accessible to managers</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0F5959]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span style={{ color: '#4FD1C5' }}>✓</span>
                  </div>
                  <span>Always-live insights instead of static dashboards</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6 - Current Stage & Ask */}
          <section className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-[#0F5959] mb-4 text-sm uppercase tracking-wide">Current Status</h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>✓ Working prototype</li>
                <li>✓ MVP in development</li>
                <li>✓ GTM preparation</li>
              </ul>
            </div>
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-[#EF3E42] mb-4 text-sm uppercase tracking-wide">We're Seeking</h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>• Incubation support</li>
                <li> Seed funding (SISFS)</li>
                <li>• Mentorship & ecosystem</li>
              </ul>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={logoMonogram} alt="Escalade Labs" className="h-10" />
              <p className="text-gray-900">[Founder Name]</p>
            </div>
            <p className="text-gray-600 italic">
              Happy to share a short deck and live product demo
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}