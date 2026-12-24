import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Target, Award, ArrowRight } from 'lucide-react';
import { SkeletonImage } from '../components/Skeleton';

const AboutPage: React.FC = () => {
  // Initialize Cal.com floating popup
  useEffect(() => {
    // Add custom CSS to ensure floating button is visible
    const style = document.createElement('style');
    style.innerHTML = `
      /* Cal.com floating button visibility fix */
      [data-cal-namespace="quick-meet"] {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        z-index: 9999 !important;
        pointer-events: auto !important;
      }
      
      /* Ensure the button itself is visible */
      cal-floating-button,
      [class*="cal-floating"],
      [id*="cal-floating"] {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        border-radius: 8px !important;
        height: 44px !important;
        overflow: visible !important;
      }
      
      /* Fix any transform or positioning issues */
      cal-floating-button button,
      [data-cal-namespace] button {
        border-radius: 8px !important;
        height: 44px !important;
        min-height: 44px !important;
        box-shadow: none !important;
        filter: none !important;
      }
    `;
    document.head.appendChild(style);

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = `
      (function (C, A, L) { 
        let p = function (a, ar) { a.q.push(ar); }; 
        let d = C.document; 
        C.Cal = C.Cal || function () { 
          let cal = C.Cal; 
          let ar = arguments; 
          if (!cal.loaded) { 
            cal.ns = {}; 
            cal.q = cal.q || []; 
            d.head.appendChild(d.createElement("script")).src = A; 
            cal.loaded = true; 
          } 
          if (ar[0] === L) { 
            const api = function () { p(api, arguments); }; 
            const namespace = ar[1]; 
            api.q = api.q || []; 
            if(typeof namespace === "string"){
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar); 
            return;
          } 
          p(cal, ar); 
        }; 
      })(window, "https://app.cal.com/embed/embed.js", "init");
      Cal("init", "quick-meet", {origin:"https://app.cal.com"});
      Cal.ns["quick-meet"]("floatingButton", {
        "calLink":"harsh-pawar-2l7nmj/secret",
        "config":{"layout":"month_view","useSlotsViewOnSmallScreen":"true"},
        "buttonText":"Book a Call"
      }); 
      Cal.ns["quick-meet"]("ui", {
        "cssVarsPerTheme":{"light":{"cal-brand":"#292929"},"dark":{"cal-brand":"#ffffff"}},
        "hideEventTypeDetails":false,
        "layout":"month_view"
      });
    `;
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(style);
      document.body.removeChild(script);
    };
  }, []);

  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Real Team",
      description: "Experienced professionals who understand content creation and audience engagement."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Clear Process",
      description: "Transparent workflow with regular updates and structured feedback rounds."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Proven Results",
      description: "Track record of helping creators and brands grow their audiences through better content."
    }
  ];

  const team = [
    {
      name: "Harsh",
      role: "Founder and CEO",
      description: "Started Idyll Productions and leads the company. Also a professional motion designer.",
      slug: "/team/harsh"
    },
    {
      name: "Rohit Gaikwad",
      role: "Chief Operating Officer",
      description: "Operations expert who operates all teams and ensures smooth project delivery and coordination.",
      slug: "/team/rohit"
    },
    {
      name: "Zada",
      role: "Chief Sales Officer",
      description: "Commercial sales manager who drives business growth and manages key client relationships.",
      slug: "/team/zada"
    },
    {
      name: "Nisha",
      role: "Head of Design",
      description: "Creative design lead overseeing visual identity, art direction, and brand graphics.",
      slug: "/team/nisha"
    },
    {
      name: "Aarav",
      role: "Chief Financial Officer",
      description: "Financial manager who handles all payments and financial operations of the company.",
      slug: "/team/aarav"
    },
    {
      name: "Blake",
      role: "Senior Developer",
      description: "Senior developer on our engineering team who works on our website and the tools we use every day.",
      slug: "/team/blake"
    }
  ];

  return (
    <div className="bg-white min-h-screen relative text-slate-800" style={{ fontFamily: 'Figtree, sans-serif' }}>
      {/* Global dots pattern */}
      <div className="absolute top-0 left-0 right-0 h-[85vh] pointer-events-none" style={{
        zIndex: 1,
        backgroundImage: `radial-gradient(circle, rgba(0, 0, 0, 0.12) 1.2px, transparent 1.2px)`,
        backgroundSize: '24px 24px',
        maskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`,
        WebkitMaskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`
      }} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 md:px-8 overflow-hidden z-10">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <p className="font-inter text-sm sm:text-base font-medium text-slate-500 mb-4">About our company</p>
          <h1 className="font-sf-pro text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
            About <span className="text-[#FF8156]">Idyll Productions</span>
          </h1>
          <p className="font-inter text-base sm:text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed px-4">
            We are a genuine creative studio focused on editing, storytelling, and long term growth with creators and brands. No fancy words, no complicated processes. Just honest work that delivers results.
          </p>
        </div>
      </section>

      {/* Who We Are & What We Do */}
      <section className="py-16 px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="line-columns grid md:grid-cols-2">
            {/* Who We Are */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">Who We Are</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Idyll Productions is a creative studio that specializes in video editing and storytelling. We partner with content creators, brands, and businesses to create videos that actually perform and connect with audiences.
                </p>
                <p>
                  We believe in transparency and building real relationships with our clients. Our approach is simple: understand what you need, deliver quality work on time, and help you grow your audience through better content.
                </p>
                <p>
                  With a production net worth around 5 million to 10 million rupees, we have the resources and experience to handle projects of any scale. We are real, transparent, and serious about our work.
                </p>
              </div>
            </div>

            {/* What We Do */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">What We Do</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We edit videos for YouTube creators, short form content for social media, product videos for e-commerce, SaaS companies, and gaming content that keeps viewers engaged. We also produce original films and cinematic advertisements when projects call for it.
                </p>
                <p>
                  Our team uses professional tools and proven workflows to ensure every project meets high standards. We focus on clean storytelling, strategic pacing, and platform specific optimization.
                </p>
                <p>
                  We manage everything through Notion for clear communication and transparent progress tracking. No confusion, no delays, just smooth collaboration from start to finish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="line-grid md:grid-cols-3">
            {values.map((value, index) => (
              <div 
                key={index}
                className=""
              >
                <div 
                  className="mb-5"
                >
                  <div className="text-[#FF8156]">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-center mb-10 md:mb-14 text-slate-900">Our Team</h2>

          <div className="border border-slate-200">
            <div className="line-grid sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => {
                const details = (
                  <>
                    <h3 className="text-2xl text-slate-900">{member.name}</h3>
                    <p className="mt-1 text-base text-[#C2471A]">{member.role}</p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{member.description}</p>
                    {member.slug && (
                      <p className="mt-auto pt-6 flex items-center gap-2 text-base font-medium text-slate-900 group-hover:text-[#FF8156] transition-colors">
                        View profile
                        <ArrowRight className="w-4 h-4" />
                      </p>
                    )}
                  </>
                );
                const cell = 'group flex flex-col !px-6 md:!px-9';

                return member.slug ? (
                  <Link key={member.name} to={member.slug} className={cell}>{details}</Link>
                ) : (
                  <div key={member.name} className={cell}>{details}</div>
                );
              })}
            </div>

            {/* Second row of its own, so the member grid above stays full */}
            <div className="border-t border-slate-200 grid md:grid-cols-2">
              <div className="px-6 md:px-9 py-8 md:py-10">
                <h3 className="text-2xl text-slate-900">Our Editors</h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  A talented team of 20+ professional editors working with us to deliver exceptional content every day.
                </p>
              </div>
              <Link to="/apply" className="group border-t md:border-t-0 md:border-l border-slate-200 px-6 md:px-9 py-8 md:py-10">
                <h3 className="text-2xl text-slate-900">Your name here?</h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Want to see your name on this page? Have a look at our careers page and apply.
                </p>
                <p className="mt-6 flex items-center gap-2 text-base font-medium text-slate-900 group-hover:text-[#FF8156] transition-colors">
                  See careers
                  <ArrowRight className="w-4 h-4" />
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IdyllTrack Section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="border-y border-slate-200 py-10 sm:py-12 flex flex-col sm:flex-row items-center gap-8">
            <a
              href="https://idylltrackspayments.online"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 hover:opacity-90 transition-opacity"
            >
              <SkeletonImage placeholderWidth={160}
                src="https://res.cloudinary.com/dokban4io/image/upload/q_auto/f_auto/v1778411351/IdyllTrack_lynurx.png"
                alt="Idylltrackspayments.online"
                className="h-20 w-auto object-contain"
              />
            </a>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              All transactions and payments are securely managed through our official application,{' '}
              <a
                href="https://idylltrackspayments.online"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 hover:text-[#FF8156] transition-colors"
              >
                Idylltrackspayments.online
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 mb-16 relative z-10">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl p-8 sm:p-12 md:p-16 relative" style={{
          backgroundColor: '#FF8156'
        }}>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="font-sf-pro text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
              Ready to Work Together?
            </h2>
            <p className="font-inter text-base sm:text-lg text-white/90 mb-10 leading-relaxed">
              Let's discuss your project and see how we can help you create content that connects with your audience and drives real results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const cal = (window as any).Cal;
                  if (cal && cal.ns && cal.ns["quick-meet"]) {
                    cal.ns["quick-meet"]("modal", {
                      calLink: "harsh-pawar-2l7nmj/secret",
                      config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true"}
                    });
                  }
                }}
                className="w-full sm:w-auto relative h-12 px-10 rounded-lg text-base font-semibold text-slate-900 bg-white hover:bg-slate-50 transition-all duration-300 hover:shadow-lg hover:scale-105 transform flex items-center justify-center gap-2"
              >
                Book a Call
              </button>
              
              <Link
                to="/contact"
                className="w-full sm:w-auto relative h-12 px-10 rounded-lg text-base font-semibold text-white border border-white/40 bg-transparent hover:bg-white/10 hover:border-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Convo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
