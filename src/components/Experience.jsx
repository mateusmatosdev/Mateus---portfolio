import { StaggerGrid, StaggerItem } from './MotionReveal.jsx'

const JOBS = [
  {
    role: 'Analista de Serviços de Infraestrutura II',
    company: 'DXC Technology',
    period: 'Junho de 2024 – Agosto de 2026 · 2 anos e 3 meses',
    location: 'Salvador, BA',
    responsibilities: [
      'Sustentação de infraestrutura híbrida em Windows Server e Microsoft Azure.',
      'Gestão de Active Directory, Office 365, usuários, permissões e políticas de segurança.',
      'Resposta a incidentes, análise de causa raiz e redução de MTTR.',
      'Aplicação de práticas de segurança da informação e DevSecOps.',
      'Suporte técnico avançado N2/N3 e manutenção de infraestrutura crítica.',
    ],
  },
  {
    role: 'Analista de Suporte',
    company: 'Exago Innovation',
    period: 'Fevereiro de 2022 – Agosto de 2023 · 1 ano e 7 meses',
    location: 'Salvador, BA',
    responsibilities: [
      'Administração de Windows, Active Directory, usuários e ativos de TI.',
      'Atuação em redes LAN/WAN e dispositivos Cisco.',
      'Apoio à segurança da rede e aplicação de boas práticas DevSecOps.',
      'Gestão e resolução de incidentes com análise técnica.',
      'Suporte Help Desk, manutenção preventiva e solução de problemas.',
      'Administração de Office 365 e suporte à continuidade operacional.',
    ],
  },
  {
    role: 'Estagiário',
    company: 'SENAI CETIND',
    period: 'Fevereiro de 2018 – Janeiro de 2019 · 1 ano',
    location: 'Lauro de Freitas, BA',
    responsibilities: [
      'Configuração de roteadores e switches Cisco em redes LAN/WAN.',
      'Gerenciamento de servidores Windows, serviços e Active Directory.',
      'Suporte técnico e Help Desk em ambiente laboratorial.',
      'Manutenção de hardware, instalação de software e configuração de DNS.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="kicker">Experiência</div>
      <h2 className="text-3xl font-bold">Trajetória profissional</h2>

      <StaggerGrid className="experience-timeline relative pl-7 mt-10">
        <div className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-line" />
        {JOBS.map((job, index) => (
          <StaggerItem key={job.company} hover={false} className={`relative ${index === JOBS.length - 1 ? '' : 'pb-10'}`}>
            <div className="absolute -left-7 top-1 w-2.5 h-2.5 rounded-full bg-brand ring-4 ring-bg" />
            <h3 className="font-semibold">{job.role} — {job.company}</h3>
            <div className="text-brand text-sm font-semibold mt-1">{job.period}</div>
            <div className="text-muted text-sm mt-0.5">{job.location}</div>
            <ul className="text-muted text-sm mt-3 space-y-2 list-disc pl-5 max-w-[90ch]">
              {job.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  )
}
