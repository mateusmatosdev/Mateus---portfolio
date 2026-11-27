import { StaggerGrid, StaggerItem } from './MotionReveal.jsx'

const EDUCATION = [
  {
    period: 'Out. 2026 – Fev. 2027',
    title: 'Computação em Nuvem – AWS re/Start',
    org: 'Escola da Nuvem',
    description: 'Formação em Computação em Nuvem, baseada na trilha AWS re/Start, voltada para infraestrutura, operação e automação em ambientes cloud. A base adquirida me prepara para atuar em DevOps e Cloud Engineering, com ênfase em automação, confiabilidade e entrega de infraestrutura.',
  },
  {
    period: '2022 – 2027',
    title: 'Bacharelado Interdisciplinar em Ciência e Tecnologia',
    org: 'Universidade Federal da Bahia (UFBA)',
    description: 'Formação interdisciplinar em ciências exatas e tecnologia, com base em matemática aplicada, lógica computacional, algoritmos e programação. Abrange também sistemas, redes e infraestrutura, fortalecendo o pensamento analítico e a capacidade de resolver problemas técnicos em diferentes contextos.',
  },
  {
    period: '2017 – 2018',
    title: 'Técnico em Redes de Computadores',
    org: 'SENAI Bahia',
    description: 'Formação técnica em infraestrutura de redes, com foco em projetar, configurar e administrar ambientes LAN/WAN com segurança. Inclui prática com roteadores e switches Cisco, Windows Server, Active Directory, DNS, proteção de redes e diagnóstico de problemas técnicos.',
  },
]

const CERTIFICATIONS = [
  {
    title: 'Cybersecurity Essentials',
    org: 'Cisco',
    period: 'Concluído',
  },
  {
    title: 'Santander Tech+ — Back-End',
    org: 'Ada',
    period: 'Concluído',
  },
  {
    title: 'One AI For Tech',
    org: 'Alura',
    period: 'Concluído',
  },
  {
    title: 'Capacitação em Redes 5G',
    org: 'UFBA - Universidade Federal da Bahia',
    period: 'Concluído',
  },
]

export default function Education() {
  return (
    <section id="formacao" className="section">
      <div className="kicker">Trajetória acadêmica</div>
      <h2 className="text-3xl font-bold">Formação</h2>

      <StaggerGrid className="grid md:grid-cols-2 gap-5 mt-9">
        {EDUCATION.map((e) => (
          <StaggerItem key={e.title} className="interactive-card border border-line rounded-xl p-5 bg-surface">
            <div className="text-brand text-sm font-semibold">{e.period}</div>
            <h3 className="text-base mt-1.5 mb-1">{e.title}</h3>
            <p className="text-sm text-muted">{e.org}</p>
            {e.description && <p className="text-sm text-muted mt-3">{e.description}</p>}
          </StaggerItem>
        ))}
      </StaggerGrid>

      <h3 className="text-2xl font-bold mt-14">Formação / Cursos</h3>
      <StaggerGrid className="grid md:grid-cols-2 gap-5 mt-6">
        {CERTIFICATIONS.map((certificate) => (
          <StaggerItem key={certificate.title} className="interactive-card border border-line rounded-xl p-5 bg-surface">
            {certificate.period && <div className="text-brand text-sm font-semibold">{certificate.period}</div>}
            <h4 className="text-base mt-1.5 mb-1 font-semibold">{certificate.title}</h4>
            {certificate.org && <p className="text-sm text-muted">{certificate.org}</p>}
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  )
}
