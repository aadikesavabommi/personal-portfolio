import {
  Mail,
  Code2,
  Briefcase,
  MapPin,
  ExternalLink
} from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    title: 'Email',
    value: 'aadikesavabommi@gmail.com',
    href: 'mailto:aadikesavabommi@gmail.com',
  },
  {
    icon: Briefcase,
    title: 'LinkedIn',
    value: 'Connect with me on LinkedIn',
    href: 'https://www.linkedin.com/in/aadi-kesava-reddy-bommi/',
  },
  {
    icon: Code2,
    title: 'GitHub',
    value: 'aadikesavabommi',
    href: 'https://github.com/aadikesavabommi',
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-[radial-gradient(ellipse_at_top_right,#123247,#080f1e_65%)] scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's{' '}
            <span className="text-cyan-400">
              Connect.
            </span>
          </h2>

          <p className="text-slate-400 text-lg mt-5 max-w-2xl mx-auto">
            Interested in discussing software testing,
            automation, networking or professional opportunities?
            Feel free to get in touch.
          </p>

          <div className="flex items-center justify-center gap-2 mt-5 text-slate-300">

            <MapPin size={18} className="text-cyan-400" />

            Bengaluru, Karnataka, India

          </div>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {contactLinks.map((contact) => {

            const Icon = contact.icon

            return (
              <a
                key={contact.title}
                href={contact.href}
                target={contact.title === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="bg-[#101c2e] border border-slate-800 rounded-2xl p-7 hover:border-cyan-400/60 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="flex items-center justify-between mb-5">

                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={26} />
                  </div>

                  <ExternalLink
                    size={18}
                    className="text-slate-500"
                  />

                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {contact.title}
                </h3>

                <p className="text-slate-400 break-all text-sm">
                  {contact.value}
                </p>

              </a>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Contact