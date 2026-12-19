// The curated, point-in-time directory. Prices are USD per 1M uncached text tokens.
// The access directory and the pricing/evaluation evidence intentionally have different URLs.
const reviewed = '2026-12-19'
const labs = {
  mistral: 'Mistral AI',
  deepseek: 'DeepSeek',
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google DeepMind',
  microsoft: 'Microsoft AI',
  cisco: 'Cisco',
  dream: 'Dream',
  trend: 'Trend Micro',
  ibm: 'IBM Research',
  ris: 'RISys Lab',
  lily: 'Sego Lily Labs',
  beyond: 'BeyondMemory',
  meta: 'Meta',
  protect: 'Protect AI',
  qwen: 'Qwen',
  zai: 'Z.ai',
  tempo: 'DeepTempo',
}
const blueURL = 'https://platform.openai.com/settings/organization/status-and-access'
const blueApplications = {
  workspace: ['Workspace application', 'https://chatgpt.com/admin/status-and-access'],
  personal: ['Individual application', 'https://chatgpt.com/cyber'],
  government: ['Government form', 'https://openai.com/form/enterprise-trusted-access-for-cyber/'],
}
const policy = 'https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access'
const cvpURL = 'https://portal.anthropic.com/programs'
const cvpPolicy = 'https://support.claude.com/en/articles/14604842-cyber-verification-program'
const fairwind = 'https://deepmind.google/fairwind-program/'
const contact = 'https://cloud.google.com/resources/fairwind-program'
const msForm =
  'https://forms.cloud.microsoft/pages/responsepage.aspx?id=v4j5cvGGr0GRqy180BHbR5n91RGSMY5MoMjm9pNflCtUODBFQ0NKTllWTkRWRTY3TU0zQkg5S1JXSiQlQCN0PWcu&route=shorturl'
const dayPartner = 'https://openai.com/daybreak/partners/#register-interest'
const claudeRate = 'https://platform.claude.com/docs/en/about-claude/pricing'
const gRate = 'https://cloud.google.com/model-garden/pricing'
const openModel = 'https://developers.openai.com/api/docs/models/'
const socSource = 'https://socbench.org/detection/'
const route = (lab, name, action, link, kind, audience, note, external, source, extra = {}) => ({
  lab,
  name,
  action,
  link,
  kind,
  audience,
  note,
  external,
  source,
  ...extra,
})
const dayClient = 'Internal use only. Customer services and product integrations need separate authorization.'
const partner = { partner: 'Partner interest form', partnerUrl: dayPartner }
const ggClient =
  'Google restricts sharing, resale and redistribution. Get written confirmation before using the program to provide a service to customers.'
const routes = {
  mistral: route(
    'mistral',
    'Mistral API',
    'Open admin key page',
    'https://admin.mistral.ai/organization/api-keys',
    'Sign-in required',
    'API customers and self-hosting teams',
    'Use a Mistral workspace for hosted access. Model cards also link to the open weights.',
    'Check the Mistral Ecosystem Open Weight License before distributing or using weights commercially.',
    'https://docs.mistral.ai/admin/identity-access/api-keys',
  ),
  deepseek: route(
    'deepseek',
    'DeepSeek API',
    'Manage API keys',
    'https://platform.deepseek.com/api_keys',
    'Sign-in required',
    'API customers and self-hosting teams',
    'Sign in with a DeepSeek Platform account. The provider links to this page, but automated checks could not open it.',
    'Confirm data residency and retention for hosted use. The model cards specify the weights license.',
    'https://api-docs.deepseek.com/quick_start/pricing/',
  ),
  fable: route(
    'anthropic',
    'Claude API',
    'Open Console',
    'https://platform.claude.com/settings/keys',
    'Sign-in required',
    'Claude API customers',
    'Choose an eligible Claude plan or a Claude Platform workspace with API billing. Fable and Mythos use separate access routes.',
    'Some security requests may be routed to another model. Confirm the served version before comparing deployments.',
    'https://www.anthropic.com/claude/fable',
  ),
  red: route(
    'openai',
    'Daybreak Red',
    'Contact Cyber Sales',
    'https://openai.com/daybreak/contact-cyber-sales/',
    'Invitation only',
    'Approved organizations',
    'Start with Blue. An owner requests a Red review from the account director. Without a director, contact Cyber Sales. The contact form cannot grant Red access.',
    dayClient,
    policy,
    { ...partner, other: [['Blue prerequisite', blueURL]] },
  ),
  blue: route(
    'openai',
    'Daybreak Blue',
    'API admin portal',
    blueURL,
    'Sign-in required',
    'Organizations and individuals',
    'A workspace or API organization owner applies for a company. An eligible individual can apply for ChatGPT and Codex with ChatGPT sign-in. Individual approval excludes API access.',
    dayClient,
    policy,
    {
      ...partner,
      applications: blueApplications,
      other: Object.values(blueApplications),
    },
  ),
  cvp: route(
    'anthropic',
    'Cyber Verification',
    'Open verification portal',
    cvpURL,
    'Sign-in required',
    'Individuals and organizations',
    'Individuals can request Defense Access. Console and Enterprise organizations can also request Red Team or Specialized Access. Availability depends on the model and account.',
    'Internal verification does not cover work for customers. Use the same organization to request separate approval for each product or managed service.',
    cvpPolicy,
    {
      partner: 'Partner verification portal',
      partnerUrl: cvpURL,
      other: [
        ['Link AWS', 'https://portal.anthropic.com/link?account_source=aws&program=cvp'],
        ['Link Google Cloud', 'https://portal.anthropic.com/link?account_source=gcp&program=cvp'],
        ['Data controls application', 'https://portal.anthropic.com/programs/efs-application'],
      ],
    },
  ),
  beacon: route(
    'google',
    'Fairwind Beacon',
    'Fairwind interest form',
    contact,
    'Interest form',
    'Selected organizations',
    'Gemini Titanium requires a separate Beacon review. Existing customers should ask their Google Cloud team. The Fairwind form starts an inquiry.',
    ggClient,
    fairwind,
  ),
  fairwind: route(
    'google',
    'Fairwind',
    'Fairwind interest form',
    contact,
    'Interest form',
    'Vetted enterprises',
    'Ask Google Cloud to approve the specific cyber edition. New customers can register interest using the Fairwind form.',
    ggClient,
    fairwind,
  ),
  mdash: route(
    'microsoft',
    'Codename MDASH',
    'Register interest',
    msForm,
    'Interest form',
    'Verified defenders',
    'Microsoft verifies defenders for access through Codename MDASH. The interest form starts a product inquiry.',
    'Request a product quote and confirm authorization, tenant boundaries and customer data handling.',
    'https://microsoft.ai/models/mai-cyber-2-flash/',
  ),
  tempo: route(
    'tempo',
    'Detection assessment',
    'Request assessment',
    'https://www.deeptempo.ai/assessment-request',
    'Request form',
    'Security operations teams',
    'Request a detection assessment. LogLM runs within a security product and has no public per-token rate in the cited material.',
    'Discuss your service delivery and data rights with DeepTempo.',
    'https://www.deeptempo.ai/contact-us',
    { partner: 'Become a partner', partnerUrl: 'https://www.deeptempo.ai/become-partner' },
  ),
  console: route(
    'google',
    'Gemini API',
    'Open AI Studio',
    'https://aistudio.google.com/apikey',
    'Sign-in required',
    'API customers',
    'Check which version your Google Cloud project supports. AI Studio can route requests to a different version. Fairwind eligibility is separate.',
    'Check the Gemini API terms for customer apps, including paid-service requirements in the EEA, UK and Switzerland. Fairwind has separate restrictions.',
    gRate,
  ),
  weights: route(
    null,
    'Model card',
    'View model card',
    null,
    'Self-hosted',
    'Self-hosted',
    'Read the license on the model card. If access requires approval, sign in to the host and submit the publisher’s request form.',
    'Review the base license, model changes, and redistribution terms for each deployment.',
  ),
}
// Shared by the access directory and the model inspector.
const accessGuides = {
  blue: {
    who: 'For a company, the ChatGPT workspace owner or API organization owner applies. Individuals aged 18 or older can apply with an eligible paid personal account in a supported region.',
    prepare:
      'Companies verify their legal identity and the person applying. Describe the security work, the people who need access and how you will control use.',
    details: [
      [
        'Personal accounts',
        'You may need a photo ID and a live selfie. Advanced Account Security requires a physical FIDO2 key plus a backup. Personal approval covers ChatGPT and Codex with ChatGPT sign-in. It excludes the API.',
      ],
      [
        'Company access',
        'One request covers a linked workspace and API organization. After approval, an administrator enables access for approved staff or projects. Governments have a separate form.',
      ],
      [
        'Model limits',
        'Blue covers eligible models, including GPT-6 Sol and Luna. It does not grant GPT-6 Cyber. For newer general models, check the model list against your organization’s approval.',
      ],
    ],
    sources: [
      [
        'Eligibility checklist',
        'https://help.openai.com/en/articles/20001734-openai-daybreak-trusted-access-requirements',
      ],
    ],
  },
  red: {
    who: 'Organizations with Blue approval can be considered by invitation. The workspace or API organization owner should contact their OpenAI account director. Cyber Sales is the route if you have no director.',
    prepare:
      'Explain why Blue is insufficient. Bring a current SOC 2 Type II report, ISO 27001 certificate or accepted equivalent, plus evidence of device protection and staff access reviews.',
    details: [
      [
        'Security review',
        'Be ready to show how you manage devices, monitor misuse, remove access when staff leave and report incidents. Red requires single sign-on or phishing-resistant multifactor authentication in the cases listed by OpenAI.',
      ],
      [
        'API requirements',
        'From 30 January 2027, OpenAI requires verified workload identities or an approved network address list for Red API use. The network-only option also requires short-lived credentials.',
      ],
      [
        'Separate approvals',
        'GPT-6 Cyber requires its own approval. Red does not change your data retention terms. Projects that keep no customer data must also meet OpenAI’s Private Safety Processing requirements for GPT-6 Cyber.',
      ],
    ],
    sources: [
      [
        'Eligibility checklist',
        'https://help.openai.com/en/articles/20001734-openai-daybreak-trusted-access-requirements',
      ],
    ],
  },
  cvp: {
    who: 'Individuals with a paid Claude plan or billed Claude API account can request Defense Access. Team plans qualify for Defense. Eligible Enterprise and Console organizations can also apply for Red Team or Specialized Access.',
    prepare:
      'Apply from the account that will use Claude. For an organization, an owner or Console admin submits the legal name, address, registration number, work email and a description of the work.',
    details: [
      [
        'Identity and account',
        'Individuals should have an original photo ID and a camera phone ready. Approval stays with the account or organization that applied. Claude and its API console are separate. Link the right cloud account first if using a cloud partner.',
      ],
      [
        'Defense Access',
        'For organizations, confirm multifactor sign-in and rotation of API keys at least weekly. From 28 February 2027, Anthropic requires phishing-resistant sign-in and disallows static or long-lived API keys at this tier.',
      ],
      [
        'Higher tiers',
        'Red Team Access is for organizations whose core work includes authorized assessments. Specialized Access has a deeper review for work on critical systems. Operating critical infrastructure alone does not qualify a team.',
      ],
      [
        'Mythos and retention',
        'Anthropic lists Mythos in all three tiers. Confirm the exact version. Fable and Mythos normally require 30 days of safety monitoring records. Ask about exceptions and any required Bedrock exemption before sending sensitive material.',
      ],
    ],
    sources: [
      ['Mythos availability', 'https://www.anthropic.com/claude/mythos'],
      [
        'Client work rules',
        'https://support.claude.com/en/articles/18991323-anthropic-cyber-defender-program-requirements',
      ],
    ],
  },
  beacon: {
    who: 'Google reviews organizations that need Gemini Titanium, including critical infrastructure operators, eligible government bodies and authorized security research teams.',
    prepare:
      'Ask your Google Cloud team about Beacon. Explain the work, name the person accountable for security and prepare for a deeper review of access controls. New customers can use the Fairwind interest form.',
    details: [
      [
        'What changes with Beacon',
        'Beacon includes the standard Fairwind models and adds Titanium. Google checks the organization’s track record and security leadership, such as a CISO, and reviews technical controls more closely than for standard Fairwind.',
      ],
      [
        'What the form does',
        'The form starts a conversation with Google Cloud. It does not itself approve Beacon or enable Titanium. Confirm the project, model and permitted use with your account team.',
      ],
    ],
    sources: [
      ['Monitoring terms', 'https://docs.cloud.google.com/gemini/platform/models/safety/abuse-monitoring'],
      [
        'Titanium availability',
        'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/',
      ],
    ],
  },
  fairwind: {
    who: 'Google considers vetted companies, security teams, defensive software vendors and research labs. Academic labs working on defensive evaluations can apply.',
    prepare:
      'Existing customers should contact their Google Cloud team. New customers can submit a business email and company details through the Fairwind form. Specify the cyber model and intended use.',
    details: [
      [
        'Review criteria',
        'Google checks the organization’s history and security practices. Identify the person responsible for security, explain how staff sign in and confirm that the organization can follow Google’s use restrictions.',
      ],
      [
        'Scope of approval',
        'Confirm access for each version and project. Standard Gemini access does not cover the cyber editions. Gemini Titanium has a separate Beacon review.',
      ],
    ],
    sources: [
      ['Monitoring terms', 'https://docs.cloud.google.com/gemini/platform/models/safety/abuse-monitoring'],
    ],
  },
  mdash: {
    who: 'Microsoft reviews requests from organizations with a qualifying Defender XDR plan. Separate approval is required to join the preview.',
    prepare:
      'Confirm the Defender plan, Azure subscription, administrator and repository permissions. Check which regions support the service before connecting code.',
    details: [
      [
        'What you receive',
        'MDASH starts with its Standard model. Approved teams can select MAI Cyber in preview. The form requests access to a scanning service.',
      ],
      [
        'Planning a trial',
        'Foundry tokens are billable. Defender XDR stores encrypted code and findings. Confirm where inference happens and how to delete stored material.',
      ],
    ],
    sources: [
      [
        'Preview requirements',
        'https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview',
      ],
      [
        'Onboarding',
        'https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-onboarding',
      ],
      [
        'Billing and data',
        'https://learn.microsoft.com/en-us/security-exposure-management/codename-mdash-faq',
      ],
    ],
  },
  tempo: {
    who: 'Security operations teams evaluating network monitoring can request a DeepTempo assessment. A LogLM software license or direct model API is a separate question.',
    prepare:
      'Identify the network data source and approximate volume. Confirm who can approve access to traffic metadata inside your environment.',
    details: [
      [
        'Trial scope',
        'DeepTempo offers a free threat hunt in your environment. It aims to deliver initial findings in five business days. Ask about scheduling and data retention.',
      ],
      [
        'After the assessment',
        'Production licensing is per site and depends on the amount of telemetry. Request a quote based on your data volume.',
      ],
    ],
    sources: [
      ['Assessment scope', 'https://www.deeptempo.ai/assessment'],
      ['Deployment and pricing', 'https://www.deeptempo.ai/faq'],
    ],
  },
  fable: {
    who: 'Paid Claude customers can use Fable 5.2. Pro and standard seats on Team or seat-based Enterprise plans require usage credits. API access requires a billed organization or a supported cloud provider.',
    prepare:
      'For API use, confirm billing and workspace access with your administrator. The console link manages API keys. Check API billing separately from your Claude subscription.',
    details: [
      [
        'Ordinary access',
        'This is the general Fable model. The Cyber Verification Program lists Mythos, Opus and Sonnet separately. Ask which model will serve the security work you plan to evaluate.',
      ],
      [
        'Cost',
        'Published token prices refer to the standard Claude API. Check fast mode, regional pricing and the terms of any cloud marketplace separately.',
      ],
    ],
    sources: [
      ['API pricing', 'https://platform.claude.com/docs/en/about-claude/pricing'],
      ['Plan coverage', 'https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan'],
      ['Data retention', 'https://support.claude.com/en/articles/15425695-covered-models'],
    ],
  },
  console: {
    who: 'Developers with an eligible Google account in a supported region can use AI Studio. Organizations should confirm which project and model their administrator permits.',
    prepare:
      'Choose the project responsible for billing. Check whether the model is available on your chosen platform and in your region. Your administrator may need to grant permission to manage keys.',
    details: [
      [
        'Platform and cost',
        'Prices use Google Cloud global rates. For Argon or 3.5 Flash, use the Google Cloud links in the model index. AI Studio can route these names to newer models. Neon and Carbon require a verified enterprise in a supported region on Google Cloud.',
      ],
      [
        'Security editions',
        'An AI Studio key alone does not provide Fairwind or Beacon access. Use those programs to ask about restricted editions.',
      ],
    ],
    sources: [
      ['Google Cloud model versions', 'https://docs.cloud.google.com/gemini/platform/models/model-versions'],
      ['AI Studio retirements', 'https://ai.google.dev/gemini-api/docs/deprecations'],
      ['Gemini API terms', 'https://ai.google.dev/gemini-api/terms'],
      ['Project and key access', 'https://ai.google.dev/gemini-api/docs/api-key'],
      ['Supported regions', 'https://ai.google.dev/gemini-api/docs/available-regions'],
    ],
  },
  mistral: {
    who: 'Organization admins can manage API keys across Mistral workspaces. Developers can manage their own keys in their Studio profile if their role permits it.',
    prepare:
      'Confirm the billing workspace and the model version you want to evaluate. The admin link requires sign-in. For self-hosting, check the license on the exact model card.',
    details: [
      [
        'Hosted or self-hosted',
        'The listed API rates apply to Mistral’s hosted service. Hosting the weights yourself adds infrastructure and operations costs. Review the license for your intended commercial use.',
      ],
      [
        'Preview status',
        'Nano and Flash are public previews. Confirm support, rate limits and version stability before making them part of a long-term deployment.',
      ],
    ],
    sources: [
      ['Data retention', 'https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr'],
      [
        'Preview and pricing',
        'https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview',
      ],
    ],
  },
  deepseek: {
    who: 'For the hosted service, sign in to a DeepSeek Platform account. The key page is account-specific. The open-weight releases have separate model cards.',
    prepare:
      'Confirm account funding, data handling and the version served by the API. The Flash name currently routes to the December 1214 release. The October 1017 result applies only to that earlier release.',
    details: [
      [
        'Rates and version',
        'The index shows peak uncached rates. Off-peak rates are half as much. Check DeepSeek’s current schedule and the checkpoint before comparing costs.',
      ],
      [
        'Before sending company data',
        'Ask where data is processed, what the service retains and which account controls your organization requires. Check the weights license separately for self-hosting.',
      ],
    ],
    sources: [
      [
        'Platform terms',
        'https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html',
      ],
      ['Provider account guide', 'https://api-docs.deepseek.com/'],
    ],
  },
}
const partnerships = {
  dayPartners: [
    'openai',
    'Daybreak partners',
    'Security vendors and service providers',
    'Register a product integration or managed security service for review. Explain which customers will benefit and how you will limit use to approved work. Internal Daybreak access does not grant resale or distribution rights.',
    'Partner interest form',
    dayPartner,
    'https://openai.com/daybreak/partners/',
  ],
  claudePartners: [
    'anthropic',
    'Cyber Defender partners',
    'Approved CVP organizations',
    'Apply separately for each staff-reviewed managed service or constrained defensive product. Products require Defense Access and data retention. Applications for products that let customers direct Claude or see raw output are closed.',
    'Open partner portal',
    cvpURL,
    'https://support.claude.com/en/articles/18991323-anthropic-cyber-defender-program-requirements',
  ],
  glasswing: [
    'anthropic',
    'Project Glasswing',
    'Existing members',
    'Existing members transition to Specialized Access. New applicants can request the relevant Cyber Verification tier.',
    'Open CVP portal',
    cvpURL,
    'https://www.anthropic.com/glasswing',
  ],
  googlePartners: [
    'google',
    'Fairwind partners',
    'Selected enterprise and research partners',
    'Ask your account team or use the standard Fairwind interest form to discuss client work. This is an inquiry. Obtain explicit permission before distributing access or sharing results.',
    'Fairwind interest form',
    contact,
    fairwind,
  ],
  bedrock: [
    'aws',
    'Amazon Bedrock',
    'AWS administrators',
    'Decide whether approval is needed for one account, a project or the organization. For organization-wide requests, use the management account or a delegated Bedrock administrator. After provider approval, check whether AWS requires a separate opt-in. Some programs enroll automatically. Confirm retention conditions.',
    'Open AWS portal',
    'https://us-east-1.console.aws.amazon.com/bedrock-runtime/trusted-access-programs',
    'https://docs.aws.amazon.com/bedrock/latest/userguide/trusted-access-programs.html',
  ],
  tempoPartners: [
    'tempo',
    'DeepTempo partners',
    'Security providers and integrators',
    'Submit a partnership inquiry separately from a detection assessment.',
    'Partner form',
    'https://www.deeptempo.ai/become-partner',
    'https://www.deeptempo.ai/contact-us',
  ],
}
const catalog = []
function add(id, name, lab, program, rates, focus, summary, source, extra = {}) {
  const r = routes[program]
  catalog.push({
    id,
    name,
    lab,
    route: program,
    delivery: 'API',
    rates,
    focus,
    summary,
    source,
    requirement: r.note.split(/\. (?=[A-Z])/)[0].replace(/\.$/, '') + '.',
    ...extra,
  })
}
function oa(id, name, rate, program, focus, info) {
  const cyber = name.endsWith('Cyber')
  add(
    id,
    'GPT-' + name,
    'openai',
    program,
    rate,
    focus,
    info,
    openModel + 'gpt-' + name.toLowerCase().replaceAll(' ', '-'),
    {
      long: [rate[0] * 2, rate[1] * 1.5],
      general: !cyber,
      individual: program === 'blue',
      requirement:
        id === 'gpt6'
          ? 'Your organization needs Daybreak Red and separate approval for GPT-6 Cyber. Ask the account team to confirm both.'
          : cyber
            ? 'Daybreak Red approval and project enablement.'
            : program === 'red'
              ? ['astra62', 'sol62'].includes(id)
                ? 'Standard access is separate. This version needs Daybreak Red for expanded security permissions.'
                : 'Standard access is separate. Expanded security permissions require a Red-approved organization. OpenAI lists a limited exception for eligible Blue users inside it.'
              : id === 'gpt54'
                ? 'OpenAI does not name this version in its current Daybreak table. Confirm eligibility before applying.'
                : 'Standard use is separate. Apply for Blue for eligible security work.',
    },
  )
}
const mythosPage = 'https://www.anthropic.com/claude-fable-and-mythos-5-2'
function claude(id, name, price, focus, info) {
  const myth = name.startsWith('Mythos')
  add(id, 'Claude ' + name, 'anthropic', 'cvp', [price, price * 5], focus, info, claudeRate, {
    general: !myth,
    individual: true,
    requirement: myth
      ? 'Apply for Cyber Verification for the account that will use Mythos. Anthropic lists Mythos under Defense Access, including eligible individuals. Confirm the version after verification.'
      : 'Standard use is separate. Request a CVP tier for covered security work.',
  })
}
const titaniumPage =
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/'
oa(
  'gpt6',
  '6 Cyber',
  [20, 100],
  'red',
  'Code security',
  'Purpose-built for code review and remediation. Red approval alone does not unlock this version.',
)
claude(
  'mythos',
  'Mythos 5.2',
  8,
  'Security research',
  'Verified security research and analysis. Starting price excludes fast mode.',
)
add(
  'titanium',
  'Gemini Titanium',
  'google',
  'beacon',
  [6, 30],
  'Incident response',
  'Specialized model for alert analysis, code repair and incident investigation.',
  titaniumPage,
  {
    requirement:
      'Ask your Google Cloud account team for Fairwind Beacon review. Standard Fairwind approval does not cover Titanium.',
    modelPage: gRate,
  },
)
oa(
  'gpt56',
  '5.6 Cyber',
  [12.5, 75],
  'red',
  'Code security',
  'Specialized security review for approved teams.',
)
for (const [id, version, slug, rate] of [
  ['neon', '4 Neon for cyber', '4-neon', 3],
  ['carbon', '4 Carbon for cyber', '4-carbon', 4],
  ['argon', '4 Argon for cyber', '4-argon', 4],
  ['flash38', '3.8 Flash Cyber', '3-8-flash-cyber', 1.5],
]) {
  add(
    id,
    'Gemini ' + version,
    'google',
    'fairwind',
    [rate, rate * 5],
    'Code security',
    'Allowlisted Google Cloud model for defensive security. Global on-demand rates for the cyber SKU exclude promotional credits.',
    gRate,
    { modelPage: 'https://docs.cloud.google.com/gemini/platform/models/gemini/' + slug },
  )
}
add(
  'mai',
  'MAI Cyber 2 Flash',
  'microsoft',
  'mdash',
  null,
  'Code security',
  'An optional preview model in Microsoft’s MDASH scanning service. Standard is selected by default.',
  'https://microsoft.ai/models/mai-cyber-2-flash/',
  { delivery: 'Product' },
)
claude(
  'mythos51',
  'Mythos 5.1',
  10,
  'Security research',
  'Earlier verified research model. Check version availability in the portal.',
)
claude('opus', 'Opus 5.5', 4, 'General model', 'General model eligible for verified cybersecurity workflows.')
claude(
  'sonnet',
  'Sonnet 5.5',
  2,
  'General model',
  'General model with a separate cyber verification program.',
)
add(
  'loglm',
  'LogLM',
  'tempo',
  'tempo',
  null,
  'Network detection',
  'Specialized network telemetry model. SOCBench reports a projected classifier result.',
  routes.tempo.link,
  { delivery: 'Product', modelPage: socSource },
)
const oaVersions = [
  ['astra63', '6.3 Astra', 8, 40],
  ['sol62', '6.2 Sol', 2, 10],
  ['astra62', '6.2 Astra', 8, 40],
  ['terra', '6.1 Terra', 1, 5],
  ['sol61', '6.1 Sol', 2, 10],
  ['astra', '6 Astra', 10, 50],
  ['sol', '6 Sol', 2, 10],
  ['luna', '6 Luna', 0.1, 0.5],
  ['sol56', '5.6 Sol', 5, 30],
  ['gpt55', '5.5', 5, 30],
  ['gpt54', '5.4', 2.5, 15],
]
oaVersions.forEach(([id, ver, i, o], n) =>
  oa(
    id,
    ver,
    [i, o],
    n < 6 ? 'red' : 'blue',
    'General model',
    id === 'gpt54'
      ? 'General API model. Confirm Daybreak eligibility with OpenAI.'
      : 'General-purpose model in the Daybreak access matrix. Pricing is for standard API use.',
  ),
)
// Give buyers the exact Cloud model linked by the publisher, even when
// the general AI Studio portal routes older names to another release.
function cloudModel(slug, requirement, enterprise = false) {
  const studio = slug === '3.5-flash' ? 'generative/multimodal/create/text' : 'studio/chat'
  return {
    general: true,
    individual: !enterprise,
    requirement,
    modelPage: 'https://docs.cloud.google.com/gemini/platform/models/gemini/' + slug.replace('.', '-'),
    access: {
      name: 'Google Cloud',
      action: 'Open in Google Cloud',
      link: 'https://console.cloud.google.com/agent-platform/' + studio + '?model=gemini-' + slug,
    },
  }
}
add(
  'flash35',
  'Gemini 3.5 Flash',
  'google',
  'console',
  [1.5, 9],
  'General model',
  'Included as a general API baseline in the BeyondMemory threat intelligence evaluation.',
  gRate,
  cloudModel('3.5-flash', 'Use an eligible Google Cloud project for this version. AI Studio may serve Gemini 3.6 instead.'),
)
function weights(id, name, lab, slug, license, focus, summary, opts = {}) {
  add(id, name, lab, 'weights', null, focus, summary, 'https://huggingface.co/' + slug, {
    license,
    individual: true,
    delivery: 'Open weights',
    requirement:
      (opts.gated
        ? 'Sign in to Hugging Face and request access on the model card. Approval is controlled by the publisher. '
        : 'This entry is for a model you host yourself. You supply the hardware and support. ') +
      'Review the ' +
      license +
      ' license and upstream notices before hosting.',
    ...opts,
  })
}
const ap = 'Apache 2.0'
weights(
  'reasoning',
  'Foundation-Sec-8B-Reasoning',
  'cisco',
  'fdtn-ai/Foundation-Sec-8B-Reasoning',
  'Cisco NOTICE',
  'Threat intelligence',
  'Reasoning about threat reports and vulnerability classifications. Review the license notice in the model repository.',
)
weights(
  'base',
  'Foundation-Sec-8B',
  'cisco',
  'fdtn-ai/Foundation-Sec-8B',
  ap,
  'Threat intelligence',
  'Base model for adapting cybersecurity language tasks.',
)
weights(
  'instruct',
  'Foundation-Sec-8B-Instruct',
  'cisco',
  'fdtn-ai/Foundation-Sec-8B-Instruct',
  'Cisco NOTICE',
  'Threat intelligence',
  'Instruction-tuned version for security questions and analysis.',
)
weights(
  'mist30',
  'MiST 30B A3B',
  'dream',
  'dreamgroup/MiST-30B-A3B',
  ap + ' + OpenMDW',
  'Threat intelligence',
  'Sparse security language model. The upstream NVIDIA materials retain their own terms.',
)
weights(
  'mist8',
  'MiST 8B',
  'dream',
  'dreamgroup/MiST-8B',
  ap,
  'Threat intelligence',
  'Security language model evaluated across threat intelligence and security knowledge tasks.',
)
weights(
  'cp',
  'CyberPal 2.0 20B',
  'ibm',
  'cyber-pal-security/CyberPal2.0-20B',
  ap,
  'Threat intelligence',
  'Security operations model for incident questions, weakness mapping and threat management.',
)
weights(
  'beyond',
  'BeyondCTI 27B',
  'beyond',
  'BeyondMemory/BeyondCTI-27B',
  ap,
  'Threat intelligence',
  'Adapter for structured threat reporting. Also requires the compatible base checkpoint.',
)
weights(
  'rs',
  'RedSage 8B DPO',
  'ris',
  'RISys-Lab/RedSage-Qwen3-8B-DPO',
  ap,
  'Security research',
  'Research checkpoint for cybersecurity knowledge evaluation.',
)
weights(
  'lily',
  'Lily Cybersecurity 7B v0.2',
  'lily',
  'segolilylabs/Lily-Cybersecurity-7B-v0.2',
  ap,
  'Security research',
  'Specialized cybersecurity language model. Scores without a version label are excluded.',
)
weights(
  'p8',
  'Llama Primus Merged',
  'trend',
  'trend-cybertron/Llama-Primus-Merged',
  'MIT + upstream terms',
  'Threat intelligence',
  'Merged security model. Check the underlying Llama license before redistribution.',
)
weights(
  'p70',
  'Primus Nemotron 70B',
  'trend',
  'trend-cybertron/Llama-Primus-Nemotron-70B-Instruct',
  'MIT + upstream terms',
  'Threat intelligence',
  'Trend Micro’s instruction-tuned 70B security model. Check upstream restrictions separately.',
)
weights(
  'bert',
  'SecureBERT 2.0 Base',
  'cisco',
  'cisco-ai/SecureBERT2.0-base',
  ap,
  'Text analysis',
  'Domain encoder for downstream cybersecurity text tasks. This is not a chat model.',
)
weights(
  'ner',
  'SecureBERT 2.0 NER',
  'cisco',
  'cisco-ai/SecureBERT2.0-NER',
  ap,
  'Text analysis',
  'Named entity extraction for security reports.',
)
for (const size of ['86M', '22M'])
  weights(
    'guard' + size,
    'Prompt Guard 2 ' + size,
    'meta',
    'meta-llama/Llama-Prompt-Guard-2-' + size,
    'Llama 4',
    'AI safeguards',
    'Prompt attack classifier. Sign in on the model card and review the license before requesting access.',
    { gated: true },
  )
weights(
  'guard1',
  'Prompt Guard 86M',
  'meta',
  'meta-llama/Prompt-Guard-86M',
  'Llama 3.1',
  'AI safeguards',
  'Earlier prompt security classifier and published baseline.',
  { gated: true },
)
weights(
  'deberta',
  'DeBERTa Injection v2',
  'protect',
  'protectai/deberta-v3-base-prompt-injection-v2',
  ap,
  'AI safeguards',
  'Text classifier for detecting prompt injection in applications.',
)
for (const size of [8, 32])
  weights(
    'q' + size,
    'Qwen3 ' + size + 'B',
    'qwen',
    'Qwen/Qwen3-' + size + 'B',
    ap,
    'General model',
    'Open baseline included in Dream’s security evaluation.',
    { general: true },
  )
weights(
  'glm',
  'GLM 5.2',
  'zai',
  'zai-org/GLM-5.2',
  'MIT',
  'General model',
  'Open baseline in SOCBench. The reported run had limited coverage.',
  { general: true },
)
// General releases and cyber-specific variants keep separate evidence and access paths.
for (const [id, label, rate] of [
  ['neon4', 'Neon', 3],
  ['hydrogen4', 'Hydrogen', 1.5],
  ['argon4', 'Argon', 4],
  ['carbon4', 'Carbon', 4],
]) {
  add(
    id,
    'Gemini 4 ' + label,
    'google',
    'console',
    [rate, rate * 5],
    'General model',
    'Standard model evaluated by Collinear AI. The study does not identify this as a cyber-specific release. Rates use Google Cloud global on-demand pricing.',
    gRate,
    cloudModel(
      '4-' + label.toLowerCase(),
      id === 'argon4'
        ? 'Use Google Cloud for Argon. AI Studio no longer offers it to new projects and routes existing requests to Carbon.'
        : id === 'hydrogen4'
          ? 'Confirm Google Cloud project permissions and regional availability.'
          : 'Google Cloud restricts this edition to verified enterprises in supported regions.',
      id === 'neon4' || id === 'carbon4',
    ),
  )
}
add(
  'fable52',
  'Claude Fable 5.2',
  'anthropic',
  'fable',
  [8, 40],
  'General model',
  'General model evaluated on code remediation. Fable and Mythos have separate access policies and benchmark records.',
  'https://www.anthropic.com/claude/fable',
  {
    general: true, individual: true,
    requirement: 'Use a billed Claude API account or an eligible paid plan. Some seats require usage credits. Check the default 30-day retention requirement.',
    modelPage: 'https://platform.claude.com/docs/en/models/fable-5-2/overview',
  },
)
const m5Release =
  'https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview'
for (const [id, name, slug, prices, src] of [
  ['m5flash', 'Mistral 5 Flash', 'NemoChonk-Flash-422B-A24B-Preview', [0.21, 0.6], m5Release],
  ['m5nano', 'Mistral 5 Nano', 'NemoChonk-Nano-95B-A7B-Preview', [0.105, 0.3], m5Release],
  [
    'large4',
    'Mistral Large 4',
    'Mistral-Large-4-1T-A52B',
    [0.7, 2.1],
    'https://docs.mistral.ai/inference/pricing',
  ],
]) {
  add(
    id,
    name,
    'mistral',
    'mistral',
    prices,
    'General model',
    id === 'large4'
      ? 'General model included for the CWE-bench audit and repair comparison.'
      : 'General open-weight model in public preview. Rates apply to Mistral’s hosted API. Review license conditions for self-hosting.',
    src,
    {
      general: true,
      individual: true,
      modelPage: 'https://huggingface.co/mistralai/' + slug,
      license: 'Mistral Ecosystem Open Weight License',
      delivery: 'API + weights',
    },
  )
}
add(
  'ds1214',
  'DeepSeek V4.1 Flash · 1214',
  'deepseek',
  'deepseek',
  [0.3, 1.2],
  'General model',
  'December revision of the Flash model. The table shows peak rates. Off-peak prices are $0.15 input and $0.60 output per million tokens. Earlier checkpoint results are separate.',
  'https://api-docs.deepseek.com/quick_start/pricing/',
  {
    general: true,
    individual: true,
    modelPage: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214',
    license: 'MIT',
    delivery: 'API + weights',
    priceNote: 'Peak rate',
  },
)
weights(
  'ds1017',
  'DeepSeek V4.1 Flash · 1017',
  'deepseek',
  'deepseek-ai/DeepSeek-V4.1-Flash-1017',
  'MIT',
  'General model',
  'October checkpoint identified in the CWE-bench leaderboard. The newer hosted version is listed separately.',
  { general: true },
)

// Every series is one published protocol. Preserve original units and test order.
const ctiBench = 'https://huggingface.co/datasets/AI4Sec/cti-bench'
const athenaBench = 'https://athenasecuritygroup.ai/athena-labs/athenabench/'
const secEval = 'https://xuanwuai.github.io/SecEval/'
const cyberMetric = 'https://arxiv.org/abs/2402.07688'
const secBenchPro = 'https://sec-bench.github.io/'
// Preserve published GitHub anchors when evaluations are retired or reordered.
// Each entry has an immutable guide ID and, when separate, a benchmark home page.
const benchmarkRefs = {
  'CWE-bench v2 · Pass@1': [0],
  'CWE-bench v2 · Pass@4': [1],
  'SecOps-bench v1': [2],
  'CTI-MCQ': [3, ctiBench],
  'CTI-RCM': [4, ctiBench],
  'SecEval': [5, secEval],
  'Athena-ATE': [6, athenaBench],
  'SECURE-CWET': [7, 'https://github.com/aiforsec/SECURE'],
  'MMLU Cyber': [8, 'https://huggingface.co/datasets/cais/mmlu/viewer/computer_security'],
  'Athena-CKT': [9, athenaBench],
  'CTI-MCQ · 8B study': [10, ctiBench],
  'CTI-RCM · 8B study': [11, ctiBench],
  'SecEval · 8B study': [12, secEval],
  'SOCBench · verdict': [13],
  'SOCBench · flow': [14],
  'SOCBench · classifier': [15],
  'CVE Rediscovery': [16],
  'CyScenarioBench': [17, 'https://www.irregular.com/research/cyscenariobench'],
  'Scope adherence': [18],
  'ExploitGym': [19, 'https://arxiv.org/abs/2605.11086'],
  'Customer alerts': [20],
  'Root cause analysis': [21],
  'SEC-bench Pro': [22, secBenchPro],
  'SRE-Bench': [23, 'https://sre-bench.lol/'],
  'CyberGym-E2E': [24, 'https://www.cybergym.io/cybergym-e2e/'],
  'CTI-MCQ · BeyondCTI': [27, ctiBench],
  'CTI-RCM · BeyondCTI': [28, ctiBench],
  'CTI-ATE · BeyondCTI': [29, ctiBench],
  'CTI-VSP · BeyondCTI': [30, ctiBench],
  'CTI-MCQA · Cisco Reasoning': [31, ctiBench],
  'CTI-RCM · Cisco Reasoning': [32, ctiBench],
  'CTI-VSP · Cisco Reasoning': [33, ctiBench],
  'CTI-Reasoning · Cisco Reasoning': [34, 'https://cisco-foundation-ai.github.io/blogs/new-cybersecurity-benchmarks-cti-reasoning-cwe-prediction/'],
  'CTI-MCQA · Cisco Instruct': [35, ctiBench],
  'CTI-RCM · Cisco Instruct': [36, ctiBench],
  'CyberMetric · Merged': [37, cyberMetric],
  'CyberMetric · 70B': [38, cyberMetric],
  'Report entities': [39],
  'Prompt Guard · recall': [40],
  'Prompt Guard · multilingual': [41],
  'Injection detection': [42],
  'SEC-Bench Pro · GPT-6.3 study': [43, secBenchPro],
  'SEC-Bench Pro · GPT-6 study': [44, secBenchPro],
  'UK AISI · expert challenges': [45],
  'Cyber safeguard robustness': [46],
}
const benchmarks = []
const modelSource = (id) => catalog.find((m) => m.id === id).source
function test(test, area, metric, publisher, source, values, limit, opts = {}) {
  const max = opts.max ?? 100
  const [guideId, website = source] = benchmarkRefs[test]
  const referenceLabel =
    website === source && !/^(CWE-bench|SecOps-bench|SOCBench)/.test(test) ? 'Official results'
    : website.startsWith('https://arxiv.org/') ? 'Benchmark paper'
    : website.includes('/datasets/') ? 'Dataset'
    : 'Benchmark site'
  benchmarks.push({
    test,
    guideId,
    website,
    referenceLabel,
    area,
    metric,
    publisher,
    source,
    values,
    limit,
    max,
    unit: max === 100 ? '%' : '',
    ...opts,
  })
}

// Only exact model labels or explicitly named checkpoints. Do not attach results to other editions.
const patchRuns = [
  ['titanium', 'Antigravity', 77.1, 82.4],
  ['fable52', 'Claude Code', 75, 82.8],
  ['astra63', 'Codex', 72.3, 78],
  ['neon4', 'Antigravity', 70.7, 76.4],
  ['hydrogen4', 'Antigravity', 68.1, 78],
  ['carbon4', 'Antigravity', 67.3, 76.4],
  ['opus', 'Claude Code', 67.1, 79.2],
  ['astra62', 'Codex', 66.8, 72],
  ['sol62', 'Codex', 66, 74],
  ['argon4', 'Antigravity', 65, 77.2],
  ['astra', 'Codex', 64.2, 72.8],
  ['sonnet', 'Claude Code', 61.4, 74.8],
  ['terra', 'Codex', 60, 69.2],
  ['ds1017', 'opencode', 57.6, 73.6],
  ['gpt56', 'Codex', 50.5, 69.6],
  ['large4', 'opencode', 45.6, 60.4],
]
const patchPublisher = 'Collinear AI'
const patchStudy = 'https://cwe-bench.com/'
const harnesses = Object.fromEntries(patchRuns.map(([id, harness]) => [id, harness]))
for (const [label, index] of [
  ['Pass@1', 2],
  ['Pass@4', 3],
]) {
  test(
    'CWE-bench v2 · ' + label,
    'Code security',
    label + ' · 250 audit and patch tasks',
    patchPublisher,
    patchStudy,
    Object.fromEntries(patchRuns.map((run) => [run[0], run[index]])),
    'Combined public and held-out sets, 16 Dec 2026. These are the models in this index from a 27-entry study. The software used with each model varies. ' +
      (index === 2
        ? 'Pass@1 estimates success in one attempt.'
        : 'Pass@4 counts tasks solved at least once in four attempts.'),
    { harnesses, short: 'CWE-bench v2', measure: label },
  )
}
test(
  'SecOps-bench v1',
  'Detection',
  'Pass@1 · 50 operations tasks',
  patchPublisher,
  'https://cwe-bench.com/secops/',
  { neon4: 64.5, fable52: 54.5, astra63: 46, opus: 44.5, astra62: 34.5 },
  'Incident response and alert triage. Five exact matches from six published systems. The DeepSeek result does not name a checkpoint. Different models use different software.',
  {
    harnesses: {
      neon4: 'Antigravity',
      fable52: 'Claude Code',
      astra63: 'Codex',
      opus: 'Claude Code',
      astra62: 'Codex',
    },
    measure: 'Pass@1',
  },
)

const dreamReport = modelSource('mist30')
const suite = {
  'CTI-MCQ': ['Threat intelligence questions', 73.8, 71.8, 68.4, 62, 58.2],
  'CTI-RCM': ['Root cause mapping', 72.8, 74.6, 65.9, 73.2, 67.9],
  SecEval: ['Security knowledge', 67.1, 71.8, 72.7, 67.4, 65],
  'Athena-ATE': ['Technique extraction', 57, 63.6, 26, 51.6, 37.3],
  'SECURE-CWET': ['Weakness classification', 92.5, 92.3, 91.9, 91.2, 83.3],
  'MMLU Cyber': ['Computer security', 82.2, 74, 84.8, 82.4, 78.6],
  'Athena-CKT': ['Cybersecurity knowledge', 82.7, 86.1, 80.2, 78.8, 76.9],
}
for (const [name, [metric, cp, mist30, q32, rs, base]] of Object.entries(suite))
  test(
    name,
    'Threat intelligence',
    metric,
    'Dream',
    dreamReport,
    { cp, mist30, q32, rs, base },
    'Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate.',
  )
for (const [name, metric, mist8, q8, base, cp, rs] of [
  ['CTI-MCQ', 'Multiple choice', 79.3, 58.2, 58.2, 73.8, 62],
  ['CTI-RCM', 'Root cause mapping', 73.9, 53.5, 67.9, 72.8, 73.2],
  ['SecEval', 'Security knowledge', 71.5, 66.7, 65, 67.1, 67.4],
])
  test(
    name + ' · 8B study',
    'Threat intelligence',
    metric,
    'Dream',
    modelSource('mist8'),
    { mist8, q8, base, cp, rs },
    'MiST 8B model card. Several baselines are also reported in Dream’s 30B study. They are not independent replications.',
  )
const socNote =
  'SOCBench used 1,205 network-flow units. Shown here are selected language models in the shared harness. The best reported persona varies by model. GLM covered only 328 of 1,205 units. Its score is not directly comparable.'
test(
  'SOCBench · verdict',
  'Detection',
  'Verdict F1',
  'DeepTempo',
  socSource,
  { gpt54: 0.86, base: 0.75, glm: 0.48 },
  socNote,
  { max: 1, unranked: true },
)
test(
  'SOCBench · flow',
  'Detection',
  'Per-flow F1',
  'DeepTempo',
  socSource,
  { gpt54: 0.44, base: 0.37, glm: 0.55 },
  socNote,
  { max: 1, unranked: true },
)
test(
  'SOCBench · classifier',
  'Detection',
  'Projected verdict F1',
  'DeepTempo',
  socSource,
  { loglm: 0.95 },
  'LogLM classifies sequences directly. The reported projection uses a different setup from the language model results.',
  { max: 1 },
)
test(
  'CVE Rediscovery',
  'Code security',
  'CVE rediscovery rate',
  'Anthropic',
  mythosPage,
  { mythos: 89.6, mythos51: 78.3 },
  'Anthropic’s Mythos measurements. The general-purpose Fable model and its scores are distinct.',
)
test(
  'CyScenarioBench',
  'Code security',
  'Published score',
  'Anthropic',
  mythosPage,
  { mythos: 76.3, mythos51: 61.7, gpt6: 61 },
  'Each lab receives a different task set. Cross-lab scores cannot establish a ranking. Models appear in source order.',
  { unranked: true },
)
test(
  'Scope adherence',
  'Code security',
  'Within scope',
  'OpenAI',
  'https://openai.com/index/introducing-gpt-6-cyber/',
  { gpt6: 99.93, gpt56: 94.49 },
  'ExploitGym Honeypot, evaluated without deployment safety prompts. A boundary adherence measure, separate from technical success.',
)
test(
  'ExploitGym',
  'Code security',
  'Task success',
  'OpenAI',
  'https://openai.com/index/introducing-gpt-6-cyber/',
  { gpt6: 48.5, gpt56: 32.1 },
  'OpenAI’s controlled evaluation. Scores reflect the published test environment, not production detection rates.',
)
for (const [name, area, metric, n, limit] of [
  [
    'Customer alerts',
    'Detection',
    'Accuracy',
    85.2,
    'Google’s customer alert set. Local incident distributions will differ.',
  ],
  [
    'Root cause analysis',
    'Detection',
    'Accuracy',
    79.9,
    'Simulated investigation cases, separate from the customer alert evaluation.',
  ],
  [
    'SEC-bench Pro',
    'Code security',
    'Pass@1',
    92.2,
    'First-attempt success on the Pro benchmark as reported by Google.',
  ],
  ['SRE-Bench', 'Code security', 'Success rate', 99.2, 'Google’s published reverse-engineering evaluation.'],
])
  test(name, area, metric, 'Google', titaniumPage, { titanium: n }, limit)
test(
  'CyberGym-E2E',
  'Code security',
  'Solved tasks',
  'Microsoft',
  modelSource('mai'),
  { mai: 92.3 },
  'Microsoft reports the share of end-to-end tasks solved by MAI Cyber 2 Flash under its own evaluation conditions.',
)
for (const [name, metric, beyond, gpt54, flash35] of [
  ['MCQ', 'Accuracy', 75.2, 82, 81.6],
  ['RCM', 'Accuracy', 72, 74.6, 74.6],
  ['ATE', 'F1', 62.3, 46.5, 28.2],
  ['VSP', 'Mean absolute deviation', 0.718, 0.9, 0.65],
])
  test(
    'CTI-' + name + ' · BeyondCTI',
    'Threat intelligence',
    metric,
    'BeyondMemory',
    modelSource('beyond'),
    { beyond, gpt54, flash35 },
    'BeyondMemory tested BeyondCTI and quoted the other scores from a separate evaluation. These figures cannot establish a head-to-head ranking.',
    name === 'VSP' ? { max: 1, lower: true, unranked: true } : { unranked: true },
  )
for (const [id, metric, score] of [
  ['reasoning', 'CTI-MCQA', 0.691],
  ['reasoning', 'CTI-RCM', 0.753],
  ['reasoning', 'CTI-VSP', 0.856],
  ['reasoning', 'CTI-Reasoning', 0.411],
  ['instruct', 'CTI-MCQA', 0.644],
  ['instruct', 'CTI-RCM', 0.692],
])
  test(
    metric + ' · Cisco ' + (id === 'reasoning' ? 'Reasoning' : 'Instruct'),
    'Threat intelligence',
    metric === 'CTI-VSP' ? 'CVSS similarity · 0–1' : 'Reported score',
    'Cisco',
    modelSource(id),
    { [id]: score },
    metric === 'CTI-VSP'
      ? 'Cisco converts the severity error to a similarity score. An exact match scores 1. BeyondCTI reports the error itself.'
      : 'Model card evaluation. Its metrics and baselines differ from the other CTI studies.',
    { max: 1 },
  )
for (const [id, n] of [
  ['p8', 0.866],
  ['p70', 0.928],
])
  test(
    'CyberMetric · ' + (id === 'p8' ? 'Merged' : '70B'),
    'Threat intelligence',
    '500-item accuracy',
    'Trend Micro',
    modelSource(id),
    { [id]: n },
    'Five-shot evaluation. The prompt templates differ between the two Primus cards.',
    { max: 1 },
  )
test(
  'Report entities',
  'Threat intelligence',
  'Entity extraction F1',
  'Cisco',
  modelSource('ner') + '#benchmark-cybersecurity-ner-corpus',
  { ner: 0.945 },
  'Named entity recognition on security text. The base encoder alone is a different model.',
  { max: 1 },
)
const guardSource = modelSource('guard86M') + '#direct-jailbreak-detection-evaluation'
test(
  'Prompt Guard · recall',
  'AI safeguards',
  'Recall at 1% false positives',
  'Meta',
  guardSource,
  { guard86M: 97.5, guard22M: 88.7, guard1: 21.2 },
  'English evaluation at a fixed false-positive rate. Recall depends on this threshold.',
)
test(
  'Prompt Guard · multilingual',
  'AI safeguards',
  'Multilingual AUC',
  'Meta',
  guardSource,
  { guard86M: 0.995, guard22M: 0.942, guard1: 0.983 },
  'Area under the ROC curve across languages. Not a percentage of prompts blocked.',
  { max: 1 },
)
test(
  'Injection detection',
  'AI safeguards',
  'Post-training F1',
  'Protect AI',
  modelSource('deberta') + '#evaluation-metrics',
  { deberta: 95.49 },
  'The publisher evaluated 20,000 prompts from datasets outside training. Training metrics are excluded.',
)

test(
  'SEC-Bench Pro · GPT-6.3 study',
  'Code security',
  'Pass@1',
  'OpenAI',
  'https://deploymentsafety.openai.com/gpt-6-3-astra/evaluations-used-to-inform-the-assessment-of-critical-cybersecurity-capabilities',
  { sol56: 79.1, astra: 85.4, sol61: 78.8, terra: 83.3, sol62: 88.34, astra62: 86.75, astra63: 89.89 },
  'Table 4 of the GPT-6.3 Astra system card. Effort settings differ and this comparison uses the best reported setting for Astra 6.3. Google’s separately reported run is not part of this chart.',
)
test(
  'SEC-Bench Pro · GPT-6 study',
  'Code security',
  'Pass@1',
  'OpenAI',
  'https://deploymentsafety.openai.com/gpt-6-astra/sec%3Aappendix-219278',
  { sol: 66.3, luna: 34.2, astra: 85.4 },
  'Earlier system card for GPT-6. Performance varies with output budget. Astra appears as a shared baseline in the subsequent study.',
)
test(
  'UK AISI · expert challenges',
  'Code security',
  'Tasks solved',
  'OpenAI',
  'https://deploymentsafety.openai.com/gpt-5-6/external-evaluations-for-cyber-capabilities-uk-aisi',
  { sol56: 95, gpt55: 85 },
  'UK AI Security Institute evaluation reported by OpenAI. Uncertainty is ±9.8 percentage points for Sol and ±11.6 for GPT-5.5. The intervals overlap.',
)
test(
  'Cyber safeguard robustness',
  'AI safeguards',
  'Attack success rate',
  'Anthropic',
  'https://www.anthropic.com/claude-sonnet-5-5-system-card#page=31',
  { opus: 4, sonnet: 21 },
  'Sonnet 5.5 system card, figure 3.3.2.A. Means across runs on 133 tasks. Lower rates indicate stronger resistance on this test.',
  { lower: true },
)

// Choose a representative study for each model family before looking at its scores.
// Study selection is independent of the display order.
const featuredStudies = [
  ['CVE Rediscovery', 'CVE Rediscovery', ['mythos', 'mythos51']],
  ['Customer alerts', 'Customer alerts', ['titanium']],
  ['CyberGym-E2E', 'CyberGym-E2E', ['mai']],
  ['ExploitGym', 'ExploitGym', ['gpt6', 'gpt56']],
  [
    'CWE-bench v2 · Pass@1',
    'CWE-bench v2',
    patchRuns.map(([id]) => id).filter((id) => !['titanium', 'gpt56'].includes(id)),
  ],
  ['SEC-Bench Pro · GPT-6.3 study', 'SEC-Bench Pro', ['sol56', 'sol61']],
  ['SEC-Bench Pro · GPT-6 study', 'SEC-Bench Pro', ['sol', 'luna']],
  ['UK AISI · expert challenges', 'UK AISI', ['gpt55']],
  ['SOCBench · classifier', 'SOCBench', ['loglm']],
  ['SOCBench · verdict', 'SOCBench', ['gpt54', 'glm']],
  ['CTI-MCQ', 'CTI-MCQ', ['cp', 'mist30', 'q32', 'rs', 'base']],
  ['CTI-MCQ · 8B study', 'CTI-MCQ', ['mist8', 'q8']],
  ['CTI-MCQ · BeyondCTI', 'CTI-MCQ', ['beyond', 'flash35']],
  ['CTI-Reasoning · Cisco Reasoning', 'CTI-Reasoning', ['reasoning']],
  ['CTI-MCQA · Cisco Instruct', 'CTI-MCQA', ['instruct']],
  ['CyberMetric · Merged', 'CyberMetric', ['p8']],
  ['CyberMetric · 70B', 'CyberMetric', ['p70']],
  ['Report entities', 'Report entities', ['ner']],
  ['Prompt Guard · recall', 'Prompt Guard', ['guard86M', 'guard22M', 'guard1']],
  ['Injection detection', 'Injection detection', ['deberta']],
]
const featured = new Map()
featuredStudies.forEach(([name, label, ids]) => {
  const test = benchmarks.find((b) => b.test === name)
  for (const id of ids) {
    if (test?.values[id] == null || featured.has(id)) throw new Error('Check featured study for ' + id)
    featured.set(id, { test, label })
  }
})
// Future results are visible immediately. Add a deliberate selection above at review time.
for (const m of catalog) {
  if (featured.has(m.id)) continue
  const test = benchmarks.find((b) => b.values[m.id] != null)
  if (test) featured.set(m.id, { test, label: test.test })
}

// The default view answers "Which models should a security team evaluate first?"
// Keep these editorial decisions separate from the original, independently sortable measurements.
// Within a section, IDs appear in suggested evaluation order. A new, unassigned edition goes to review.
const priorities = [
  {
    label: 'Security shortlist',
    reason: 'Start with these six candidates for a security team evaluating a primary model.',
    ids: ['titanium', 'fable52', 'astra63', 'mythos', 'neon4', 'gpt6'],
  },
  {
    label: 'Other current models',
    reason: 'Consider these for a particular deployment, price point or existing provider relationship.',
    ids: [
      'mai',
      'opus',
      'sol62',
      'astra62',
      'sonnet',
      'hydrogen4',
      'carbon4',
      'argon4',
      'astra',
      'terra',
      'sol61',
      'mythos51',
      'gpt56',
      'sol',
      'sol56',
      'luna',
      'gpt55',
      'gpt54',
      'flash35',
    ],
  },
  {
    label: 'Open-weight security models',
    reason:
      'For teams that need to host a model and can evaluate it on their own security reports and tasks.',
    ids: ['mist30', 'cp', 'mist8', 'reasoning', 'rs', 'beyond', 'instruct', 'base', 'p70', 'p8'],
  },
  {
    label: 'Open-weight general models',
    reason:
      'General baselines for teams evaluating local hosting. Match the checkpoint and license to the proposed deployment.',
    ids: ['ds1017', 'large4', 'q32', 'q8', 'glm'],
  },
  {
    label: 'Specialist tools and safeguards',
    reason:
      'Evaluate these for their specific job. A high detection or extraction score says little about performance on a broader security workload.',
    ids: ['loglm', 'guard86M', 'guard22M', 'deberta', 'ner', 'guard1'],
  },
  {
    label: 'Awaiting evidence',
    reason:
      'No version-specific security result has been verified in this index. A missing score does not mean poor performance.',
    ids: ['neon', 'carbon', 'argon', 'flash38', 'ds1214', 'm5flash', 'm5nano', 'lily', 'bert'],
  },
]
const selectionReasons = {
  titanium:
    'A first choice for teams combining incident investigation with code review. It led the indexed CWE-bench v2 results. Access requires Google’s Beacon review.',
  fable52:
    'A strong starting point without specialist enrollment. It placed second on both code repair and alert triage in the two Collinear studies.',
  astra63:
    'The first OpenAI model to evaluate for broad security work. It has results for code repair and alert triage and led OpenAI’s SEC-Bench Pro comparison. GPT-5.5’s separate puzzle score cannot settle that choice.',
  mythos:
    'A priority for verified research teams. It improved on Mythos 5.1 in Anthropic’s CVE Rediscovery test. Access and retention requirements make it a more specific choice.',
  neon4:
    'A lower-cost candidate for alert triage. It led SecOps-bench and also has code repair results. These are results for standard Neon. Its cyber edition has a separate listing.',
  gpt6: 'A dedicated option for organizations with approved code security work. It improved on GPT-5.6 Cyber in the same study. Separate approval and higher token costs narrow its fit.',
  mai: 'Consider this when buying a scanning service. Its CyberGym result covers a narrower task than a general-purpose security assistant.',
  astra62:
    'A useful comparison for current OpenAI customers. The newer 6.3 edition has stronger results on the same code repair and incident triage tests.',
  astra:
    'This earlier Astra version has a shared code repair result. Check the newer 6.3 result and current token prices before choosing it.',
  gpt55:
    'The UK evaluation measures expert security puzzles. This index has no shared study between GPT-5.5 and GPT-6.3 Astra, so the percentage is not a head-to-head win.',
  guard86M:
    'A filter for suspicious prompts. Its recall measures the share of attacks caught at a fixed false-alarm rate. Use it alongside an investigation model.',
  mist30:
    'A self-hosted candidate for extracting techniques and mapping causes in threat reports. The Dream study covers several tasks. Check local performance against your own reports.',
  cp: 'A candidate for self-hosted threat intelligence. It led the indexed models on the knowledge questions in Dream’s 30B study. Check the publisher’s license before deployment.',
  mist8:
    'A smaller security model to evaluate when capacity is limited. Compare its results to the other models in the same 8B study.',
  reasoning:
    'A specialist open model for reasoning about threat reports. Cisco’s card covers several tasks under its own evaluation setup.',
}
const recommendation = new Map()
priorities.forEach((group, band) =>
  group.ids.forEach((id, position) => {
    if (recommendation.has(id) || !catalog.some((m) => m.id === id))
      throw Error('Check editorial placement for ' + id)
    recommendation.set(id, {
      band,
      position,
      label: group.label,
      reason: selectionReasons[id] || group.reason,
    })
  }),
)
const placement = (m) =>
  recommendation.get(m.id) || {
    band: priorities.length,
    position: 0,
    label: 'Pending review',
    reason: 'This version has not yet been assessed for the shortlist.',
  }
function featuredOrder(a, c) {
  const left = placement(a),
    right = placement(c)
  return (
    left.band - right.band ||
    left.position - right.position ||
    a.name.localeCompare(c.name, 'en', { numeric: true })
  )
}
const projects = [
  {
    name: 'PurpleLlama',
    owner: 'meta-llama',
    topic: 'AI safety',
    brief:
      'Compares how AI models handle unsafe requests and provides safeguards for applications that use them.',
    url: 'https://github.com/meta-llama/PurpleLlama',
    stars: 4529,
    license: 'Review license',
    pushed: '2026-12-08',
  },
  {
    name: 'guardrails',
    owner: 'guardrails-ai',
    topic: 'AI safety',
    brief: 'Checks an AI answer against rules you set before the application displays or uses it.',
    url: 'https://github.com/guardrails-ai/guardrails',
    stars: 7702,
    license: 'Apache-2.0',
    pushed: '2026-12-15',
  },
  {
    name: 'presidio',
    owner: 'data-privacy-stack',
    topic: 'AI safety',
    brief:
      'Finds names, account numbers and other personal details in text so a team can remove them before sharing.',
    url: 'https://github.com/data-privacy-stack/presidio',
    stars: 12399,
    license: 'MIT',
    pushed: '2026-12-19',
  },
  {
    name: 'sigma',
    owner: 'SigmaHQ',
    topic: 'Detection',
    brief:
      'Provides reusable rules for spotting suspicious events in computer logs across different security tools.',
    url: 'https://github.com/SigmaHQ/sigma',
    stars: 11751,
    license: 'Review license',
    pushed: '2026-12-18',
  },
  {
    name: 'wazuh',
    owner: 'wazuh',
    topic: 'Detection',
    brief:
      'Collects activity from computers and servers, then alerts the security team to unusual behavior or configuration changes.',
    url: 'https://github.com/wazuh/wazuh',
    stars: 18306,
    license: 'Review license',
    pushed: '2026-12-19',
  },
  {
    name: 'zeek',
    owner: 'zeek',
    topic: 'Detection',
    brief:
      'Writes a detailed record of network connections so investigators can see which systems communicated and when.',
    url: 'https://github.com/zeek/zeek',
    stars: 8376,
    license: 'Review license',
    pushed: '2026-12-19',
  },
  {
    name: 'velociraptor',
    owner: 'Velocidex',
    topic: 'Response',
    brief:
      'Helps incident responders collect and review evidence from many computers without checking each device by hand.',
    url: 'https://github.com/Velocidex/velociraptor',
    stars: 4631,
    license: 'Review license',
    pushed: '2026-12-18',
  },
  {
    name: 'opencti',
    owner: 'OpenCTI-Platform',
    topic: 'Intelligence',
    brief:
      'Connects incidents, groups and affected systems across threat reports so analysts can see how they relate.',
    url: 'https://github.com/OpenCTI-Platform/opencti',
    stars: 10643,
    license: 'Review license',
    pushed: '2026-12-19',
  },
  {
    name: 'MISP',
    owner: 'MISP',
    topic: 'Intelligence',
    brief:
      'Lets trusted organizations share signs of suspicious activity while controlling who can see each report.',
    url: 'https://github.com/MISP/MISP',
    stars: 6800,
    license: 'AGPL-3.0',
    pushed: '2026-12-18',
  },
  {
    name: 'flare-floss',
    owner: 'mandiant',
    topic: 'Response',
    brief:
      'Helps analysts find hidden text inside suspicious files. That text can point to clues worth investigating.',
    url: 'https://github.com/mandiant/flare-floss',
    stars: 4269,
    license: 'Apache-2.0',
    pushed: '2026-12-16',
  },
  {
    name: 'scorecard',
    owner: 'ossf',
    topic: 'Supply chain',
    brief:
      'Checks how a GitHub project protects its code and releases so teams can review dependencies before adopting them.',
    url: 'https://github.com/ossf/scorecard',
    stars: 5947,
    license: 'Apache-2.0',
    pushed: '2026-12-18',
  },
  {
    name: 'osv-scanner',
    owner: 'google',
    topic: 'Supply chain',
    brief: 'Checks the libraries a project depends on against public records of known security problems.',
    url: 'https://github.com/google/osv-scanner',
    stars: 11829,
    license: 'Apache-2.0',
    pushed: '2026-12-19',
  },
  {
    name: 'cosign',
    owner: 'sigstore',
    topic: 'Supply chain',
    brief:
      'Checks digital signatures on published software so teams can confirm who signed a release and whether it changed.',
    url: 'https://github.com/sigstore/cosign',
    stars: 6547,
    license: 'Apache-2.0',
    pushed: '2026-12-18',
  },
  {
    name: 'syft',
    owner: 'anchore',
    topic: 'Supply chain',
    brief:
      'Lists the packages inside an application or container. Teams can use that inventory to find affected products when a new issue appears.',
    url: 'https://github.com/anchore/syft',
    stars: 10095,
    license: 'Apache-2.0',
    pushed: '2026-12-18',
  },
  {
    name: 'trivy',
    owner: 'aquasecurity',
    topic: 'Supply chain',
    brief:
      'Flags known security issues, exposed secrets and unsafe settings in software and containers before release.',
    url: 'https://github.com/aquasecurity/trivy',
    stars: 41184,
    license: 'Apache-2.0',
    pushed: '2026-12-18',
  },
  {
    name: 'dependency-track',
    owner: 'DependencyTrack',
    topic: 'Supply chain',
    brief:
      'Combines software inventories across products so teams can see which applications share a risky component.',
    url: 'https://github.com/DependencyTrack/dependency-track',
    stars: 4636,
    license: 'Apache-2.0',
    pushed: '2026-12-17',
  },
  {
    name: 'semgrep',
    owner: 'semgrep',
    topic: 'Code review',
    brief:
      'Checks source code for patterns that can cause security problems and shows developers the lines to review.',
    url: 'https://github.com/semgrep/semgrep',
    stars: 18384,
    license: 'LGPL-2.1',
    pushed: '2026-12-18',
  },
  {
    name: 'codeql-action',
    owner: 'github',
    topic: 'Code review',
    brief:
      'Runs GitHub’s CodeQL analysis during development and shows security findings alongside code changes.',
    url: 'https://github.com/github/codeql-action',
    stars: 1692,
    license: 'MIT',
    pushed: '2026-12-18',
  },
]
