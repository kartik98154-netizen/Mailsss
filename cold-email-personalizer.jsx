import React, { useState } from 'react';
import { Copy, Loader, Zap, Target, Mail } from 'lucide-react';

export default function ColdEmailPersonalizer() {
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [companyUrl, setCompanyUrl] = useState('');
  const [yourName, setYourName] = useState('');
  const [emailContext, setEmailContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [emails, setEmails] = useState(null);
  const [activeTab, setActiveTab] = useState('variant-1');
  const [copied, setCopied] = useState(null);

  const generateEmails = async () => {
    if (!linkedinUrl && !companyUrl) {
      alert('Please enter either a LinkedIn profile or company URL');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Generate 3 different personalized cold email variants. Requirements:
- LinkedIn Profile: ${linkedinUrl || 'Not provided'}
- Company Website: ${companyUrl || 'Not provided'}
- Sender Name: ${yourName || 'Sales Professional'}
- Additional Context: ${emailContext || 'B2B solution'}

For EACH variant, provide:
1. Subject line (punchy, opens at 45%+ rate)
2. Email body (max 150 words, conversational, specific)
3. CTA (clear ask - not "let's hop on a call")

Make them distinct approaches:
- Variant 1: Curiosity-driven (asks a thoughtful question)
- Variant 2: Value-first (leads with benefit they care about)
- Variant 3: Pattern-interrupt (unexpected angle or hook)

Format as JSON:
{
  "variant1": { "subject": "", "body": "", "cta": "" },
  "variant2": { "subject": "", "body": "", "cta": "" },
  "variant3": { "subject": "", "body": "", "cta": "" }
}`
            }
          ]
        })
      });

      const data = await response.json();
      const text = data.content[0].text;
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setEmails(parsed);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate emails. Make sure you have API access.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, variantName) => {
    navigator.clipboard.writeText(text);
    setCopied(variantName);
    setTimeout(() => setCopied(null), 2000);
  };

  const variants = ['variant1', 'variant2', 'variant3'];
  const variantLabels = {
    'variant1': 'Curiosity Hook',
    'variant2': 'Value-First',
    'variant3': 'Pattern Interrupt'
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%)' }}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>

      <div className="relative z-10">
        {/* Header */}
        <div className="px-6 md:px-12 pt-12 pb-8">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30">
              <Zap size={14} className="text-blue-400" />
              <span className="text-xs font-mono text-blue-300">SALES INTELLIGENCE</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Cold Email<br />Personalized
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Paste a LinkedIn profile or company website. Get 3 personalized email variants in 10 seconds. Reply rates: 45%+ when done right.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 md:px-12 py-8">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8">
            {/* Input Panel */}
            <div className="md:col-span-2">
              <div className="sticky top-8 space-y-6">
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      <Target size={16} className="inline mr-2" />
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="text"
                      placeholder="linkedin.com/in/john-doe"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      <Mail size={16} className="inline mr-2" />
                      Company Website
                    </label>
                    <input
                      type="text"
                      placeholder="company.com"
                      value={companyUrl}
                      onChange={(e) => setCompanyUrl(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Your Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={yourName}
                      onChange={(e) => setYourName(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">What are you offering?</label>
                    <textarea
                      placeholder="E.g., 'Lead generation software for B2B SaaS' or 'Digital marketing strategy'"
                      value={emailContext}
                      onChange={(e) => setEmailContext(e.target.value)}
                      rows="3"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition resize-none"
                    />
                  </div>

                  <button
                    onClick={generateEmails}
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader size={18} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap size={18} />
                        Generate Emails
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-400">💡 Tip: Specific details = better emails</p>
                </div>
              </div>
            </div>

            {/* Email Output */}
            <div className="md:col-span-3">
              {!emails ? (
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-12 text-center">
                  <Mail size={48} className="text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">Enter prospect details and generate</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Tabs */}
                  <div className="flex gap-2 bg-white/5 backdrop-blur border border-white/10 rounded-xl p-1">
                    {variants.map((variant) => (
                      <button
                        key={variant}
                        onClick={() => setActiveTab(variant)}
                        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition ${
                          activeTab === variant
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {variantLabels[variant]}
                      </button>
                    ))}
                  </div>

                  {/* Email Display */}
                  {emails[activeTab] && (
                    <div className="space-y-4">
                      {/* Subject */}
                      <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
                        <div className="text-xs font-mono text-gray-500 mb-2">SUBJECT LINE</div>
                        <div className="text-lg font-semibold text-white mb-4">{emails[activeTab].subject}</div>
                        <button
                          onClick={() => copyToClipboard(emails[activeTab].subject, `subject-${activeTab}`)}
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition text-sm"
                        >
                          <Copy size={16} />
                          {copied === `subject-${activeTab}` ? 'Copied!' : 'Copy'}
                        </button>
                      </div>

                      {/* Body */}
                      <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
                        <div className="text-xs font-mono text-gray-500 mb-2">EMAIL BODY</div>
                        <div className="text-base leading-relaxed text-gray-200 mb-4 whitespace-pre-wrap">{emails[activeTab].body}</div>
                        <button
                          onClick={() => copyToClipboard(emails[activeTab].body, `body-${activeTab}`)}
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition text-sm"
                        >
                          <Copy size={16} />
                          {copied === `body-${activeTab}` ? 'Copied!' : 'Copy'}
                        </button>
                      </div>

                      {/* CTA */}
                      <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
                        <div className="text-xs font-mono text-gray-500 mb-2">CALL TO ACTION</div>
                        <div className="text-base font-medium text-gray-200 mb-4">{emails[activeTab].cta}</div>
                        <button
                          onClick={() => copyToClipboard(emails[activeTab].cta, `cta-${activeTab}`)}
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition text-sm"
                        >
                          <Copy size={16} />
                          {copied === `cta-${activeTab}` ? 'Copied!' : 'Copy'}
                        </button>
                      </div>

                      {/* Full Email */}
                      <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
                        <div className="text-xs font-mono text-gray-500 mb-2">FULL EMAIL (COPY ALL)</div>
                        <div className="bg-black/40 rounded p-4 mb-4 font-mono text-sm text-gray-300 max-h-96 overflow-y-auto">
                          <div className="font-semibold mb-2">Subject: {emails[activeTab].subject}</div>
                          <div className="mb-4 whitespace-pre-wrap">{emails[activeTab].body}</div>
                          <div>{emails[activeTab].cta}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(`Subject: ${emails[activeTab].subject}\n\n${emails[activeTab].body}\n\n${emails[activeTab].cta}`, `full-${activeTab}`)}
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition text-sm"
                        >
                          <Copy size={16} />
                          {copied === `full-${activeTab}` ? 'Copied!' : 'Copy All'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 mt-16">
          <div className="px-6 md:px-12 py-8">
            <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
              <p>💼 Built for sales teams. Enterprise pricing available. <span className="text-blue-400">Contact sales</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
