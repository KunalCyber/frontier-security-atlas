'use strict'
// Entries are deliberately grouped by access path, independently of the model ranking.
// The text in fit and alternative is editorial. Every price comes from a named catalog entry.
const programNotes = {
  fairwind: {
    type: 'Reviewed access',
    rate: 'neon',
    offer:
      'Google gives approved security teams specialized Gemini models to review code, investigate alerts and fix security issues.',
    fit: 'Start here for an internal security team that needs specialized Gemini models for everyday defense.',
    alternative:
      'For routine secure coding, start with the Gemini API. Only pursue Beacon if your work requires its additional scope.',
    compare: ['beacon'],
    alt: 'beacon',
    who: 'Companies, security teams, defensive software vendors and research labs that pass Google’s review.',
    gate: 'Google reviews your organization and the requested model. Approval for one version may not carry over.',
    next: 'Ask your Google Cloud team for the specific cyber edition. New customers can register interest.',
    data: 'Restrict access to approved staff, require phishing-resistant sign-in and track use. Confirm where requests are processed and how long records are kept.',
    client:
      'No automatic right to share model access or resell it. Get written confirmation for customer work.',
    cost: 'The interest form does not establish a contract price.',
  },
  beacon: {
    type: 'Additional review',
    rate: 'titanium',
    offer:
      'Beacon gives selected teams access to Gemini Titanium, Google’s model for finding and assessing serious software flaws in critical systems. It also includes the standard Fairwind models.',
    fit: 'Consider Beacon if your team can explain which critical systems need a deeper review and why it needs Titanium.',
    alternative: 'For day-to-day alert investigation and code fixes, start with standard Fairwind.',
    alt: 'fairwind',
    compare: ['fairwind'],
    who: 'Selected critical infrastructure operators, allied governments and authorized security testing or research organizations.',
    gate: 'Google reviews your security record, leadership and access controls. Operating critical infrastructure alone does not qualify you.',
    next: 'Ask your Google Cloud team for a Beacon review. New customers use the general Fairwind form to start a conversation.',
    data: 'Google requires stronger controls and oversight. Confirm the approved users, project, location and retention terms before sending sensitive material.',
    client: 'Approval is scoped to permitted work. Sharing or reselling access is restricted.',
    cost: 'Model usage and approval are separate. Confirm any contractual charges with Google.',
  },
  blue: {
    type: 'Initial verification',
    rate: 'sol',
    offer:
      'Daybreak Blue lets verified people and organizations use supported OpenAI models for defensive security work with fewer interruptions on approved tasks.',
    fit: 'Start here if normal ChatGPT, Codex or API access regularly interrupts authorized internal security work.',
    alternative:
      'Keep standard access for routine coding. Red is a later review for organizations with a need Blue cannot meet.',
    alt: 'red',
    compare: ['cvp', 'fairwind'],
    who: 'Workspace or API organization owners, and eligible individuals aged 18 or older on supported paid plans.',
    gate: 'Companies verify their identity and select approved users and projects. Personal approval covers ChatGPT and Codex with ChatGPT sign-in only, excluding API access.',
    next: 'Use the application for the relevant account. An organization owner submits for a company. Governments have a separate form.',
    data: 'Existing data retention settings still apply. Confirm who can administer access and which projects are enabled.',
    client: 'Internal use only. A product or managed service needs a separate partner review.',
    cost: 'The API price applies to organizational use. Personal plans are billed separately.',
  },
  red: {
    type: 'Invitation only',
    rate: 'gpt6',
    offer:
      'Daybreak Red extends Blue for organizations that need additional access for specialist security assessments. It is a step beyond ordinary internal defense.',
    fit: 'Consider a review if you already have Blue, can document what it cannot cover and can meet stronger controls.',
    alternative: 'Apply for Blue first. Individuals cannot apply directly for Red.',
    alt: 'blue',
    compare: ['blue'],
    who: 'Organizations with Blue approval and an invitation. GPT-6 Cyber has its own additional decision.',
    gate: 'A Blue approval, an invitation and evidence of security controls are required. Sales cannot grant approval.',
    next: 'Ask your OpenAI account director for a review. Use Cyber Sales only if you do not have a director.',
    data: 'Red does not change retention settings. GPT-6 Cyber requires Private Safety Processing for zero-retention projects.',
    client: 'Internal authorization does not cover customer products or services. Request partner review.',
    cost: 'The listed model needs separate approval. Sales contact is not a price quote.',
  },
  cvp: {
    type: 'Tiered verification',
    rate: 'mythos',
    offer:
      'Anthropic’s Cyber Verification Program lets eligible users request Claude for security work. Its three tiers cover defense, authorized security assessments and specialized work on critical systems.',
    fit: 'Start with Defense Access for internal teams. Confirm the specific model and the account where you need it.',
    alternative:
      'Ordinary Claude access may cover routine reviews. For client work, request separate approval for each offering.',
    alt: 'fable',
    compare: ['blue', 'fairwind'],
    who: 'Individuals with a paid Claude plan or a billed API account can request Defense Access. Team is also limited to Defense Access. Enterprise and Console organizations can apply for all tiers.',
    gate: 'Approval is tied to the account and tier. Access to a specific Mythos version must be confirmed.',
    next: 'Apply through the verification portal. A Claude owner or Console administrator submits for an organization.',
    data: 'Safety monitoring records are required by default. Confirm the applicable retention period and any exemption, especially for Bedrock.',
    client: 'Get internal verification first. Apply separately for each managed service or restricted defensive product.',
    cost: 'On Pro, Mythos requires usage credits. On Max and Ultra, Mythos and Fable share up to half the weekly allowance. API usage is billed separately.',
  },
  mdash: {
    type: 'Private preview',
    offer:
      'Microsoft Defender reviews source code and reports security issues. MDASH uses Standard scans by default. Teams can select the MAI Cyber preview.',
    fit: 'Consider it if you already use Defender and want a managed code review workflow.',
    alternative:
      'If you need a model API for your own application, consider a verified access program instead.',
    alt: 'cvp',
    compare: ['cvp'],
    who: 'Organizations with a plan that includes Microsoft Defender XDR and separate Microsoft approval.',
    gate: 'A qualifying Defender subscription alone does not enable the private preview.',
    next: 'Register interest, then confirm your Azure subscription, administrator and the repositories in scope.',
    data: 'Defender XDR stores encrypted code and findings. Confirm processing region, access and deletion terms.',
    client: 'Confirm customer repository permissions and permitted tenant boundaries in writing.',
    cost: 'Foundry tracks usage by model and token. Check the selected models, Defender licensing and Azure charges before budgeting.',
  },
  tempo: {
    type: 'Free threat hunt',
    offer:
      'DeepTempo runs LogLM and Vigil in your environment and compares what they find with your existing security alerts.',
    fit: 'Use this review to check which signs of an attack your current tools may have missed.',
    alternative: 'For a service that reviews software code, consider Microsoft’s MDASH preview.',
    alt: 'mdash',
    compare: ['mdash'],
    who: 'Security operations teams with authority to use the network data involved in the assessment.',
    gate: 'DeepTempo schedules reviews as capacity allows. It expects first findings within five business days of setup.',
    next: 'Request a time with DeepTempo. Confirm which records the team can read and who will review the findings.',
    data: 'DeepTempo says the security records, model and findings stay in your environment, on premises or in your cloud.',
    client: 'Managed providers and integrators should use the partner inquiry.',
    cost: 'The threat hunt is free. Production licensing is per site, based on the volume of security data. Ask for a quote.',
  },
  console: {
    type: 'General API',
    rate: 'neon4',
    offer:
      'Developers can use Gemini for routine coding and analysis through Google Cloud or the Gemini API. Dedicated cyber editions require separate approval.',
    fit: 'Start here to evaluate general Gemini models for ordinary coding and analysis.',
    alternative: 'Use Fairwind if you need an approved cyber edition or dedicated defensive workflows.',
    alt: 'fairwind',
    compare: ['fairwind', 'beacon'],
    who: 'AI Studio requires users to be at least 18 and in a supported region. Check Google Cloud project permissions and any enterprise restrictions separately.',
    gate: 'Use Google Cloud to select Gemini 4 Argon or Gemini 3.5 Flash by version. An AI Studio key alone does not guarantee either version.',
    next: 'Use the model index to open a specific version in Google Cloud. For AI Studio, check which version your project will actually use.',
    data: 'Unpaid content may be reviewed or used to improve products, subject to regional exceptions. Paid terms exclude training but allow safety monitoring.',
    client:
      'Check the Gemini API service terms before deploying a customer product. Fairwind rights are separate.',
    cost: 'Google Cloud reference price. AI Studio pricing and free quotas may differ.',
  },
  fable: {
    type: 'General API',
    rate: 'fable52',
    offer:
      'Use general Claude models through a billed developer account for code review, analysis and routine security tasks.',
    fit: 'Start here for ordinary development and review work that does not require a separate cyber approval.',
    alternative: 'Review Cyber Verification for restricted work or a specific Mythos model.',
    alt: 'cvp',
    compare: ['cvp'],
    who: 'Developers using an eligible Claude Console organization. Access in the Claude app has separate plan terms.',
    gate: 'A personal Claude subscription does not include paid API usage.',
    next: 'Ask the organization administrator to confirm billing and model access, then open the Console.',
    data: 'Fable has safety monitoring requirements. Check retention terms and which model processes sensitive requests.',
    client:
      'Confirm commercial API terms for customer-facing use. Restricted security work may require separate review.',
    cost: 'Standard hosted API price. Fast mode and cloud pricing can differ.',
  },
  mistral: {
    type: 'API or open weights',
    rate: 'm5flash',
    offer:
      'Mistral offers a managed API and selected downloadable models. Teams can evaluate a hosted version before deciding whether to run it themselves.',
    fit: 'Consider this when control over deployment matters and your team can review licenses and operate the model.',
    alternative: 'Go directly to Open weights when software must run in your own environment.',
    alt: 'weights',
    compare: ['deepseek'],
    who: 'Authorized workspace administrators or developers. Downloadable versions have separate license terms.',
    gate: 'Check preview stability, support and production rights for the exact version.',
    next: 'For the API, confirm the billing workspace. For local deployment, review the model card and license.',
    data: 'Zero retention is available only for stateless API calls on pay-as-you-go accounts. It excludes stored conversations and files.',
    client: 'Review the applicable license before distribution or commercial hosting.',
    cost: 'Hosted API rate only. Local infrastructure and support have separate costs.',
  },
  deepseek: {
    type: 'API or open weights',
    rate: 'ds1214',
    offer:
      'DeepSeek provides a hosted API and downloadable model versions for teams evaluating general-purpose AI.',
    fit: 'Consider the API for a cost-sensitive evaluation if data handling and the served version meet your needs.',
    alternative: 'Choose a fixed open-weight version if you must control upgrades and hosting.',
    alt: 'weights',
    compare: ['mistral'],
    who: 'DeepSeek Platform customers with eligible accounts. Self-hosting follows the selected model’s license.',
    gate: 'A model name can point to a newer version than the one in a published test.',
    next: 'Verify billing, processing region and the exact model version before deploying.',
    data: 'Confirm where the provider processes requests, who can access logs and how long they are retained.',
    client:
      'App developers must address user consent, data rights and required notices. Review the model license separately.',
    cost: 'Peak hosted rate. DeepSeek charges half as much off-peak. Check the current UTC schedule and model version.',
  },
}
const channelNotes = {
  dayPartners: [
    'Product or service review',
    'Ask OpenAI to review a product integration or managed security service for customers.',
    'For vendors delivering a defined security product or service.',
    'Use Blue for work limited to your own organization.',
    'blue',
    'Describe the offering, customers and controls. Register interest with the partner team.',
    'Confirm customer data handling, approved outputs and contractual scope.',
  ],
  claudePartners: [
    'Product or service review',
    'Apply for a staff-reviewed service or a defensive product. Customers cannot prompt Claude or see its raw output.',
    'For organizations already approved for internal Cyber Verification.',
    'If internal verification is pending, start there.',
    'cvp',
    'Apply separately for each offering from the verified organization.',
    'Customers of a managed service receive only finished work reviewed by staff. Products require data retention and usage logs tied to each user for at least 90 days.',
  ],
  glasswing: [
    'Existing membership',
    'Existing Project Glasswing members transition to the Specialized tier of Cyber Verification.',
    'For existing members coordinating their transition.',
    'New applicants should choose the appropriate verification tier.',
    'cvp',
    'Use the verification portal for the receiving organization.',
    'Verify the receiving account’s safety monitoring and retention terms.',
  ],
  googlePartners: [
    'Partner inquiry',
    'Ask Google whether the intended work and customer arrangement are permitted under Fairwind.',
    'For organizations that need written clarification of client rights.',
    'For internal use, review standard Fairwind first.',
    'fairwind',
    'Ask your Google Cloud team. New customers can register interest.',
    'Confirm the approved users and permitted handling of customer data. No automatic resale rights.',
  ],
  bedrock: [
    'Cloud access channel',
    'Manage requests for supported restricted models through an AWS account or organization.',
    'For teams that must use an approved AWS environment.',
    'Provider approval and data requirements still apply. Check the underlying program.',
    'cvp',
    'Confirm the account and region. Use the management account or a delegated administrator for organization-wide requests.',
    'Check the model-specific retention terms. Claude cyber access on Bedrock requires an applicable exemption.',
  ],
  tempoPartners: [
    'Partner inquiry',
    'Explore integration or managed detection services with DeepTempo.',
    'For service providers or integrators serving external customers.',
    'For an internal assessment, use the detection assessment request.',
    'tempo',
    'Describe the service and intended deployment in the partner form.',
    'Confirm data ownership, location and deletion commitments with each customer.',
  ],
}
const decisionPrograms = Object.fromEntries(
  Object.entries(programNotes).map(([id, d]) => {
    const r = routes[id]
    return [
      id,
      {
        id,
        ...r,
        ...d,
        provider: labs[r.lab],
        models: catalog.filter((m) => m.route === id).sort(featuredOrder),
        guide: accessGuides[id],
      },
    ]
  }),
)
Object.keys(channelNotes).forEach((id) => {
  const [lab, name, who, client, action, link, source] = partnerships[id]
  const [type, offer, fit, alternative, alt, next, data] = channelNotes[id]
  decisionPrograms[id] = {
    id,
    lab,
    name,
    who,
    client,
    action,
    link,
    source,
    type,
    offer,
    fit,
    alternative,
    alt,
    next,
    data,
    provider: lab === 'aws' ? 'Amazon Web Services' : labs[lab],
    channel: true,
    models: [],
    cost: 'Undisclosed · confirm commercial terms with the provider.',
    prepare: {
      dayPartners: 'Describe the product or service, the customer group and how you will control access.',
      claudePartners:
        'List each offering, who operates it, how outputs are reviewed and what usage records you keep.',
      glasswing: 'Identify your current member account and the organization receiving access.',
      googlePartners: 'Bring the proposed customer workflow and a list of who would have access.',
      bedrock: 'Identify your AWS account, region, model and administrator. Confirm any retention exemption.',
      tempoPartners: 'Document the customer environment, data permissions and proposed support model.',
    }[id],
    gate: {
      dayPartners:
        'Describe each product or service and the controls that limit it to approved work. Registration only starts a review.',
      claudePartners:
        'Obtain internal verification first. Product applications are open only for Defense Access with data retention. Customers cannot direct Claude or see raw output.',
      glasswing: 'Confirm membership and the receiving organization with Anthropic.',
      googlePartners:
        'Google has no separate public resale application here. Confirm customer rights directly with Google Cloud.',
      bedrock:
        'Confirm approval for the right account, organization or project. Some programs require a separate opt-in after approval.',
      tempoPartners: 'An assessment request does not establish a commercial partnership.',
    }[id],
    compare: [alt],
  }
})
const decisionList = Object.values(decisionPrograms)
// Guide links retain the selected application, without putting the Finder answers in the URL.
const accountContext = {
  personal: { organization: 'individual' },
  government: { organization: 'government' },
  workspace: { deployment: 'app' },
}
function applicationKey(d, answers = {}) {
  if (!d.applications) return ''
  if (answers.organization === 'individual') return 'personal'
  if (answers.organization === 'government') return 'government'
  return answers.deployment === 'app' ? 'workspace' : ''
}
function programAction(d, answers) {
  return d.applications?.[applicationKey(d, answers)] || [d.action, d.link]
}
function programHash(d, answers) {
  const key = applicationKey(d, answers)
  return 'access/' + d.id + (key ? '/' + key : '')
}
function parseProgramHash(hash) {
  const match = /^#access\/([\w-]+)(?:\/([\w-]+))?$/.exec(hash)
  if (!match) return null
  const [, id, key] = match
  const program = Object.hasOwn(decisionPrograms, id) ? decisionPrograms[id] : null
  if (!program && !['route', 'partner'].includes(id)) return null
  if (key && (!Object.hasOwn(program?.applications || {}, key) || !Object.hasOwn(accountContext, key)))
    return null
  return { id, answers: key ? accountContext[key] : {} }
}
function finderDestination(section, answers = {}) {
  if (['route', 'partner'].includes(section)) return 'access/' + section
  if (section === 'platforms') {
    if (answers.deployment === 'local') return 'platforms/open'
    if (['product', 'outside'].includes(answers.deployment)) return 'platforms/paid'
  }
  return section
}
function routeConditions(d, answers = {}) {
  const { organization, goal, purpose } = answers
  if (!organization && !applicationKey(d, answers)) return d.gate
  if (goal === 'pentest' && answers.deployment !== 'review') {
    if (d.id === 'cvp')
      return 'An Enterprise owner or Console administrator can request a review. Individuals and Team accounts qualify for Defense Access only.'
    if (d.id === 'red')
      return 'Invitation only. Confirm existing Daybreak Blue approval with the organization owner. Contact sales only if you have no account director.'
    if (d.id === 'beacon')
      return 'Google reviews selected organizations. Existing customers should ask their Cloud team. The shared Fairwind form registers interest only.'
  }
  if (d.id === 'blue') {
    if (organization === 'individual')
      return 'You must be 18 or older with an eligible paid plan in a supported region. You need a physical security key and a second key or passkey. Personal access excludes the API.'
    if (organization === 'government')
      return 'Use the government form. Confirm the organization and projects covered before planning rollout.'
    if (answers.deployment === 'app')
      return 'A ChatGPT workspace owner applies for the organization. Confirm which staff will have access.'
    return 'An owner verifies the company. Workspace owners or admins enable staff access. An API organization owner enables eligible projects.'
  }
  if (d.id === 'cvp') {
    if (organization === 'individual')
      return answers.deployment === 'api'
        ? 'Apply through the verification portal with billing set up in Claude Console. Individuals can request Defense Access only.'
        : 'Individuals can request Defense Access only. Verify the account that will use Claude. The app requires an eligible paid plan.'
    return goal === 'special'
      ? 'Start with Defense Access. A specialized review depends on the work and the organization’s eligibility.'
      : 'Start with Defense Access. Verify the Team, Enterprise or Console account where your staff will work.'
  }
  if (d.id === 'claudePartners')
    return purpose === 'product'
      ? 'Defense Access only, with data retention and at least 90 days of user logs. Customers cannot direct Claude or see raw output.'
      : 'Get internal approval first. Clients can receive only staff-reviewed, finished work. They cannot direct Claude or see raw output.'
  if (['service', 'product'].includes(purpose) && ['console', 'fable', 'mistral'].includes(d.id))
    return d.client
  return d.gate
}
const finderFields = {
  organization: [
    'Who is applying?',
    {
      business: 'Company or nonprofit',
      critical: 'Critical infrastructure operator',
      government: 'Government or public agency',
      research: 'University or research lab',
      consultancy: 'Consultancy or managed security provider',
      vendor: 'Software or AI product company',
      individual: 'Individual or independent researcher',
      startup: 'Startup or small business',
    },
  ],
  goal: [
    'What do you need to do?',
    {
      pentest: 'Run an authorized penetration test',
      assess: 'Test an AI model, chatbot or agent',
      defense: 'Review security alerts',
      incident: 'Investigate a security incident',
      coding: 'Review code and proposed fixes',
      scan: 'Scan code repositories automatically',
      monitor: 'Monitor network activity',
      intel: 'Analyze threat intelligence',
      assurance: 'Prepare for an audit or risk review',
      special: 'Assess risks to critical systems',
    },
  ],
  deployment: [
    'How will you use it?',
    {
      any: 'Open to recommendations',
      app: 'Work in a hosted AI assistant',
      api: 'Connect through a model API',
      local: 'Run on our own infrastructure',
      aws: 'Use Amazon Bedrock',
      google: 'Use Google Cloud',
      product: 'Use a managed security product',
      outside: 'Hire an independent assessor',
    },
  ],
  purpose: [
    'Who will use the results?',
    {
      internal: 'Our team or just me',
      board: 'Executives or the board',
      audit: 'An auditor or regulator',
      service: 'A client receiving our report or service',
      product: 'Users of our customer-facing product',
      public: 'Researchers or the public',
    },
  ],
}
const assessmentDelivery = [
  'How will the assessment be delivered?',
  {
    inhouse: 'Our in-house team',
    outside: 'Hire an independent assessor',
    joint: 'Our team and an external specialist',
    clientwork: 'Our firm will deliver it for a client',
    review: 'Review a completed assessment',
    any: 'Still deciding who should do it',
  },
]
const finderField = (key, answers) =>
  key === 'deployment' && answers.goal === 'pentest' ? assessmentDelivery : finderFields[key]
const finderChoices = Object.keys(finderFields)
const questionHints = {
  organization: 'Choose the party responsible for the work and any agreement.',
  goal: 'Choose the main outcome. Testing an AI system has its own path.',
  deployment: 'Choose a requirement, or leave the delivery method open.',
  purpose: 'Choose the final audience, including anyone outside your organization.',
}
const applicantCheck = {
  business: 'Identify the business owner and the administrator who can approve access.',
  critical: 'Have the system owner and operational risk lead agree on acceptable business impact.',
  government: 'Check procurement rules and information classifications with the agency owner.',
  research: 'Confirm institutional approval and any restrictions on research data.',
  consultancy:
    'Confirm the client contract permits third-party processing and specifies who may see the findings.',
  vendor: 'Document which controls your company operates and which are left to customers.',
  individual:
    'Keep personal and organizational permissions separate. Verify the rights to any data you submit.',
  startup: 'Check who can sign for the business and what a pilot would cost at expected usage.',
}
const audienceCheck = {
  internal: 'Name the person responsible for reviewing findings and closing follow-up actions.',
  board: 'Summarize business impact, confidence, cost and the decision leadership needs to make.',
  audit:
    'Ask the recipient what evidence, independence and sign-off they will accept before committing funds.',
  service: 'Confirm delivery rights and agree on who reviews each client report before release.',
  product: 'Confirm product distribution rights, user controls and accountability for customer data.',
  public: 'Agree on publication rights, confidentiality and review of sensitive details before release.',
}
const deliveryCheck = {
  inhouse: 'Confirm whether the recipient accepts an internal report and who will sign it.',
  joint: 'Name the accountable lead and agree which organization owns the report and follow-up.',
  clientwork:
    'Check the signed client mandate and agree on any subcontractors before accepting the engagement.',
  review:
    'Check the assessment date, covered systems, stated limitations and evidence that the owner accepted the findings.',
  any: 'Agree on where sensitive data may go before selecting a delivery method.',
  app: 'Check the account plan, workspace permissions and retention settings.',
  api: 'Confirm the exact API entitlement, usage budget and whether requests may be retained.',
  local: 'Verify the license and confirm that processing and logs stay within the approved environment.',
  aws: 'Verify the AWS account, region, provider approval and applicable data terms.',
  google: 'Confirm the Google Cloud project, region and commercial terms with the account team.',
  product: 'Check product licensing, administrator requirements and how to export evidence.',
  outside:
    'Confirm assessor independence, confidentiality, reporting standards and the cost of a follow-up review.',
}
const assessmentSource = ['NIST assessment planning guide', 'https://csrc.nist.gov/pubs/sp/800/115/final']
function resolvePrograms(answers) {
  const { organization, goal, deployment, purpose } = answers
  const individual = organization === 'individual'
  const clients = ['service', 'product'].includes(purpose)
  const managed = deployment === 'product'
  const goalIsService = ['monitor', 'scan'].includes(goal)
  const outside = deployment === 'outside'
  const internalAudit = purpose === 'audit'
  const plan = (title, note, section = '', action = '', extra = {}) => ({
    ids: [],
    title,
    note,
    section,
    action,
    ...extra,
  })
  const routesFor = (ids, note) => ({
    ids,
    title: ids.length === 1 ? 'Review ' + decisionPrograms[ids[0]].name : 'Compare these starting points',
    note,
    section: '',
    action: '',
  })
  const unmatched = (note, section = '', action = '') =>
    plan('No confirmed program match', note, section, action, { unmatched: true })
  const partner = (note) => unmatched(note, 'partner', 'Review partnership terms')
  if (goal === 'pentest') {
    const review = deployment === 'review',
      service = deployment === 'clientwork' || clients
    const scope = review
      ? 'Check the original mandate, exclusions and sign-off. Document any gaps in the evidence.'
      : 'Obtain the system owner’s written permission, agreed scope, exclusions and a named approver.'
    const procurement = [
      'CREST procurement guidance',
      'https://www.crest-approved.org/buying-building-cyber-services/implementation-procurement-guides-resources/',
    ]
    const assessment = (ids, title, note, source = assessmentSource, section = '', action = '') => ({
      ids,
      title,
      note,
      source,
      extra: scope,
      assessment: true,
      section,
      action,
    })
    if (outside)
      return assessment(
        [],
        'Commission an independent penetration test',
        'Request a scoped proposal, a sample report and a fixed fee for follow-up. Confirm that the assessor meets the recipient’s independence requirements. You do not need to apply for a model to hire an assessor.',
        procurement,
      )
    if (service) {
      if (individual)
        return assessment(
          [],
          'Confirm the contracting organization',
          'Personal approval cannot authorize customer delivery. Have the business responsible for the service review partner terms before it accepts a client engagement.',
          assessmentSource,
          'partner',
          'Review partner programs',
        )
      if (purpose === 'product')
        return assessment(
          ['dayPartners'],
          'Confirm whether the product qualifies',
          'OpenAI accepts partner inquiries. This does not guarantee product approval. Anthropic accepts product applications only for Defense Access with data retention.',
        )
      return assessment(
        ['claudePartners', 'dayPartners'],
        'Request approval for client work',
        'Start with the partner program for the provider you use. Confirm who reviews the findings and whether the agreement covers delivery to customers. Internal approval alone does not cover this work.',
      )
    }
    if (review)
      return assessment(
        ['blue', 'cvp'],
        'Review the existing report first',
        'Check whether the findings meet the recipient’s requirements. If your team needs AI help reviewing a sensitive report, check the approved account below and obtain permission to share the data.',
      )
    if (individual)
      return assessment(
        [],
        'Identify the organization responsible for testing',
        'Personal subscriptions do not establish eligibility for an organizational assessment. Ask the system owner to confirm the engagement and review the organization’s application options.',
        assessmentSource,
        'route',
        'Review organizational access',
      )
    const regulated = ['critical', 'government', 'research'].includes(organization)
    const ids = regulated ? ['cvp', 'beacon', 'red'] : ['cvp', 'red']
    let note =
      deployment === 'joint'
        ? 'Agree on responsibilities with the external specialist. Each organization should confirm its own approval.'
        : deployment === 'any'
          ? 'First check whether the recipient accepts an internal report. If so, review the access options below. Otherwise, request an independent assessment.'
          : internalAudit
            ? 'Ask the auditor whether an in-house assessment is acceptable before applying.'
            : 'Obtain the owner’s written mandate before committing to a provider.'
    return assessment(
      ids,
      deployment === 'joint'
        ? 'Check access for a joint assessment'
        : deployment === 'any'
          ? 'Decide who will perform the assessment'
          : 'Check eligibility for an internal assessment',
      note +
        ' These programs review organizational access. They do not authorize the test or supply an independent report.',
    )
  }
  if (goal === 'assurance') {
    return plan(
      outside ? 'Commission an independent review' : 'Define the evidence you need',
      outside
        ? 'Ask the assessor to confirm scope, independence, reporting format and follow-up in the proposal.'
        : 'Identify the control or decision under review and the evidence its owner will accept. A benchmark score alone cannot show that your deployment meets a requirement.',
      outside ? '' : 'methodology',
      outside ? '' : 'Review evidence standards',
      { source: assessmentSource },
    )
  }
  if (goal === 'assess') {
    return plan(
      outside
        ? 'Request an independent AI assessment'
        : deployment === 'local'
          ? 'Evaluate self-hosted AI testing options'
          : 'Evaluate the AI system itself',
      outside
        ? 'Ask assessors how they document data exposure, inappropriate actions, unresolved risks and the limits of the review. Verify independence separately.'
        : managed
          ? 'Review commercial testing products for your deployed AI system. Confirm what is covered, what information leaves your environment and how findings are reported.'
          : 'Review how your model, app or agent handles sensitive information and permissions. Check coverage for your specific deployment and who reviews the findings.',
      'platforms',
      outside || managed
        ? 'Review commercial AI testing'
        : deployment === 'local'
          ? 'Review open-source AI testing'
          : 'Explore AI security testing',
    )
  }
  if (outside)
    return plan(
      'Define the assessment you want to buy',
      'The Atlas tracks programs and products. For an independent review, request a proposal with the scope, deliverables, data terms, cost and review date.',
      '',
      '',
      { source: assessmentSource },
    )
  if (deployment === 'local') {
    if (goal === 'monitor' && !individual && !clients)
      return routesFor(
        ['tempo'],
        'DeepTempo runs the free threat hunt in your environment. Confirm which records it can read and who will review the findings.',
      )
    if (goalIsService)
      return unmatched(
        'A self-hosted model is only one part of a monitoring or scanning service. Confirm local deployment and the support agreement directly with the vendor.',
      )
    return plan(
      'Review self-hosted models',
      'Start with models whose weights are available. Verify the license, compute requirements and maintenance costs.' +
        (clients ? ' Confirm customer use and redistribution separately.' : ''),
      'weights',
      'Explore open weights',
    )
  }
  if (clients) {
    if (individual)
      return partner(
        'Personal verification does not establish customer rights. Identify the contracting business and confirm permission to deliver the service.',
      )
    if (deployment === 'aws')
      return partner(
        'Cloud account approval does not establish rights to serve customers. Confirm both the provider’s commercial terms and your AWS account permissions.',
      )
    if (goalIsService) {
      if (goal === 'monitor' && ['any', 'product'].includes(deployment))
        return routesFor(
          ['tempoPartners'],
          'Ask about commercial integration, deployment and customer data rights before planning a pilot.',
        )
      return partner(
        'No customer delivery route is confirmed for that product and channel. Get written commercial terms from the vendor.',
      )
    }
    if (managed || deployment === 'app')
      return partner(
        'An internal subscription does not establish permission to deliver a product or service. Check the provider’s client terms before proceeding.',
      )
    if (deployment === 'google')
      return goal === 'coding'
        ? unmatched(
            'The listed Gemini API key page does not establish Google Cloud deployment terms for a customer product. Ask your Cloud team about the intended project.',
          )
        : routesFor(
            ['googlePartners'],
            'Use the Fairwind inquiry to confirm customer rights. Google does not list an automatic resale path here.',
          )
    if (goal === 'coding')
      return routesFor(
        ['console', 'fable', 'mistral'],
        'Review commercial API terms and any customer data restrictions before committing to an integration.',
      )
    return routesFor(
      ['dayPartners', 'claudePartners'],
      purpose === 'product'
        ? 'Request a separate review for the customer product. Describe what users control and how customer data is protected.'
        : 'Ask about approval for the specific service. Confirm who reviews each deliverable and what clients may receive.',
    )
  }
  if (goalIsService) {
    if (individual)
      return unmatched(
        'The Atlas has no verified option for a personal account. If you represent an organization, ask its administrator to confirm eligibility and apply.',
      )
    if (!['any', 'product'].includes(deployment))
      return unmatched(
        'The Atlas has no verified service for this delivery method. Check which deployment options your organization allows before requesting a review.',
      )
    return goal === 'scan'
      ? routesFor(
          ['mdash'],
          'Start with Defender XDR eligibility, preview approval and billable usage. Confirm coverage of the repositories you need.',
        )
      : routesFor(
          ['tempo'],
          'Request a free threat hunt in your own environment. Confirm timing, access to records and what the final report covers.',
        )
  }
  if (managed)
    return unmatched(
      'No managed product in this list covers the selected requirement. Review managed scanning or network monitoring if one fits, or change the delivery method.',
    )
  if (deployment === 'aws') {
    if (individual)
      return unmatched(
        'Check whether you administer an eligible AWS account or project and whether the model is available in your region.',
      )
    return routesFor(
      ['bedrock'],
      'Verify your account, region and model. Cloud administration, provider approval and data terms can each require a separate review.',
    )
  }
  if (deployment === 'google') {
    if (individual || goal === 'coding')
      return unmatched(
        'AI Studio access alone cannot confirm availability in your Google Cloud project. Verify the exact model, billing account and region with your administrator.',
      )
    return routesFor(
      ['fairwind'],
      'Ask the Google Cloud account team which defensive edition fits the project. Dedicated Gemini access requires review.',
    )
  }
  if (goal === 'coding') {
    if (deployment === 'app')
      return plan(
        'Check your existing assistant plan',
        'For routine code review, first confirm which workspace is approved for source code and whether a separate security program is needed.',
        'models',
        'Review the model index',
      )
    return routesFor(
      ['console', 'fable', 'mistral'],
      'Compare general model APIs for ordinary development work. Confirm the model version and billing agreement before reviewing sensitive code.',
    )
  }
  if (individual) {
    if (goal === 'special')
      return unmatched(
        'Confirm the responsible institution and system owner before requesting a review for critical infrastructure.',
      )
    if (deployment === 'api')
      return routesFor(
        ['cvp'],
        'Individuals with billing enabled in Claude Console can apply for Defense Access. Personal Daybreak Blue approval excludes API use.',
      )
    return routesFor(
      ['blue', 'cvp'],
      'Check the personal subscription, region and identity requirements. Personal verification has a narrower scope than organizational access.',
    )
  }
  if (deployment === 'app')
    return routesFor(
      ['blue', 'cvp'],
      'Review ChatGPT workspace and Claude plan eligibility. Verify the account that will handle sensitive data before using the assistant.',
    )
  if (goal === 'special') {
    const selected = ['critical', 'government', 'research'].includes(organization)
    return routesFor(
      selected ? ['fairwind', 'cvp', 'beacon'] : ['fairwind', 'cvp'],
      'Start with standard defensive access. Critical systems alone do not establish eligibility for a higher tier.' +
        (selected ? ' Review Beacon only if the organization has a documented need for Titanium.' : ''),
    )
  }
  const rationale =
    goal === 'incident'
      ? 'Confirm retention and access to incident records first. A model can support analysis. Your response team remains responsible for decisions.'
      : goal === 'intel'
        ? 'Choose a program that can handle the sensitivity of your source reports. Verify material conclusions against the underlying evidence.'
        : organization === 'government'
          ? 'Use the government route for OpenAI. Check public sector contracting terms with each provider.'
          : organization === 'critical'
            ? 'Start with standard defensive access. Critical infrastructure status alone does not require a specialized tier.'
            : 'Compare standard defensive programs against your current accounts and data requirements.'
  return routesFor(['fairwind', 'blue', 'cvp'], rationale)
}
function decisionChecks(a, result) {
  return [
    result.extra,
    applicantCheck[a.organization],
    a.goal === 'pentest' && a.deployment === 'any'
      ? 'Choose an internal or independent assessor based on the recipient’s evidence requirements.'
      : deliveryCheck[a.deployment],
    audienceCheck[a.purpose],
  ].filter(Boolean)
}
function recommendPrograms(answers) {
  const r = resolvePrograms(answers)
  if (r.unmatched && !r.section) {
    r.section = answers.deployment === 'local' ? 'weights' : 'route'
    r.action = r.section === 'weights' ? 'Review open weights' : 'Browse access requirements'
  }
  if (r.unmatched && answers.deployment !== 'any') {
    const alternative = resolvePrograms({ ...answers, deployment: 'any' })
    if (alternative.ids.length) r.alternatives = alternative.ids
  }
  if (r.ids.length > 1 && answers.goal !== 'pentest') {
    if (r.ids.every((id) => decisionPrograms[id].channel))
      r.title =
        answers.purpose === 'product'
          ? 'Review customer product permissions'
          : 'Review client service permissions'
    else if (answers.goal === 'coding') r.title = 'Compare general API access'
    else if (answers.organization === 'individual') r.title = 'Check personal account eligibility'
    else if (answers.goal === 'special') r.title = 'Compare access for critical systems'
    else if (answers.deployment === 'app') r.title = 'Verify your assistant workspace'
    else
      r.title =
        {
          incident: 'Check approval for incident data',
          intel: 'Compare access for threat analysis',
          defense: 'Compare access for alert review',
        }[answers.goal] || r.title
  }
  return r
}
function finderRationale(d, a) {
  if (a.goal === 'pentest') {
    if (a.deployment === 'review' && !d.channel)
      return 'For internal review of existing findings, subject to permission to share the report.'
    const reasons = {
      cvp: 'Anthropic reviews organizational applications for authorized security assessments under Cyber Verification.',
      red: 'If your organization already holds Blue approval, ask your account director whether a further review applies.',
      beacon:
        'An additional Google review may apply to selected infrastructure operators, public agencies and research organizations.',
      claudePartners:
        'For a verified organization seeking approval to deliver staff-reviewed work to a client.',
      dayPartners:
        'OpenAI accepts expressions of interest from security vendors and managed service providers.',
    }
    if (reasons[d.id]) return reasons[d.id]
  }
  return d.offer
}
