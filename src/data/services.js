const services = [
  {
    slug: 'software-engineering',
    title: 'Software Engineering',
    summary: 'Custom platforms and business applications built around real operational needs.',
    pillars: ['Architecture design', 'API-first development', 'Quality assurance'],
    deliverables: ['Technical discovery', 'Incremental delivery plan', 'Production-ready release'],
    outcome: 'A maintainable product roadmap that scales with your business.'
  },
  {
    slug: 'web-mobile-solutions',
    title: 'Web & Mobile Solutions',
    summary: 'Unified digital experiences for responsive web apps and native-like mobile journeys.',
    pillars: ['UX flows', 'Frontend implementation', 'Performance optimization'],
    deliverables: ['Design system setup', 'Reusable components', 'Release and support'],
    outcome: 'Consistent user experiences across every touchpoint.'
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    summary: 'Infrastructure, automation, and deployment pipelines to reduce risk and accelerate delivery.',
    pillars: ['Cloud migration', 'CI/CD pipelines', 'Monitoring and reliability'],
    deliverables: ['Environment blueprint', 'Automation scripts', 'Operational runbook'],
    outcome: 'Faster release cycles with stronger operational control.'
  },
  {
    slug: 'legacy-modernization',
    title: 'Legacy Modernization',
    summary: 'Progressive modernization of legacy systems without business disruption.',
    pillars: ['Assessment and prioritization', 'Refactoring strategy', 'Data migration'],
    deliverables: ['Modernization roadmap', 'Migration waves', 'Risk mitigation plan'],
    outcome: 'Lower maintenance cost and a future-ready core stack.'
  },
  {
    slug: 'customer-experience',
    title: 'Customer Experience',
    summary: 'Journey mapping and digital service design focused on retention and conversion.',
    pillars: ['Research and analytics', 'Journey design', 'Experience metrics'],
    deliverables: ['Experience blueprint', 'Priority backlog', 'Improvement cycles'],
    outcome: 'Higher customer satisfaction and stronger digital engagement.'
  },
  {
    slug: 'iot-integration',
    title: 'IoT Integration',
    summary: 'Connected solutions to collect, process, and activate field or production data.',
    pillars: ['Device communication', 'Data ingestion', 'Alerting workflows'],
    deliverables: ['Integration architecture', 'Telemetry dashboard', 'Governance model'],
    outcome: 'Actionable real-time visibility on distributed operations.'
  },
  {
    slug: 'erp-integration',
    title: 'ERP Integration',
    summary: 'Interoperability services connecting ERP processes with internal and external applications.',
    pillars: ['Process mapping', 'Integration layer', 'Data consistency'],
    deliverables: ['Interface catalog', 'Integration components', 'Validation procedures'],
    outcome: 'Reliable data flow between operations, finance, and reporting.'
  },
  {
    slug: 'data-analytics',
    title: 'Data & Analytics',
    summary: 'Data platforms and decision dashboards that turn raw information into measurable actions.',
    pillars: ['Data modeling', 'Business intelligence', 'KPI governance'],
    deliverables: ['Data pipeline setup', 'Executive dashboards', 'Measurement framework'],
    outcome: 'Faster and evidence-based business decisions.'
  },
  {
    slug: 'mes-solutions',
    title: 'M.E.S. Solutions',
    summary: 'Manufacturing execution support for traceability, planning, and production visibility.',
    pillars: ['Production tracking', 'Workflow orchestration', 'Quality checkpoints'],
    deliverables: ['Operational blueprint', 'Control dashboards', 'Continuous improvement plan'],
    outcome: 'Greater efficiency and traceability on the shop floor.'
  },
  {
    slug: 'digital-commerce',
    title: 'Digital Commerce',
    summary: 'E-commerce architectures with integrated catalog, checkout, and operational automation.',
    pillars: ['Commerce strategy', 'Checkout optimization', 'Back-office integration'],
    deliverables: ['Commerce roadmap', 'Store implementation', 'Growth optimization plan'],
    outcome: 'Stronger online revenue and a scalable sales channel.'
  }
];

function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}

module.exports = {
  services,
  getServiceBySlug
};