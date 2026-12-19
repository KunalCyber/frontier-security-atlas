[← Frontier Security Atlas](../README.md) · Last updated 2026-12-19

# AI security testing

Decide who runs the evaluation, what data leaves your environment and who will verify the findings.

## Open source

| Tool | What it evaluates | Operating costs |
| --- | --- | --- |
| [Promptfoo](<https://github.com/promptfoo/promptfoo>) | Runs the same safety tests on two versions of an app. Developers can see whether a change brought back an old problem before they release it. | Community includes 10,000 probes per month. Check external model costs. |
| [NVIDIA garak](<https://github.com/NVIDIA/garak>) | Checks a language model for unsafe responses and information leaks. Its report groups failures by the type of risk. | Budget for compute and any models used for testing or grading. |
| [Microsoft PyRIT](<https://github.com/microsoft/PyRIT>) | Tests how an AI system behaves across a conversation. Reviewers can score responses and inspect the record behind a failed test. | Budget for compute and any models used for testing or grading. |
| [Giskard OSS](<https://github.com/Giskard-AI/giskard-oss>) | Runs safety and quality checks against an agent so developers can examine the cases it mishandled before release. | Local evaluation with your own models. Hosted audits are separate. |
| [DeepTeam](<https://github.com/confident-ai/deepteam>) | Checks an AI application against defined risks, including privacy failures and biased answers. Teams can retest the same policies after a change. | Budget for compute and any models used for testing or grading. |
| [LangWatch Scenario](<https://github.com/langwatch/scenario>) | Plays the part of a user across several turns and checks whether the agent followed your rules and completed its task. | Budget for compute and any models used for testing or grading. |
| [AgentDojo](<https://github.com/ethz-spylab/agentdojo>) | Tests agents in simulated workplaces. Scores whether they finish the requested task and whether outside content causes unauthorized actions. | Budget for compute and any models used for testing or grading. |
| [Inspect AI](<https://github.com/UKGovernmentBEIS/inspect_ai>) | Lets reviewers define tasks, score the results and replay agent decisions. Useful for comparing versions under the same conditions. | Budget for compute and any models used for testing or grading. |
| [IBM ARES](<https://github.com/IBM/ares>) | Measures how reliably a model follows its intended behavior when the wording or context of a task changes. | Budget for compute and any models used for testing or grading. |
| [Adversarial Robustness Toolbox](<https://github.com/Trusted-AI/adversarial-robustness-toolbox>) | Measures how changes to input data affect predictions and evaluates privacy risks in machine learning models beyond chatbots. | Budget for compute and any models used for testing or grading. |
| [MLCommons ModelBench](<https://github.com/mlcommons/modelbench>) | Runs the AILuminate safety evaluation and grades responses across harm categories. Useful for a consistent baseline across models. | Check the terms of the test data and any grading model separately. |
| [HarmBench](<https://github.com/centerforaisafety/HarmBench>) | Compares model safety on a published set of cases. Reviewing the full application requires separate testing. | Budget for compute and any models used for testing or grading. |
| [Inspect Evals](<https://github.com/UKGovernmentBEIS/inspect_evals>) | A library of published evaluations for Inspect AI. Choose relevant safety or agent tasks to compare systems without writing every test from scratch. | Individual datasets can have separate terms and usage costs. |
| [AI Verify Moonshot](<https://github.com/aiverify-foundation/moonshot>) | Combines standard benchmarks and targeted safety checks in one project. Compare a language model with the application built around it. | Budget for compute and any models used for testing or grading. |

## Commercial platforms and services

| Platform | What it evaluates | Pricing |
| --- | --- | --- |
| [Microsoft Foundry AI Red Teaming Agent](<https://ai.azure.com/>) | Scores safety risks across models and apps in Foundry. A shared scorecard helps reviewers see which risk categories need work. [Guide](<https://learn.microsoft.com/en-us/azure/foundry/concepts/ai-red-teaming-agent>) | Confirm availability and charges for your region and model deployments. |
| [Promptfoo Enterprise](<https://www.promptfoo.dev/red-teaming/>) | Centralizes test policies and reports for several engineering teams. Compare releases against a common standard, including on a private deployment. | Custom testing limits. On-premises deployment is a separate option. [Pricing](<https://www.promptfoo.dev/pricing/>) |
| [Giskard Hub](<https://www.giskard.ai/products/continuous-red-teaming>) | Turns agent-specific tests into a shared review process. Teams get reports on failures and can track whether a fix holds over time. | Ask for audit scope, ongoing tests and deployment terms. [Pricing](<https://www.giskard.ai/pricing>) |
| [Confident AI](<https://www.confident-ai.com/products/ai-red-teaming>) | Brings safety results, application traces and quality scores into the same review so owners can decide whether to ship a change. | Enterprise ++ lists the AI red teaming module. Ask for a quote covering your planned tests. [Pricing](<https://www.confident-ai.com/pricing>) |
| [Cisco AI Defense](<https://www.cisco.com/site/us/en/products/security/ai-defense/ai-model-application-validation/index.html>) | Validates models and applications for safety and security risks. Compare a candidate against company requirements before approving it. | No fixed test price was verified on the product page. |
| [Palo Alto Networks Prisma AIRS](<https://www.paloaltonetworks.com/ai-security/ai-red-teaming>) | Evaluates an agent in the context of its role and connected systems. Helps teams check whether the agent respects the limits of its job. | No fixed test price was verified on the product page. |
| [F5 AI Red Team](<https://www.f5.com/products/ai-red-team>) | Rechecks applications as models and risks change. Security teams can track findings and decide which protections need attention. | No fixed test price was verified on the product page. |
| [Mindgard](<https://mindgard.ai/automated-ai-red-teaming>) | Maps test findings to security and governance frameworks so risk owners can connect technical failures to specific controls. | No fixed test price was verified on the product page. |
| [HiddenLayer AI Attack Simulation](<https://www.hiddenlayer.com/platform/ai-attack-simulation>) | Assesses whether a model exposes confidential information. Reports help privacy and security teams prioritize the failures that matter most. | No fixed test price was verified on the product page. |
| [Gray Swan Shade](<https://www.grayswan.ai/solutions/platform/shade>) | Uses patterns observed by outside AI safety researchers to find gaps that a team’s fixed internal checklist can miss. | No fixed test price was verified on the product page. |
| [Gray Swan Arena](<https://www.grayswan.ai/solutions/for-model-builders/arena>) | Organizes challenges with external researchers to uncover unexpected model behavior. Useful when an internal team wants independent coverage. | Ask how testing, participant incentives and handling of sensitive findings are priced. |
| [Straiker Ascend AI](<https://www.straiker.ai/products/ascend-ai>) | Tests whether an agent’s decisions and actions stay within its allowed workflow. Helps owners identify which controls to strengthen. | No fixed test price was verified on the product page. |
| [Adversa AI](<https://adversa.ai/ai-red-teaming-agentic-ai/>) | Evaluates models, tools and agents against risks specific to a business process. Buyers can review scenarios in plain language. | No fixed test price was verified on the product page. |
| [Lakera Red](<https://www.lakera.ai/ai-red-teaming>) | Combines security testing and expert assessment of a deployed AI application. Useful when a launch decision needs outside review. [Guide](<https://docs.lakera.ai/red>) | Confirm the scope of the assessment and whether follow-up testing is included. |
| [SPLX by Zscaler](<https://splx.ai/>) | Assesses text, voice and image interactions across customer channels such as messaging apps. Includes recommendations for fixing failures. | The listed plan includes 2,000 credits per month. Extra credits are available. [Pricing](<https://splx.ai/pricing>) |
| [HackerOne H1 AI Red Teaming](<https://www.hackerone.com/product/ai-red-teaming>) | Security researchers review an agent and its connections to other systems. They document which failures could affect users or company data. | Request a quote based on the application, scope and retest terms. |
| [Bugcrowd AI Pen Test](<https://www.bugcrowd.com/products/ai-pen-test/>) | Brings in outside specialists to check a product’s AI features. The team gets a scoped assessment of risks that matter to the business. | Request a quote based on the application, scope and retest terms. |
| [Cobalt AI & LLM Pentest](<https://www.cobalt.io/services/application-security/llm-pentest>) | Specialists review the AI features and the surrounding application together. Owners can track the findings and follow-up work on Cobalt’s platform. | Request a quote based on the application, scope and retest terms. |

[Back to the Atlas](../README.md)
