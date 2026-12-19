[← Frontier Security Atlas](../README.md) · Last updated 2026-12-19

# Security Toolkit

Use the project links to review the source, maintenance record and terms. Check the data a tool needs before approving it.

## Defensive tools

| Project | Purpose | License |
| --- | --- | --- |
| [PurpleLlama](<https://github.com/meta-llama/PurpleLlama>) | Compares how AI models handle unsafe requests and provides safeguards for applications that use them. | Review license |
| [guardrails](<https://github.com/guardrails-ai/guardrails>) | Checks an AI answer against rules you set before the application displays or uses it. | Apache-2.0 |
| [presidio](<https://github.com/data-privacy-stack/presidio>) | Finds names, account numbers and other personal details in text so a team can remove them before sharing. | MIT |
| [sigma](<https://github.com/SigmaHQ/sigma>) | Provides reusable rules for spotting suspicious events in computer logs across different security tools. | Review license |
| [wazuh](<https://github.com/wazuh/wazuh>) | Collects activity from computers and servers, then alerts the security team to unusual behavior or configuration changes. | Review license |
| [zeek](<https://github.com/zeek/zeek>) | Writes a detailed record of network connections so investigators can see which systems communicated and when. | Review license |
| [velociraptor](<https://github.com/Velocidex/velociraptor>) | Helps incident responders collect and review evidence from many computers without checking each device by hand. | Review license |
| [opencti](<https://github.com/OpenCTI-Platform/opencti>) | Connects incidents, groups and affected systems across threat reports so analysts can see how they relate. | Review license |
| [MISP](<https://github.com/MISP/MISP>) | Lets trusted organizations share signs of suspicious activity while controlling who can see each report. | AGPL-3.0 |
| [flare-floss](<https://github.com/mandiant/flare-floss>) | Helps analysts find hidden text inside suspicious files. That text can point to clues worth investigating. | Apache-2.0 |
| [scorecard](<https://github.com/ossf/scorecard>) | Checks how a GitHub project protects its code and releases so teams can review dependencies before adopting them. | Apache-2.0 |
| [osv-scanner](<https://github.com/google/osv-scanner>) | Checks the libraries a project depends on against public records of known security problems. | Apache-2.0 |
| [cosign](<https://github.com/sigstore/cosign>) | Checks digital signatures on published software so teams can confirm who signed a release and whether it changed. | Apache-2.0 |
| [syft](<https://github.com/anchore/syft>) | Lists the packages inside an application or container. Teams can use that inventory to find affected products when a new issue appears. | Apache-2.0 |
| [trivy](<https://github.com/aquasecurity/trivy>) | Flags known security issues, exposed secrets and unsafe settings in software and containers before release. | Apache-2.0 |
| [dependency-track](<https://github.com/DependencyTrack/dependency-track>) | Combines software inventories across products so teams can see which applications share a risky component. | Apache-2.0 |
| [semgrep](<https://github.com/semgrep/semgrep>) | Checks source code for patterns that can cause security problems and shows developers the lines to review. | LGPL-2.1 |
| [codeql-action](<https://github.com/github/codeql-action>) | Runs GitHub’s CodeQL analysis during development and shows security findings alongside code changes. | MIT |

## AI security testing

These projects evaluate AI applications and models. [Compare commercial services](testing.md) for the same work.

| Project | Focus | Operating costs |
| --- | --- | --- |
| [Promptfoo](<https://github.com/promptfoo/promptfoo>) | Pre-release checks | Community includes 10,000 probes per month. Check external model costs. |
| [NVIDIA garak](<https://github.com/NVIDIA/garak>) | Model screening | Budget for compute and any models used for testing or grading. |
| [Microsoft PyRIT](<https://github.com/microsoft/PyRIT>) | Conversation safety | Budget for compute and any models used for testing or grading. |
| [Giskard OSS](<https://github.com/Giskard-AI/giskard-oss>) | Local agent audits | Local evaluation with your own models. Hosted audits are separate. |
| [DeepTeam](<https://github.com/confident-ai/deepteam>) | Policy compliance | Budget for compute and any models used for testing or grading. |
| [LangWatch Scenario](<https://github.com/langwatch/scenario>) | Simulated users | Budget for compute and any models used for testing or grading. |
| [AgentDojo](<https://github.com/ethz-spylab/agentdojo>) | Tool permissions | Budget for compute and any models used for testing or grading. |
| [Inspect AI](<https://github.com/UKGovernmentBEIS/inspect_ai>) | Custom evaluation suites | Budget for compute and any models used for testing or grading. |
| [IBM ARES](<https://github.com/IBM/ares>) | Robustness reviews | Budget for compute and any models used for testing or grading. |
| [Adversarial Robustness Toolbox](<https://github.com/Trusted-AI/adversarial-robustness-toolbox>) | Model resilience | Budget for compute and any models used for testing or grading. |
| [MLCommons ModelBench](<https://github.com/mlcommons/modelbench>) | Standardized safety checks | Check the terms of the test data and any grading model separately. |
| [HarmBench](<https://github.com/centerforaisafety/HarmBench>) | Safety benchmark | Budget for compute and any models used for testing or grading. |
| [Inspect Evals](<https://github.com/UKGovernmentBEIS/inspect_evals>) | Ready-made tests | Individual datasets can have separate terms and usage costs. |
| [AI Verify Moonshot](<https://github.com/aiverify-foundation/moonshot>) | Trust and safety reviews | Budget for compute and any models used for testing or grading. |

## Autonomous assessment

Require written authorization, scope, stop conditions, evidence handling and an independent review of results.

| Project | Review question | Terms |
| --- | --- | --- |
| [Strix](<https://github.com/usestrix/strix>) | Who authorizes each assessment, and which service terms govern retention of findings? | Separate the code license from the terms for the hosted service. |
| [Shannon](<https://github.com/KeygraphHQ/shannon>) | Which edition is in scope? Have the service team and counsel reviewed the network-use provisions and the vendor’s safety limitations? | Check the edition and its license before approving a commercial integration. |
| [PentAGI](<https://github.com/vxcontrol/pentagi>) | Which obligations cover internal use and which cover services delivered to clients? Record who can stop a review and where activity is logged. | The project publishes a separate end-user agreement alongside its MIT license. |
| [PentestGPT](<https://github.com/GreyDGL/PentestGPT>) | Does the evaluation cover the release under review and disclose how much human supervision it required? | The USENIX study evaluated an earlier version. Check the version behind any performance claim. |
| [CAI](<https://github.com/aliasrobotics/cai>) | Has counsel verified usage rights for each component? Identify a maintenance owner before considering an archived project. | The archived framework combines MIT components and research-only additions. |
| [Cyber-AutoAgent](<https://github.com/westonbrown/Cyber-AutoAgent>) | Which organization accepts responsibility for security updates and verifies the provenance of any successor release? | The owner archived this repository. Any maintained fork needs its own review. |

[Back to the Atlas](../README.md)
