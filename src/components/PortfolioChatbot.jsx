
import { useEffect, useRef, useState } from 'react'

import {
  Bot,
  MessageCircle,
  X,
  Send,
  Mail,
  User,
  ExternalLink,
  CheckCircle,
  Loader2,
} from 'lucide-react'

const FORM_ENDPOINT = 'https://formspree.io/f/xqpbwebg'

const quickQuestions = [
  'Who is Aadi?',
  'Work experience',
  'Technical skills',
  'Projects',
  'Certifications',
  'Job availability',
  'Download resume',
]

const welcomeMessage = {
  role: 'bot',
  text: "Hi! 👋 I'm Aadi's Portfolio Assistant. Ask me about his experience, technical skills, projects or certifications. You can also send him a message directly.",
}

function getBotResponse(question) {
  const q = question.toLowerCase().trim()

  if (/resume|cv|download/.test(q)) {
    return {
      text: "You can download Aadi's professional resume using the link below.",
      link: '/Aadi_Kesava_Reddy_Bommi_Resume.pdf',
      linkText: 'Download Resume',
      download: true,
    }
  }

  if (/available|availability|opportunity|opportunities|hiring|hire|looking for|job/.test(q)) {
    return {
      text: 'Aadi is open to professional opportunities in SDET, Software Test & Automation Engineering, Network Engineering and Network Automation Engineering. You can contact him directly using the Contact Aadi tab.',
    }
  }

  if (/experience|cisco|aivariant|internship|employment|worked/.test(q)) {
    return {
      text: 'Aadi previously worked at Cisco Systems as a Software Engineer - Test & Automation from August 2025 to August 2026. He also worked as a Data Scientist Intern at AiVariant from March 2025 to June 2025.',
      link: '#experience',
      linkText: 'View Professional Experience',
    }
  }

  if (/certification|certificate|certified|ccna|practitioner/.test(q)) {
    return {
      text: 'Aadi holds the Cisco Certified Network Associate (CCNA) and Cisco AI Tech Practitioner certifications.',
      link: '#certifications',
      linkText: 'View Certifications',
    }
  }

  if (/project|github|portfolio|hackathon|hakaithon/.test(q)) {
    return {
      text: 'Aadi has developed projects involving AI-powered test automation, REST API testing, Python and Pytest frameworks, Playwright UI testing, network automation, database and ETL testing, and NLP sentiment analysis.',
      link: '#projects',
      linkText: 'Explore Projects',
    }
  }

  if (/data science|data scientist|machine learning|nlp|pandas|etl/.test(q)) {
    return {
      text: 'Aadi has experience with Python, SQL, Pandas, data preprocessing, ETL automation and data validation. His technical skill set also includes Machine Learning, NLP and Scikit-learn.',
      link: '#skills',
      linkText: 'View Technical Skills',
    }
  }

  if (/skill|technology|technologies|python|automation|network|selenium|playwright|testing|pyats|tools/.test(q)) {
    return {
      text: 'His technical skills include Python, Pytest, Cisco pyATS, Genie, Selenium, Playwright, REST API testing, TCP/IP, routing and switching, Linux, Git, Jenkins, CI/CD, SQL and data science technologies.',
      link: '#skills',
      linkText: 'Explore Skills',
    }
  }

  if (/linkedin/.test(q)) {
    return {
      text: 'You can connect with Aadi on LinkedIn.',
      link: 'https://www.linkedin.com/in/aadi-kesava-reddy-bommi/',
      linkText: 'Connect on LinkedIn',
    }
  }

  if (/contact|email|message|reach/.test(q)) {
    return {
      text: 'You can reach Aadi through the Contact Aadi tab. Enter your name, email address and message to send him an inquiry directly.',
    }
  }

  if (/location|where|bengaluru|bangalore/.test(q)) {
    return {
      text: 'Aadi is based in Bengaluru, Karnataka, India.',
    }
  }

  if (/who|about|introduce|background/.test(q)) {
    return {
      text: 'Aadi Kesava Reddy Bommi is a Software Engineer with professional experience at Cisco Systems and AiVariant, specializing in software testing, Python automation, network engineering and data science.',
      link: '#about',
      linkText: 'Learn More About Aadi',
    }
  }

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/.test(q)) {
    return {
      text: 'Hello! 👋 How can I help you today? Ask me about Aadi’s experience, projects, skills or job availability.',
    }
  }

  if (/thank/.test(q)) {
    return {
      text: "You're welcome! Feel free to explore the portfolio or send Aadi a message.",
    }
  }

  return {
    text: "I don't have a predefined answer to that question yet. Try asking about Aadi's experience, skills, projects, certifications or resume. For other questions, please use the Contact Aadi tab.",
  }
}

function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('assistant')
  const [messages, setMessages] = useState([welcomeMessage])
  const [input, setInput] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const chatRef = useRef(null)
  const launcherRef = useRef(null)
  const closeRef = useRef(null)
  const sendingRef = useRef(false)

  useEffect(() => {
    if (isOpen) {
      closeRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [messages, isOpen, activeTab])

  function closeChat() {
    setIsOpen(false)
    launcherRef.current?.focus()
  }

  useEffect(() => {
    if (!isOpen) return

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        launcherRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  function sendChatMessage(question) {
    const message = question.trim()

    if (!message) return

    const response = getBotResponse(message)

    setMessages((previous) => [
      ...previous,
      {
        role: 'user',
        text: message,
      },
      {
        role: 'bot',
        ...response,
      },
    ])

    setInput('')
  }

  function handleChatSubmit(event) {
    event.preventDefault()
    sendChatMessage(input)
  }

  function handleFormChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
    setStatus('')
  }

  async function handleContactSubmit(event) {
    event.preventDefault()

    if (sendingRef.current) return

    const payload = new FormData(event.currentTarget)

    const name = formData.name.trim()
    const email = formData.email.trim()
    const message = formData.message.trim()

    if (!name || !email || !message) {
      setError('Please complete all required fields.')
      return
    }

    payload.set('name', name)
    payload.set('email', email)
    payload.set('message', message)
    payload.set('_subject', 'New Portfolio Chatbot Inquiry')

    sendingRef.current = true
    setSending(true)
    setError('')
    setStatus('')

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: payload,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setStatus('Thank you! Your message has been submitted successfully.')

      setFormData({
        name: '',
        email: '',
        message: '',
      })

    } catch {
      setError(
        'Unable to confirm your submission. Please try again or contact Aadi by email.'
      )
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  const fieldClass =
    'w-full rounded-lg border border-slate-700 bg-[#080f1e] px-3 py-3 text-sm text-white placeholder:text-slate-400 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[100]">

      {/* Chatbot Window */}

      {isOpen && (
        <section
          id="portfolio-chatbot"
          aria-label="Portfolio chatbot"
          className="absolute bottom-20 right-0 flex h-[580px] max-h-[calc(100dvh-120px)] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0c1626] shadow-2xl"
        >

          {/* Header */}

          <header className="flex shrink-0 items-center gap-3 border-b border-slate-700 bg-[#101c2e] p-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <Bot size={26} />
            </div>

            <div className="min-w-0 flex-1">

              <h2 className="font-bold text-white">
                Aadi's Portfolio Assistant
              </h2>

              <p className="mt-1 text-xs text-cyan-400">
                Automated portfolio assistant
              </p>

            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={closeChat}
              aria-label="Close chatbot"
              className="rounded-lg p-2 text-slate-300 hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <X size={22} />
            </button>

          </header>

          {/* Navigation Tabs */}

          <div className="grid shrink-0 grid-cols-2 gap-2 border-b border-slate-700 p-3">

            <button
              type="button"
              aria-pressed={activeTab === 'assistant'}
              onClick={() => setActiveTab('assistant')}
              className={`flex items-center justify-center gap-2 rounded-lg px-2 py-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                activeTab === 'assistant'
                  ? 'bg-cyan-400 text-slate-950'
                  : 'bg-[#101c2e] text-slate-300 hover:text-cyan-400'
              }`}
            >
              <Bot size={17} />
              Ask Assistant
            </button>

            <button
              type="button"
              aria-pressed={activeTab === 'contact'}
              onClick={() => setActiveTab('contact')}
              className={`flex items-center justify-center gap-2 rounded-lg px-2 py-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                activeTab === 'contact'
                  ? 'bg-cyan-400 text-slate-950'
                  : 'bg-[#101c2e] text-slate-300 hover:text-cyan-400'
              }`}
            >
              <Mail size={17} />
              Contact Aadi
            </button>

          </div>

          {/* Assistant Tab */}

          {activeTab === 'assistant' && (
            <>

              <div
                ref={chatRef}
                role="log"
                aria-label="Conversation"
                aria-live="polite"
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4"
              >

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-2 ${
                      message.role === 'user'
                        ? 'flex-row-reverse'
                        : ''
                    }`}
                  >

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        message.role === 'user'
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-cyan-400/10 text-cyan-400'
                      }`}
                      aria-hidden="true"
                    >

                      {message.role === 'user'
                        ? <User size={16} />
                        : <Bot size={17} />}

                    </div>

                    <div
                      className={`max-w-[85%] break-words rounded-xl p-3 text-sm leading-relaxed ${
                        message.role === 'user'
                          ? 'bg-cyan-400 text-slate-950'
                          : 'border border-slate-700 bg-[#101c2e] text-slate-200'
                      }`}
                    >

                      <span className="sr-only">
                        {message.role === 'user' ? 'You: ' : 'Assistant: '}
                      </span>

                      <p>{message.text}</p>

                      {message.link && (
                        <a
                          href={message.link}
                          download={message.download || undefined}
                          target={message.link.startsWith('https://') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          onClick={() => {
                            if (message.link.startsWith('#')) {
                              closeChat()
                            }
                          }}
                          className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 underline underline-offset-4"
                        >
                          {message.linkText}
                          <ExternalLink size={13} />
                        </a>
                      )}

                    </div>

                  </div>
                ))}

                {/* Suggested Questions */}

                {messages.length === 1 && (
                  <div className="space-y-3">

                    <p className="text-xs font-medium text-slate-400">
                      Suggested questions
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {quickQuestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => sendChatMessage(question)}
                          className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-cyan-400"
                        >
                          {question}
                        </button>
                      ))}

                    </div>

                  </div>
                )}

              </div>

              {/* Chat Input */}

              <form
                onSubmit={handleChatSubmit}
                className="shrink-0 border-t border-slate-700 p-3"
              >

                <div className="flex gap-2">

                  <input
                    type="text"
                    aria-label="Ask a question"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    maxLength={300}
                    placeholder="Ask me a question..."
                    className={fieldClass}
                  />

                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send question"
                    className="shrink-0 rounded-lg bg-cyan-400 px-4 text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <Send size={19} />
                  </button>

                </div>

                <p className="mt-2 text-center text-[11px] text-slate-400">
                  Automated answers • Not a live chat
                </p>

              </form>

            </>
          )}

          {/* Contact Tab */}

          {activeTab === 'contact' && (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">

              <h3 className="mb-2 text-lg font-bold text-white">
                Send Aadi a Message
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-slate-400">
                Have a job opportunity, project inquiry or professional
                question? Send a message directly to Aadi.
              </p>

              <form
                onSubmit={handleContactSubmit}
                className="space-y-4"
              >

                <div>

                  <label
                    htmlFor="chatbot-name"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Your Name
                  </label>

                  <input
                    id="chatbot-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your name"
                    className={fieldClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="chatbot-email"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Email Address
                  </label>

                  <input
                    id="chatbot-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="Enter your email"
                    className={fieldClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="chatbot-message"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="chatbot-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={2000}
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="How can Aadi help you?"
                    className={`${fieldClass} resize-y`}
                  />

                </div>

                {/* Honeypot Spam Protection */}

                <input
                  type="hidden"
                  name="_gotcha"
                  value=""
                />

                <p className="text-xs leading-relaxed text-slate-400">
                  Your name, email and message will be processed by
                  Formspree and shared with Aadi. Please do not include
                  passwords or sensitive information.
                </p>

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >

                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}

                </button>

                {status && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-300"
                  >
                    <CheckCircle size={19} className="mt-0.5 shrink-0" />
                    {status}
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

              </form>

            </div>
          )}

        </section>
      )}

      {/* Floating Chatbot Button */}

      <button
        ref={launcherRef}
        type="button"
        aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'portfolio-chatbot' : undefined}
        onClick={() => {
          if (isOpen) {
            closeChat()
          } else {
            setIsOpen(true)
          }
        }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/30 transition-transform duration-300 hover:scale-105 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
      >

        {isOpen
          ? <X size={28} />
          : <MessageCircle size={28} />}

      </button>

    </div>
  )
}

export default PortfolioChatbot
