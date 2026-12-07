import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Code2, Cloud, Smartphone, ShieldCheck, Network,
  Workflow, Phone, MapPin, MessageCircle, Layers3, Menu, CheckCircle2, Video, Server, Star, Play
} from 'lucide-react';
import './styles.css';

const phone = '+917264006060';
const whatsappPhone = '917264006060';
const hrEmail = 'hr@syzitisi.in';
const companyEmail = 'raj.webrtc@gmail.com';
const services = [
  { icon: Code2, title: 'Software Development', text: 'Custom web applications, backend services and APIs designed around real business needs.' },
  { icon: Network, title: 'Microservices & Integration', text: 'Modular architectures, service integration and reliable enterprise communication.' },
  { icon: Cloud, title: 'Cloud & DevOps', text: 'Cloud adoption, containerization, CI/CD automation and infrastructure engineering.' },
  { icon: Smartphone, title: 'Mobile Applications', text: 'Mobile application development and connected digital experiences.' },
  { icon: ShieldCheck, title: 'Security & Identity', text: 'Application security, authentication, authorization and identity integration.' },
  { icon: Workflow, title: 'Technology Consulting', text: 'Architecture reviews, modernization planning and practical engineering guidance.' },
];

const clientProjects = [
  {
    number: '01', title: 'Jitsi Meet Installation & Customization', subtitle: 'AWS · iOS · Android', region: 'Canada', period: 'Completed · 28 April 2020', status: 'Completed', statusType: 'complete',
    description: 'Jitsi Meet server installation and customization engagement focused on AWS deployment and mobile app support.',
    tags: ['Jitsi Meet', 'AWS', 'iOS', 'Android'], icon: Video
  },
  {
    number: '02', title: 'WebRTC Deployment Feasibility Study', subtitle: 'Cloud infrastructure · Load balancing', region: 'United States', period: 'Ongoing', status: 'Ongoing', statusType: 'ongoing',
    description: 'Engagement covering a WebRTC deployment approach, Jitsi customization, cloud capacity planning, load balancing and technical evaluation. Work is ongoing.',
    tags: ['WebRTC', 'Jitsi Meet', 'Cloud', 'Load balancing'], icon: Server
  },
  {
    number: '03', title: 'Jitsi Meet Server on GCP & Mobile Apps', subtitle: 'Google Cloud · Android · iOS', region: 'Client based in the United States', period: 'Ongoing', status: 'Ongoing', statusType: 'ongoing', rating: '5.0 / 5.0',
    description: 'Engagement involving Jitsi Meet server deployment on Google Cloud Platform and Android/iOS application development. The work is ongoing.',
    tags: ['Jitsi Meet', 'Google Cloud', 'Android', 'iOS'], icon: Cloud
  },
  {
    number: '04', title: 'PSTN Calling & Unified Communications', subtitle: 'Jitsi Meet · Nexmo · VoIP', region: 'Worldwide', period: 'In progress', status: 'Ongoing', statusType: 'ongoing',
    description: 'PSTN dial-in integration with Jitsi Meet using Nexmo, supporting unified communications and telephone connectivity for meetings.',
    tags: ['PSTN', 'Jitsi Meet', 'Nexmo', 'VoIP', 'Unified Communications'], icon: Phone, videoUrl: 'https://www.youtube.com/watch?v=I5_n9UIedRo'
  },
];

const technologies = [
  'Java', 'Spring Boot', 'React', 'Microservices', 'AWS', 'Microsoft Azure',
  'Google Cloud', 'Docker', 'Kubernetes', 'Kafka', 'IBM MQ', 'Terraform',
  'iOS Development', 'REST APIs', 'CI/CD', 'Real-time Communication'
];

function Logo({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" aria-label="Syzitisi home">
    <img src="/syz-logo.png" alt="Syzitisi Global Connect" />
  </a>;
}

function App() {
  const [enquiryChannel, setEnquiryChannel] = useState('whatsapp');
  const [enquiry, setEnquiry] = useState({
    name: '', email: '', phone: '', college: '', programme: 'College student internship',
    track: 'Java & Spring Boot', message: ''
  });

  const submitLearningEnquiry = (event) => {
    event.preventDefault();
    const message = [
      'Internship / Job Training Enquiry',
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `College / Qualification: ${enquiry.college || 'Not provided'}`,
      `Programme: ${enquiry.programme}`,
      `Technology track: ${enquiry.track}`,
      `Additional details: ${enquiry.message || 'Not provided'}`
    ].join('\\n');
    if (enquiryChannel === 'email') {
      const subject = 'Internship / Job Training Enquiry';
      const emailBody = message;
      window.location.href = `mailto:${hrEmail}?cc=${encodeURIComponent(companyEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    } else {
      window.open(`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="app" id="home">
      <div className="career-alert" role="status" aria-label="Internship and career training announcements">
        <a className="career-alert-badge" href="#learning" aria-label="Open internship and training enquiry form"><span className="career-alert-dot"/> ENQUIRIES OPEN</a>
        <div className="career-alert-window">
          <div className="career-alert-track">
            <span>College students: apply for practical software development internships</span>
            <span>Freshers: explore job-oriented programming training</span>
            <span>Java · Spring Boot · iOS SwiftUI · Android · React · React Native</span>
            <span>AWS · Azure · GCP · Cloud Servers · DevOps · CI/CD</span>
            <span>College students: apply for practical software development internships</span>
            <span>Freshers: explore job-oriented programming training</span>
          </div>
        </div>
        <span className="career-alert-contacts">Nithin · Raj</span>
        <a className="career-alert-link" href="#learning">Explore programmes <ArrowUpRight size={14}/></a>
      </div>
      <header className="header">
        <div className="header-inner">
          <Logo />
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#technology">Technology</a>
            <a href="#projects">Client projects</a>
            <a href="#learning">Internships & training</a>
            <a href="#company">Company details</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <a className="mobile-call" href={`tel:${phone}`} aria-label="Call Syzitisi"><Phone size={19}/></a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-bg-grid" />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span /> SYZITISI SOFTWARE SOLUTIONS LLP</div>
              <h1>Engineering ideas<br/><span>into digital reality.</span></h1>
              <p className="hero-description">
                We help businesses build, modernize and connect software through
                thoughtful engineering, cloud technologies and practical solutions.
              </p>
              <div className="hero-buttons">
                <a className="btn btn-primary" href="#services">Explore our services <ArrowUpRight size={17}/></a>
                <a className="btn btn-outline" href="#contact">Contact us</a>
              </div>
              <div className="hero-proof">
                <span><CheckCircle2 size={15}/> Engineering-led approach</span>
                <span><CheckCircle2 size={15}/> Business-focused solutions</span>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/><div className="visual-ring ring-c"/>
              <div className="visual-core"><img src="/syz-logo.png" alt=""/></div>
              <div className="visual-chip chip-a"><Cloud size={16}/> Cloud platforms</div>
              <div className="visual-chip chip-b"><Code2 size={16}/> Software engineering</div>
              <div className="visual-chip chip-c"><Network size={16}/> Connected systems</div>
              <i className="glow-dot dot-a"/><i className="glow-dot dot-b"/><i className="glow-dot dot-c"/>
            </div>
          </div>
          <div className="hero-bottom"><span>SOFTWARE</span><b>·</b><span>CLOUD</span><b>·</b><span>INTEGRATION</span><span className="hero-bottom-right">PUNE · INDIA</span></div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 / ABOUT SYZITISI</div>
          <div className="about-grid">
            <h2>Technology with<br/><span>a clear purpose.</span></h2>
            <div className="about-text">
              <p className="lead">Syzitisi Software Solutions LLP is a Pune-based limited liability partnership focused on software and technology solutions.</p>
              <p>We aim to help organizations solve practical challenges with reliable applications, modern architectures and connected systems. Our approach combines technical thinking, clear communication and a focus on long-term maintainability.</p>
            </div>
          </div>
          <div className="about-video-block">
            <div className="about-video-copy">
              <span className="video-kicker">MEET THE TEAM</span>
              <h3>Meet Nithin &amp; Raj.</h3>
              <p>Ideas · People · Solutions. Discover Syzitisi Software Solutions and our work across software engineering, mobile applications, VoIP and cloud technologies.</p>
            </div>
            <a className="about-video-frame" href="https://www.youtube.com/watch?v=I5_n9UIedRo" target="_blank" rel="noopener noreferrer" aria-label="Watch the Syzitisi introduction video on YouTube">
              <span className="video-screen">
                <img src="https://img.youtube.com/vi/I5_n9UIedRo/hqdefault.jpg" alt="Syzitisi company introduction video thumbnail" loading="lazy"/>
                <span className="video-play" aria-hidden="true"><Play size={27} fill="currentColor"/></span>
                <span className="video-caption">WATCH OUR INTRODUCTION</span>
              </span>
              <span className="video-device-base" aria-hidden="true"/>
            </a>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-label">02 / OUR SERVICES</div>
          <div className="section-title-row">
            <h2>What we can<br/><span>help you build.</span></h2>
            <p>Technology services designed to support your next idea, improve existing systems and create dependable digital foundations.</p>
          </div>
          <div className="service-grid">
            {services.map(({icon: Icon, title, text}, index) => (
              <article className="service-card" key={title}>
                <div className="service-card-top"><span>0{index + 1}</span><Icon size={23}/></div>
                <h3>{title}</h3><p>{text}</p>
                <a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={18}/></a>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-label">04 / CLIENT PROJECTS</div>
          <div className="projects-heading">
            <div><h2>Selected client<br/><span>projects & engagements.</span></h2></div>
            <p>Examples of project work and client engagements across real-time communication, cloud deployment and mobile applications.</p>
          </div>
          <div className="project-grid">
            {clientProjects.map(({number, title, subtitle, region, period, status, statusType, description, tags, icon: Icon, rating, videoUrl}) => (
              <article className="project-card" key={number}>
                <div className="project-card-top"><span className="project-number">{number} / PROJECT</span><span className={`project-status ${statusType}`}>{status}</span></div>
                <div className="project-icon"><Icon size={24}/></div>
                <h3>{title}</h3>
                <p className="project-subtitle">{subtitle}</p>
                <p className="project-description">{description}</p>
                <div className="project-meta"><span>{region}</span><span>{period}</span></div>
                {rating && <div className="project-rating"><Star size={14} fill="currentColor"/> Upwork client rating: <strong>{rating}</strong></div>}
                {videoUrl && <a className="project-video-link" href={videoUrl} target="_blank" rel="noopener noreferrer">Watch project video <ArrowUpRight size={14}/></a>}
                <div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="freelance-history">
            <div className="freelance-history-heading">
              <div><span className="learning-kicker">FREELANCE EXPERIENCE</span><h3>Selected Upwork engagements</h3></div>
              <div className="freelance-counts"><div><strong>9</strong><span>Completed jobs</span></div><div><strong>5</strong><span>In progress</span></div></div>
            </div>
            <p className="freelance-intro">Additional client work across Android applications, VoIP, WebRTC, Jitsi Meet, APIs and cloud deployment. The counts reflect the Upwork profile information provided.</p>
            <div className="freelance-job-grid">
              <article><span className="freelance-job-type">GOOGLE CLOUD · ANDROID · iOS</span><h4>Install Jitsi Meet Server on GCP and Apps</h4><p>Jitsi Meet server installation on Google Cloud Platform with Android and iOS application work.</p><div className="freelance-job-meta"><span>3 Jul 2020 – 6 Jan 2021</span><strong>5.0 / 5.0</strong></div><blockquote>“Raj was very professional and diligent.”</blockquote></article>
              <article><span className="freelance-job-type">ANDROID APPLICATION</span><h4>Jitsi Android Developer Needed Immediately</h4><p>Android application development and Jitsi-related mobile development support.</p><div className="freelance-job-meta"><span>11 Apr 2020 – 9 Dec 2020</span><strong>5.0 / 5.0</strong></div><blockquote>“Thanks for the assistance!”</blockquote></article>
              <article><span className="freelance-job-type">JITSI · SERVER CUSTOMIZATION</span><h4>Installation and Customization of Jitsi Meet</h4><p>Jitsi Meet installation, server configuration and customization for a client environment.</p><div className="freelance-job-meta"><span>2 Apr 2020 – 12 Sep 2020</span><strong>5.0 / 5.0</strong></div><blockquote>“Raj is very professional and did amazing work for me.”</blockquote></article>
              <article><span className="freelance-job-type">REST API · API INTEGRATION</span><h4>Create APIs for Jitsi Meet</h4><p>REST API development and integration for a Jitsi Meet deployment hosted on the client's server.</p><div className="freelance-job-meta"><span>18 Apr 2020 – 13 Aug 2020</span><strong>Fixed-price engagement</strong></div></article>
              <article><span className="freelance-job-type">WEBRTC · WEB & MOBILE</span><h4>WebRTC Web + Mobile Development</h4><p>WebRTC-related development across web and mobile platforms.</p><div className="freelance-job-meta"><span>9 Jul 2020 – 16 Jul 2020</span><strong>4.4 / 5.0</strong></div></article>
              <article><span className="freelance-job-type">REACT NATIVE · JITSI</span><h4>Jitsi Meet React Native Sample App</h4><p>React Native sample application work using Jitsi-related mobile capabilities.</p><div className="freelance-job-meta"><span>13 Apr 2020 – 25 May 2020</span><strong>4.0 / 5.0</strong></div></article>
            </div>
            <div className="freelance-skills"><strong>Client-endorsed strengths</strong><div><span>Clear Communicator</span><span>Committed to Quality</span><span>Professional</span><span>Solution Oriented</span><span>Collaborative</span></div></div>
            <div className="freelance-tech"><strong>Skills used</strong><p>C++ · Android · iOS · JavaScript · VoIP · Java Servlet API · SIP · iOS SDK · XMPP · WebRTC · React Native · REST APIs · Google Cloud Platform</p></div>
          </div>
          <p className="projects-note">Project 1 is retained as originally presented. Projects 2 and 3 are shown as ongoing engagements. Historical freelance engagements are listed separately; client identities are kept confidential.</p>
        </section>

        <section className="learning section" id="learning">
          <div className="section-label">05 / INTERNSHIPS & CAREER TRAINING</div>
          <div className="learning-heading">
            <div>
              <h2>Learn by building.<br/><span>Prepare for your career.</span></h2>
            </div>
            <p>Practical technology learning for college students seeking internship experience and freshers preparing for entry-level software development roles.</p>
          </div>
          <div className="learning-paths">
            <article className="learning-card">
              <span className="learning-kicker">FOR COLLEGE STUDENTS</span>
              <h3>Internship Enquiry</h3>
              <p>Build practical skills through guided learning, project work, development exercises and exposure to software engineering workflows.</p>
              <ul>
                <li>Project-oriented learning and practice</li>
                <li>Mentorship and technical Q&A</li>
                <li>Exposure to Git, APIs and team workflows</li>
              </ul>
            </article>
            <article className="learning-card">
              <span className="learning-kicker">FOR FRESHERS</span>
              <h3>Job-oriented Training</h3>
              <p>Strengthen programming fundamentals, build portfolio projects and prepare for technical interviews and entry-level opportunities.</p>
              <ul>
                <li>Programming fundamentals and problem solving</li>
                <li>Hands-on application development</li>
                <li>Resume and interview preparation</li>
              </ul>
            </article>
          </div>
          <div className="learning-tech">
            <h3>Technology tracks</h3>
            <div className="learning-tech-grid">
              <div><strong>Java & Backend</strong><span>Core Java, Java 8+, Spring Boot, REST APIs, Microservices</span></div>
              <div><strong>iOS Development</strong><span>Swift, SwiftUI and iOS application fundamentals</span></div>
              <div><strong>Android Development</strong><span>Android app development with Kotlin / Java</span></div>
              <div><strong>Frontend Development</strong><span>HTML, CSS, JavaScript and React.js</span></div>
              <div><strong>Cross-platform Mobile</strong><span>React Native and mobile application fundamentals</span></div>
              <div><strong>Cloud & Servers</strong><span>AWS, Microsoft Azure, Google Cloud (GCP), Linux and deployment</span></div>
              <div><strong>DevOps & CI/CD</strong><span>Git, GitHub Actions, Jenkins, Docker and CI/CD pipelines</span></div>
              <div><strong>Databases & Integration</strong><span>SQL, PostgreSQL, MongoDB and API integration</span></div>
            </div>
          </div>
          <div className="learning-enquiry">
            <div className="learning-enquiry-copy">
              <span className="learning-kicker">START A CONVERSATION</span>
              <h3>Enquire about an<br/><span>internship or training.</span></h3>
              <p>Share your details and preferred technology track, then choose WhatsApp or email to send your enquiry to our team.</p>
              <p className="learning-note">Programme availability, duration, fees (if any), eligibility and internship terms will be shared after discussion. Submission does not guarantee selection, placement or an internship offer.</p>
            </div>
            <form className="learning-form" onSubmit={submitLearningEnquiry}>
              <div className="enquiry-channel-tabs" role="tablist" aria-label="Choose enquiry method">
                <button type="button" role="tab" aria-selected={enquiryChannel === 'whatsapp'} className={enquiryChannel === 'whatsapp' ? 'active' : ''} onClick={() => setEnquiryChannel('whatsapp')}><MessageCircle size={16}/> WhatsApp</button>
                <button type="button" role="tab" aria-selected={enquiryChannel === 'email'} className={enquiryChannel === 'email' ? 'active' : ''} onClick={() => setEnquiryChannel('email')}><ArrowUpRight size={16}/> Email</button>
              </div>
              <label>Full name<input required value={enquiry.name} onChange={e => setEnquiry({...enquiry, name:e.target.value})} placeholder="Your name"/></label>
              <div className="learning-form-row">
                <label>Email address<input required type="email" value={enquiry.email} onChange={e => setEnquiry({...enquiry, email:e.target.value})} placeholder="you@example.com"/></label>
                <label>Mobile number<input required type="tel" value={enquiry.phone} onChange={e => setEnquiry({...enquiry, phone:e.target.value})} placeholder="+91"/></label>
              </div>
              <label>College / qualification<input value={enquiry.college} onChange={e => setEnquiry({...enquiry, college:e.target.value})} placeholder="College, degree or qualification"/></label>
              <div className="learning-form-row">
                <label>I'm interested in<select value={enquiry.programme} onChange={e => setEnquiry({...enquiry, programme:e.target.value})}><option>College student internship</option><option>Fresher job-oriented training</option><option>Technology upskilling</option></select></label>
                <label>Preferred technology<select value={enquiry.track} onChange={e => setEnquiry({...enquiry, track:e.target.value})}>{['Java & Spring Boot','iOS & SwiftUI','Android Development','Frontend & React.js','React Native','Cloud: AWS / Azure / GCP','DevOps & CI/CD','Backend Development','Databases & APIs'].map(track => <option key={track}>{track}</option>)}</select></label>
              </div>
              <label>Tell us about your goals (optional)<textarea rows="3" value={enquiry.message} onChange={e => setEnquiry({...enquiry, message:e.target.value})} placeholder="Your current skills, preferred duration or questions"/></label>
              <button className="btn btn-primary learning-submit" type="submit">{enquiryChannel === 'whatsapp' ? 'Send enquiry on WhatsApp' : 'Send enquiry by email'} <ArrowUpRight size={17}/></button>
              <p className="enquiry-email-note">Email: <a href={`mailto:${hrEmail}`}>{hrEmail}</a> · <a href={`mailto:${companyEmail}`}>{companyEmail}</a></p>
            </form>
          </div>
        </section>

        <section className="technology section" id="technology">
          <div className="section-label">03 / TECHNOLOGY</div>
          <div className="technology-grid">
            <h2>Built with modern<br/><span>technology stacks.</span></h2>
            <div>
              <p className="technology-intro">Our technology capabilities span application development, cloud platforms, integration and modern delivery practices.</p>
              <div className="technology-tags">{technologies.map(item => <span key={item}>{item}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="company section" id="company">
          <div className="section-label">06 / COMPANY INFORMATION</div>
          <div className="company-grid">
            <div>
              <h2>Registered in<br/><span>Maharashtra, India.</span></h2>
              <p className="company-intro">The following company particulars are included as a public-facing company snapshot. Please verify current master data and filings on the MCA portal before relying on them for legal or compliance purposes.</p>
              <a className="inline-link" href="https://www.mca.gov.in/" target="_blank" rel="noreferrer">Visit Ministry of Corporate Affairs <ArrowUpRight size={15}/></a>
            </div>
            <div className="facts">
              <div><span>Legal name</span><strong>Syzitisi Software Solutions LLP</strong></div>
              <div><span>LLPIN</span><strong>AAS-3755</strong></div>
              <div><span>Incorporation date</span><strong>25 April 2020</strong></div>
              <div><span>Registrar</span><strong>ROC Pune</strong></div>
              <div><span>Registered office (reported in public company profile)</span><strong>SR 29/1/22, Munjaba Wasti, Near R K Puram, Dhanori, Pune, Maharashtra 411015, India</strong></div>
              <div><span>Operating / contact office</span><strong>RH15, R No. 101, Diamond Water Park Road, Lohegaon, Pune, Maharashtra 411047, India</strong></div>
            </div>
          </div>
          <p className="registry-note">Registry information shown here was taken from a third-party public company profile and has not been independently certified in this website. Confirm the latest details directly with MCA. The registered office and operating contact address are shown separately.</p>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-panel">
            <div className="section-label">07 / GET IN TOUCH</div>
            <div className="contact-layout">
              <div>
                <h2>Let’s make your<br/><em>next idea happen.</em></h2>
                <p>Have a project, requirement or technology challenge? Get in touch with our team.</p>
                <a className="btn btn-light" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={17}/></a>
              </div>
              <div className="contact-info">
                <a href={`tel:${phone}`}><span><Phone size={17}/></span><div><small>CALL US</small><strong>+91 7264006060</strong></div></a>
                <a href={`https://wa.me/${whatsappPhone}`} target="_blank" rel="noreferrer"><span><MessageCircle size={17}/></span><div><small>WHATSAPP</small><strong>+91 7264006060</strong></div></a>
                <a href={`mailto:${hrEmail}?cc=${encodeURIComponent(companyEmail)}`}><span><ArrowUpRight size={17}/></span><div><small>EMAIL</small><strong>{hrEmail}</strong><small>CC: {companyEmail}</small></div></a>
                <div className="address"><span><MapPin size={17}/></span><div><small>OPERATING / CONTACT ADDRESS</small><strong>RH15, R No. 101, Diamond Water Park Road, Lohegaon, Pune, Maharashtra 411047, India</strong></div></div>
              </div>
            </div>
            <div className="contact-decoration"/>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Logo footer/>
        <p>© {new Date().getFullYear()} Syzitisi Software Solutions LLP. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
