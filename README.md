[![Frontier Security Atlas — Evidence Map](docs/assets/evidence-map.png)](https://frontiersecurityatlas.pages.dev/)

# Find the Right Cyber Model

<!-- atlas:summary -->

Frontier Security Atlas is a free directory of **61 AI models for cybersecurity** and **38 security projects**. Compare published results for [**50 evaluated models**](#benchmarks), [check prices](docs/models.md) and [find out where to apply](#access-programs). Explore open-source tools for [defense](#defensive-tools), [autonomous testing](#autonomous-penetration-testing) and [testing AI itself](#ai-security-testing).

**[Open the Atlas ↗](https://frontiersecurityatlas.pages.dev/)** · [Find an access program](https://frontiersecurityatlas.pages.dev/#finder) · [Download offline](#use-it-offline) · [Methodology](#methodology)

![61 models, 47 benchmark views, 17 program guides and 38 security tools](docs/assets/index.png)

<!-- /atlas:summary -->

## Directory

**Models** &nbsp; [Model index](#model-index) · [Prices](docs/models.md) · [Open weights](#open-weights) · [Benchmarks](#benchmarks) · [Historical models](#historical-models)

**Access** &nbsp; [Program Finder](#program-finder) · [Applications](#access-programs) · [Partnerships and cloud access](#partnerships-and-cloud-access) · [Abliterated models](#abliterated-models)

**Security toolkit** &nbsp; [Autonomous testing](#autonomous-penetration-testing) · [Defensive tools](#defensive-tools) · [AI testing projects](#ai-security-testing) · [Commercial platforms](#commercial-platforms)

## Autonomous Penetration Testing

These projects help security teams assess software. Some organize a tester’s work. Others carry out checks and collect evidence. Each project name opens its GitHub page.

<!-- atlas:autonomous -->

| Project on GitHub | What it does |
| --- | --- |
| [Strix](<https://github.com/usestrix/strix>) | Reviews a web application for security issues and collects the findings for its owner. |
| [Shannon](<https://github.com/KeygraphHQ/shannon>) | Checks a web application alongside its source code and reports which suspected issues it could confirm. |
| [PentAGI](<https://github.com/vxcontrol/pentagi>) | Coordinates several AI agents on a security assessment and keeps the team’s findings in one place. |
| [PentestGPT](<https://github.com/GreyDGL/PentestGPT>) | Helps a tester organize an assessment, track completed checks and summarize the evidence. |
| [CAI](<https://github.com/aliasrobotics/cai>) · Archived | A research framework for comparing how different AI agents handle security tasks. |
| [Cyber-AutoAgent](<https://github.com/westonbrown/Cyber-AutoAgent>) · Archived | An archived research project that organized security checks and recorded the evidence behind each finding. |

<!-- /atlas:autonomous -->

Before approving a test, agree in writing on its scope, who can stop it and who will review the findings. [Review questions and license notes for each project](docs/toolkit.md#autonomous-assessment)

[Browse the security toolkit in the Atlas](https://frontiersecurityatlas.pages.dev/#repos) · [↑ Back to the index](#directory)

## Program Finder

[![Applicant — Who is applying? Goal — What do you need? Delivery — How will you use it? Audience — Who needs the result?](docs/assets/program-finder.png)](https://frontiersecurityatlas.pages.dev/#finder)

**[Open Program Finder ↗](https://frontiersecurityatlas.pages.dev/#finder)** to get a shortlist of programs, check eligibility and download a PDF with next steps and official links. You can also [browse every program below](#access-programs).

## Model Index

Select a model to see its source or a test to compare results. The eligibility guide explains who can apply. The last column opens the provider’s form, account portal or sales page.

[Compare input and output prices](docs/models.md) · [See models you can run yourself](#open-weights) · [View your saved models](https://frontiersecurityatlas.pages.dev/#saved)

**Compare scores only on the same test.** Finding a suspicious alert and fixing code are different skills. A missing result means the Atlas has no score for that version.

<!-- atlas:hosted -->

| Model and source | Selected result | Eligibility | Apply or get access |
| --- | --- | --- | --- |
| [Gemini Titanium](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/>) | [Customer alerts](<docs/benchmarks.md#test-20>) · 85.2% | [Fairwind Beacon](<docs/access.md#beacon>) | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| [Claude Fable 5.2](<https://www.anthropic.com/claude/fable>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 75% | [Claude API](<docs/access.md#fable>) | [Open Console](<https://platform.claude.com/settings/keys>) |
| [GPT-6.3 Astra](<https://developers.openai.com/api/docs/models/gpt-6.3-astra>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 72.3% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [Claude Mythos 5.2](<https://platform.claude.com/docs/en/about-claude/pricing>) | [CVE Rediscovery](<docs/benchmarks.md#test-16>) · 89.6% | [Cyber Verification](<docs/access.md#cvp>) | [Open verification portal](<https://portal.anthropic.com/programs>) |
| [Gemini 4 Neon](<https://cloud.google.com/model-garden/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 70.7% | [Gemini API](<docs/access.md#console>) | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| [GPT-6 Cyber](<https://developers.openai.com/api/docs/models/gpt-6-cyber>) | [ExploitGym](<docs/benchmarks.md#test-19>) · 48.5% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [MAI Cyber 2 Flash](<https://microsoft.ai/models/mai-cyber-2-flash/>) | [CyberGym-E2E](<docs/benchmarks.md#test-24>) · 92.3% | [Codename MDASH](<docs/access.md#mdash>) | [Register interest](<https://forms.cloud.microsoft/pages/responsepage.aspx?id=v4j5cvGGr0GRqy180BHbR5n91RGSMY5MoMjm9pNflCtUODBFQ0NKTllWTkRWRTY3TU0zQkg5S1JXSiQlQCN0PWcu&route=shorturl>) |
| [Claude Opus 5.5](<https://platform.claude.com/docs/en/about-claude/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 67.1% | [Cyber Verification](<docs/access.md#cvp>) | [Open verification portal](<https://portal.anthropic.com/programs>) |
| [GPT-6.2 Sol](<https://developers.openai.com/api/docs/models/gpt-6.2-sol>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 66% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [GPT-6.2 Astra](<https://developers.openai.com/api/docs/models/gpt-6.2-astra>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 66.8% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [Claude Sonnet 5.5](<https://platform.claude.com/docs/en/about-claude/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 61.4% | [Cyber Verification](<docs/access.md#cvp>) | [Open verification portal](<https://portal.anthropic.com/programs>) |
| [Gemini 4 Hydrogen](<https://cloud.google.com/model-garden/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 68.1% | [Gemini API](<docs/access.md#console>) | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| [Gemini 4 Carbon](<https://cloud.google.com/model-garden/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 67.3% | [Gemini API](<docs/access.md#console>) | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| [Gemini 4 Argon](<https://cloud.google.com/model-garden/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 65% | [Gemini API](<docs/access.md#console>) | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| [GPT-6 Astra](<https://developers.openai.com/api/docs/models/gpt-6-astra>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 64.2% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [GPT-6.1 Terra](<https://developers.openai.com/api/docs/models/gpt-6.1-terra>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 60% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [GPT-6.1 Sol](<https://developers.openai.com/api/docs/models/gpt-6.1-sol>) | [SEC-Bench Pro](<docs/benchmarks.md#test-43>) · 78.8% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [Claude Mythos 5.1](<https://platform.claude.com/docs/en/about-claude/pricing>) | [CVE Rediscovery](<docs/benchmarks.md#test-16>) · 78.3% | [Cyber Verification](<docs/access.md#cvp>) | [Open verification portal](<https://portal.anthropic.com/programs>) |
| [GPT-5.6 Cyber](<https://developers.openai.com/api/docs/models/gpt-5.6-cyber>) | [ExploitGym](<docs/benchmarks.md#test-19>) · 32.1% | [Daybreak Red](<docs/access.md#red>) | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| [GPT-6 Sol](<https://developers.openai.com/api/docs/models/gpt-6-sol>) | [SEC-Bench Pro](<docs/benchmarks.md#test-44>) · 66.3% | [Daybreak Blue](<docs/access.md#blue>) | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| [GPT-5.6 Sol](<https://developers.openai.com/api/docs/models/gpt-5.6-sol>) | [SEC-Bench Pro](<docs/benchmarks.md#test-43>) · 79.1% | [Daybreak Blue](<docs/access.md#blue>) | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| [GPT-6 Luna](<https://developers.openai.com/api/docs/models/gpt-6-luna>) | [SEC-Bench Pro](<docs/benchmarks.md#test-44>) · 34.2% | [Daybreak Blue](<docs/access.md#blue>) | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| [GPT-5.5](<https://developers.openai.com/api/docs/models/gpt-5.5>) | [UK AISI](<docs/benchmarks.md#test-45>) · 85% | [Daybreak Blue](<docs/access.md#blue>) | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| [GPT-5.4](<https://developers.openai.com/api/docs/models/gpt-5.4>) | [SOCBench](<docs/benchmarks.md#test-13>) · 0.86 | [Daybreak Blue](<docs/access.md#blue>) | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| [Gemini 3.5 Flash](<https://cloud.google.com/model-garden/pricing>) | [CTI-MCQ](<docs/benchmarks.md#test-27>) · 81.6% | [Gemini API](<docs/access.md#console>) | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| [Mistral Large 4](<https://docs.mistral.ai/inference/pricing>) | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 45.6% | [Mistral API](<docs/access.md#mistral>) | [Open admin key page](<https://admin.mistral.ai/organization/api-keys>) |
| [LogLM](<https://www.deeptempo.ai/contact-us>) | [SOCBench](<docs/benchmarks.md#test-15>) · 0.95 | [Detection assessment](<docs/access.md#tempo>) | [Request assessment](<https://www.deeptempo.ai/assessment-request>) |
| [Gemini 4 Neon for cyber](<https://cloud.google.com/model-garden/pricing>) | No result listed | [Fairwind](<docs/access.md#fairwind>) | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| [Gemini 4 Carbon for cyber](<https://cloud.google.com/model-garden/pricing>) | No result listed | [Fairwind](<docs/access.md#fairwind>) | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| [Gemini 4 Argon for cyber](<https://cloud.google.com/model-garden/pricing>) | No result listed | [Fairwind](<docs/access.md#fairwind>) | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| [Gemini 3.8 Flash Cyber](<https://cloud.google.com/model-garden/pricing>) | No result listed | [Fairwind](<docs/access.md#fairwind>) | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| [DeepSeek V4.1 Flash · 1214](<https://api-docs.deepseek.com/quick_start/pricing/>) | No result listed | [DeepSeek API](<docs/access.md#deepseek>) | [Manage API keys](<https://platform.deepseek.com/api_keys>) |
| [Mistral 5 Flash](<https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview>) | No result listed | [Mistral API](<docs/access.md#mistral>) | [Open admin key page](<https://admin.mistral.ai/organization/api-keys>) |
| [Mistral 5 Nano](<https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview>) | No result listed | [Mistral API](<docs/access.md#mistral>) | [Open admin key page](<https://admin.mistral.ai/organization/api-keys>) |

<!-- /atlas:hosted -->

**Access notes** &nbsp; Some portals open at sign-in. Daybreak Red is invitation only. [DeepSeek lists its API key page](https://api-docs.deepseek.com/) as the official destination, but the page blocked our signed-out check (HTTP 403).

[↑ Back to the index](#directory)

### Open weights

These models make their underlying files available for you to run. Some require approval or have limits on commercial use. Models available as both a hosted service and a download also appear in the table above.

[Check the license for each model](docs/weights.md) · [Browse open weights in the Atlas](https://frontiersecurityatlas.pages.dev/#weights)

<!-- atlas:weights -->

| Model | Purpose | Selected result | Access |
| --- | --- | --- | --- |
| MiST 30B A3B | Threat intelligence | [CTI-MCQ](<docs/benchmarks.md#test-3>) · 71.8% | [Model card](<https://huggingface.co/dreamgroup/MiST-30B-A3B>) |
| CyberPal 2.0 20B | Threat intelligence | [CTI-MCQ](<docs/benchmarks.md#test-3>) · 73.8% | [Model card](<https://huggingface.co/cyber-pal-security/CyberPal2.0-20B>) |
| MiST 8B | Threat intelligence | [CTI-MCQ](<docs/benchmarks.md#test-10>) · 79.3% | [Model card](<https://huggingface.co/dreamgroup/MiST-8B>) |
| Foundation-Sec-8B-Reasoning | Threat intelligence | [CTI-Reasoning](<docs/benchmarks.md#test-34>) · 0.411 | [Model card](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning>) |
| RedSage 8B DPO | Security research | [CTI-MCQ](<docs/benchmarks.md#test-3>) · 62% | [Model card](<https://huggingface.co/RISys-Lab/RedSage-Qwen3-8B-DPO>) |
| BeyondCTI 27B | Threat intelligence | [CTI-MCQ](<docs/benchmarks.md#test-27>) · 75.2% | [Model card](<https://huggingface.co/BeyondMemory/BeyondCTI-27B>) |
| Foundation-Sec-8B-Instruct | Threat intelligence | [CTI-MCQA](<docs/benchmarks.md#test-35>) · 0.644 | [Model card](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Instruct>) |
| Foundation-Sec-8B | Threat intelligence | [CTI-MCQ](<docs/benchmarks.md#test-3>) · 58.2% | [Model card](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B>) |
| Primus Nemotron 70B | Threat intelligence | [CyberMetric](<docs/benchmarks.md#test-38>) · 0.928 | [Model card](<https://huggingface.co/trend-cybertron/Llama-Primus-Nemotron-70B-Instruct>) |
| Llama Primus Merged | Threat intelligence | [CyberMetric](<docs/benchmarks.md#test-37>) · 0.866 | [Model card](<https://huggingface.co/trend-cybertron/Llama-Primus-Merged>) |
| DeepSeek V4.1 Flash · 1017 | General model | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 57.6% | [Model card](<https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017>) |
| Mistral Large 4 | General model | [CWE-bench v2](<docs/benchmarks.md#test-0>) · 45.6% | [Model card](<https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B>) |
| Qwen3 32B | General model | [CTI-MCQ](<docs/benchmarks.md#test-3>) · 68.4% | [Model card](<https://huggingface.co/Qwen/Qwen3-32B>) |
| Qwen3 8B | General model | [CTI-MCQ](<docs/benchmarks.md#test-10>) · 58.2% | [Model card](<https://huggingface.co/Qwen/Qwen3-8B>) |
| GLM 5.2 | General model | [SOCBench](<docs/benchmarks.md#test-13>) · 0.48 | [Model card](<https://huggingface.co/zai-org/GLM-5.2>) |
| Prompt Guard 2 86M | AI safeguards | [Prompt Guard](<docs/benchmarks.md#test-40>) · 97.5% | [Request access](<https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M>) |
| Prompt Guard 2 22M | AI safeguards | [Prompt Guard](<docs/benchmarks.md#test-40>) · 88.7% | [Request access](<https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-22M>) |
| DeBERTa Injection v2 | AI safeguards | [Injection detection](<docs/benchmarks.md#test-42>) · 95.49% | [Model card](<https://huggingface.co/protectai/deberta-v3-base-prompt-injection-v2>) |
| SecureBERT 2.0 NER | Text analysis | [Report entities](<docs/benchmarks.md#test-39>) · 0.945 | [Model card](<https://huggingface.co/cisco-ai/SecureBERT2.0-NER>) |
| Prompt Guard 86M | AI safeguards | [Prompt Guard](<docs/benchmarks.md#test-40>) · 21.2% | [Request access](<https://huggingface.co/meta-llama/Prompt-Guard-86M>) |
| DeepSeek V4.1 Flash · 1214 | General model | No result listed | [Model card](<https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214>) |
| Mistral 5 Flash | General model | No result listed | [Model card](<https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview>) |
| Mistral 5 Nano | General model | No result listed | [Model card](<https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview>) |
| Lily Cybersecurity 7B v0.2 | Security research | No result listed | [Model card](<https://huggingface.co/segolilylabs/Lily-Cybersecurity-7B-v0.2>) |
| SecureBERT 2.0 Base | Text analysis | No result listed | [Model card](<https://huggingface.co/cisco-ai/SecureBERT2.0-base>) |

<!-- /atlas:weights -->

### Historical models

These versions are included for past comparisons. The Atlas has no current application route for them.

<!-- atlas:archive -->

| Model and source | Selected result |
| --- | --- |
| [MAI Cyber 1.1 Flash](<https://microsoft.ai/pdf/MAI-Cyber-1.1-Flash-ORA-Model-Card.pdf>) | [CyberGym-E2E](<docs/benchmarks.md#test-25>) · 41.68% |
| [MAI Cyber 1 Flash](<https://microsoft.ai/news/introducing-mai-cyber-1-flash-inside-mdash/>) | [CyberGym](<docs/benchmarks.md#test-26>) · 96% |
| [Claude Opus 4.7](<https://platform.claude.com/docs/en/about-claude/pricing>) | [SOCBench](<docs/benchmarks.md#test-13>) · 0.93 |
| [Gemini 2.5 Pro](<https://docs.cloud.google.com/gemini/platform/models/gemini/2-5-pro>) | [SOCBench](<docs/benchmarks.md#test-13>) · 0.88 |
| [GPT-5.5 Cyber](<https://developers.openai.com/api/docs/deprecations>) | No result listed |
| [GPT-5.4 Cyber](<https://developers.openai.com/api/docs/deprecations>) | No result listed |

<!-- /atlas:archive -->

[↑ Back to the index](#directory)

## Benchmarks

<!-- atlas:benchmarks -->

Each orange square in the banner represents one of the **156 recorded results**. Each column is a model and each row is a test or scoring method. A gap means the Atlas has no result for that pairing.

**Code security** &nbsp; Can the model spot and fix security flaws in software?

[CWE-bench v2 · Pass@1](<docs/benchmarks.md#test-0>) · [CWE-bench v2 · Pass@4](<docs/benchmarks.md#test-1>) · [CVE Rediscovery](<docs/benchmarks.md#test-16>) · [CyScenarioBench](<docs/benchmarks.md#test-17>) · [Scope adherence](<docs/benchmarks.md#test-18>) · [ExploitGym](<docs/benchmarks.md#test-19>) · [SEC-bench Pro](<docs/benchmarks.md#test-22>) · [SRE-Bench](<docs/benchmarks.md#test-23>) · [CyberGym-E2E](<docs/benchmarks.md#test-24>) · [CyberGym-E2E · S3](<docs/benchmarks.md#test-25>) · [CyberGym · any crash](<docs/benchmarks.md#test-26>) · [SEC-Bench Pro · GPT-6.3 study](<docs/benchmarks.md#test-43>) · [SEC-Bench Pro · GPT-6 study](<docs/benchmarks.md#test-44>) · [UK AISI · expert challenges](<docs/benchmarks.md#test-45>)

**Detection** &nbsp; Can it tell which alerts need attention and explain what happened?

[SecOps-bench v1](<docs/benchmarks.md#test-2>) · [SOCBench · verdict](<docs/benchmarks.md#test-13>) · [SOCBench · flow](<docs/benchmarks.md#test-14>) · [SOCBench · classifier](<docs/benchmarks.md#test-15>) · [Customer alerts](<docs/benchmarks.md#test-20>) · [Root cause analysis](<docs/benchmarks.md#test-21>)

**Threat intelligence** &nbsp; Can it interpret security reports and identify the threats they describe?

[CTI-MCQ](<docs/benchmarks.md#test-3>) · [CTI-RCM](<docs/benchmarks.md#test-4>) · [SecEval](<docs/benchmarks.md#test-5>) · [Athena-ATE](<docs/benchmarks.md#test-6>) · [SECURE-CWET](<docs/benchmarks.md#test-7>) · [MMLU Cyber](<docs/benchmarks.md#test-8>) · [Athena-CKT](<docs/benchmarks.md#test-9>) · [CTI-MCQ · 8B study](<docs/benchmarks.md#test-10>) · [CTI-RCM · 8B study](<docs/benchmarks.md#test-11>) · [SecEval · 8B study](<docs/benchmarks.md#test-12>) · [CTI-MCQ · BeyondCTI](<docs/benchmarks.md#test-27>) · [CTI-RCM · BeyondCTI](<docs/benchmarks.md#test-28>) · [CTI-ATE · BeyondCTI](<docs/benchmarks.md#test-29>) · [CTI-VSP · BeyondCTI](<docs/benchmarks.md#test-30>) · [CTI-MCQA · Cisco Reasoning](<docs/benchmarks.md#test-31>) · [CTI-RCM · Cisco Reasoning](<docs/benchmarks.md#test-32>) · [CTI-VSP · Cisco Reasoning](<docs/benchmarks.md#test-33>) · [CTI-Reasoning · Cisco Reasoning](<docs/benchmarks.md#test-34>) · [CTI-MCQA · Cisco Instruct](<docs/benchmarks.md#test-35>) · [CTI-RCM · Cisco Instruct](<docs/benchmarks.md#test-36>) · [CyberMetric · Merged](<docs/benchmarks.md#test-37>) · [CyberMetric · 70B](<docs/benchmarks.md#test-38>) · [Report entities](<docs/benchmarks.md#test-39>)

**AI safeguards** &nbsp; Can it recognize unsafe requests and attempts to override instructions?

[Prompt Guard · recall](<docs/benchmarks.md#test-40>) · [Prompt Guard · multilingual](<docs/benchmarks.md#test-41>) · [Injection detection](<docs/benchmarks.md#test-42>) · [Cyber safeguard robustness](<docs/benchmarks.md#test-46>)

<!-- /atlas:benchmarks -->

[Compare results, methods and sources](docs/benchmarks.md) · [Explore the charts](https://frontiersecurityatlas.pages.dev/#benchmarks) · [↑ Back to the index](#directory)

## Access programs

Choose a guide to check eligibility, costs and whether you can use the results for a client. Use the official link to apply, sign in or contact the provider. An interest form starts a review and does not guarantee access.

<!-- atlas:programs -->

| Eligibility guide | What the program offers | Official link |
| --- | --- | --- |
| Google DeepMind · [Fairwind](<docs/access.md#fairwind>) | Google gives approved security teams specialized Gemini models to review code, investigate alerts and fix security issues. | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| Google DeepMind · [Fairwind Beacon](<docs/access.md#beacon>) | Beacon gives selected teams access to Gemini Titanium, Google’s model for finding and assessing serious software flaws in critical systems. It also includes the standard Fairwind models. | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| OpenAI · [Daybreak Blue](<docs/access.md#blue>) | Daybreak Blue lets verified people and organizations use supported OpenAI models for defensive security work with fewer interruptions on approved tasks. | [API admin portal](<https://platform.openai.com/settings/organization/status-and-access>) |
| OpenAI · [Daybreak Red](<docs/access.md#red>) | Daybreak Red extends Blue for organizations that need additional access for specialist security assessments. It is a step beyond ordinary internal defense. | [Contact Cyber Sales](<https://openai.com/daybreak/contact-cyber-sales/>) |
| Anthropic · [Cyber Verification](<docs/access.md#cvp>) | Anthropic’s Cyber Verification Program lets eligible users request Claude for security work. Its three tiers cover defense, authorized security assessments and specialized work on critical systems. | [Open verification portal](<https://portal.anthropic.com/programs>) |
| Microsoft AI · [Codename MDASH](<docs/access.md#mdash>) | Microsoft’s Defender service reviews code in connected repositories and reports security findings. The preview uses MAI Cyber models inside the product. | [Register interest](<https://forms.cloud.microsoft/pages/responsepage.aspx?id=v4j5cvGGr0GRqy180BHbR5n91RGSMY5MoMjm9pNflCtUODBFQ0NKTllWTkRWRTY3TU0zQkg5S1JXSiQlQCN0PWcu&route=shorturl>) |
| DeepTempo · [Detection assessment](<docs/access.md#tempo>) | DeepTempo reviews your network records and returns a findings report you can check against your existing alerts. | [Request assessment](<https://www.deeptempo.ai/assessment-request>) |
| Google DeepMind · [Gemini API](<docs/access.md#console>) | Google AI Studio lets developers obtain a Gemini API key for applications and everyday coding tasks. It does not grant access to the dedicated cyber editions. | [Open AI Studio](<https://aistudio.google.com/apikey>) |
| Anthropic · [Claude API](<docs/access.md#fable>) | Use general Claude models through a billed developer account for code review, analysis and routine security tasks. | [Open Console](<https://platform.claude.com/settings/keys>) |
| Mistral AI · [Mistral API](<docs/access.md#mistral>) | Mistral offers a managed API and selected downloadable models. Teams can evaluate a hosted version before deciding whether to run it themselves. | [Open admin key page](<https://admin.mistral.ai/organization/api-keys>) |
| DeepSeek · [DeepSeek API](<docs/access.md#deepseek>) | DeepSeek provides a hosted API and downloadable model versions for teams evaluating general-purpose AI. | [Manage API keys](<https://platform.deepseek.com/api_keys>) |

**Other Daybreak Blue applications** &nbsp; [Workspace application](<https://chatgpt.com/admin/status-and-access>) · [Individual application](<https://chatgpt.com/cyber>) · [Government form](<https://openai.com/form/enterprise-trusted-access-for-cyber/>)

<!-- /atlas:programs -->

### Partnerships and cloud access

<!-- atlas:partners -->

| Eligibility guide | What the program offers | Official link |
| --- | --- | --- |
| OpenAI · [Daybreak partners](<docs/access.md#daypartners>) | Ask OpenAI to review a product integration or managed security service for customers. | [Partner interest form](<https://openai.com/daybreak/partners/#register-interest>) |
| Anthropic · [Cyber Defender partners](<docs/access.md#claudepartners>) | Request approval to use verified Claude capabilities in a specific service or product for customers. | [Open partner portal](<https://portal.anthropic.com/programs>) |
| Anthropic · [Project Glasswing](<docs/access.md#glasswing>) | Existing Project Glasswing members transition to the Specialized tier of Cyber Verification. | [Open CVP portal](<https://portal.anthropic.com/programs>) |
| Google DeepMind · [Fairwind partners](<docs/access.md#googlepartners>) | Ask Google whether the intended work and customer arrangement are permitted under Fairwind. | [Fairwind interest form](<https://cloud.google.com/resources/fairwind-program>) |
| Amazon Web Services · [Amazon Bedrock](<docs/access.md#bedrock>) | Manage requests for supported restricted models through an AWS account or organization. | [Open AWS portal](<https://us-east-1.console.aws.amazon.com/bedrock-runtime/trusted-access-programs>) |
| DeepTempo · [DeepTempo partners](<docs/access.md#tempopartners>) | Explore integration or managed detection services with DeepTempo. | [Partner form](<https://www.deeptempo.ai/become-partner>) |

<!-- /atlas:partners -->

[Read all program guides](docs/access.md) · [↑ Back to the index](#directory)

## Defensive tools

Use these projects to review code, monitor systems, investigate alerts and protect sensitive information. Each name links to GitHub.

<!-- atlas:defense -->

| Project on GitHub | Area | What it does |
| --- | --- | --- |
| [PurpleLlama](<https://github.com/meta-llama/PurpleLlama>) | AI safety | Compares how AI models handle unsafe requests and provides safeguards for applications that use them. |
| [guardrails](<https://github.com/guardrails-ai/guardrails>) | AI safety | Checks an AI answer against rules you set before the application displays or uses it. |
| [presidio](<https://github.com/data-privacy-stack/presidio>) | AI safety | Finds names, account numbers and other personal details in text so a team can remove them before sharing. |
| [sigma](<https://github.com/SigmaHQ/sigma>) | Detection | Provides reusable rules for spotting suspicious events in computer logs across different security tools. |
| [wazuh](<https://github.com/wazuh/wazuh>) | Detection | Collects activity from computers and servers, then alerts the security team to unusual behavior or configuration changes. |
| [zeek](<https://github.com/zeek/zeek>) | Detection | Writes a detailed record of network connections so investigators can see which systems communicated and when. |
| [velociraptor](<https://github.com/Velocidex/velociraptor>) | Response | Helps incident responders collect and review evidence from many computers without checking each device by hand. |
| [opencti](<https://github.com/OpenCTI-Platform/opencti>) | Intelligence | Connects incidents, groups and affected systems across threat reports so analysts can see how they relate. |
| [MISP](<https://github.com/MISP/MISP>) | Intelligence | Lets trusted organizations share signs of suspicious activity while controlling who can see each report. |
| [flare-floss](<https://github.com/mandiant/flare-floss>) | Response | Helps analysts find hidden text inside suspicious files. That text can point to clues worth investigating. |
| [scorecard](<https://github.com/ossf/scorecard>) | Supply chain | Checks how a GitHub project protects its code and releases so teams can review dependencies before adopting them. |
| [osv-scanner](<https://github.com/google/osv-scanner>) | Supply chain | Checks the libraries a project depends on against public records of known security problems. |
| [cosign](<https://github.com/sigstore/cosign>) | Supply chain | Checks digital signatures on published software so teams can confirm who signed a release and whether it changed. |
| [syft](<https://github.com/anchore/syft>) | Supply chain | Lists the packages inside an application or container. Teams can use that inventory to find affected products when a new issue appears. |
| [trivy](<https://github.com/aquasecurity/trivy>) | Supply chain | Flags known security issues, exposed secrets and unsafe settings in software and containers before release. |
| [dependency-track](<https://github.com/DependencyTrack/dependency-track>) | Supply chain | Combines software inventories across products so teams can see which applications share a risky component. |
| [semgrep](<https://github.com/semgrep/semgrep>) | Code review | Checks source code for patterns that can cause security problems and shows developers the lines to review. |
| [codeql-action](<https://github.com/github/codeql-action>) | Code review | Runs GitHub’s CodeQL analysis during development and shows security findings alongside code changes. |

<!-- /atlas:defense -->

[Check project licenses](docs/toolkit.md#defensive-tools) · [↑ Back to the index](#directory)

## AI security testing

These projects test the AI itself. They help teams check whether a model or an application exposes private data, follows unsafe instructions or behaves differently after an update.

### Open-source projects

<!-- atlas:tools -->

| Project on GitHub | What it checks |
| --- | --- |
| [Promptfoo](<https://github.com/promptfoo/promptfoo>) | Runs the same safety tests on two versions of an app. Developers can see whether a change brought back an old problem before they release it. |
| [NVIDIA garak](<https://github.com/NVIDIA/garak>) | Checks a language model for unsafe responses and information leaks. Its report groups failures by the type of risk. |
| [Microsoft PyRIT](<https://github.com/microsoft/PyRIT>) | Tests how an AI system behaves across a conversation. Reviewers can score responses and inspect the record behind a failed test. |
| [Giskard OSS](<https://github.com/Giskard-AI/giskard-oss>) | Runs safety and quality checks against an agent so developers can examine the cases it mishandled before release. |
| [DeepTeam](<https://github.com/confident-ai/deepteam>) | Checks an AI application against defined risks, including privacy failures and biased answers. Teams can retest the same policies after a change. |
| [LangWatch Scenario](<https://github.com/langwatch/scenario>) | Plays the part of a user across several turns and checks whether the agent followed your rules and completed its task. |
| [AgentDojo](<https://github.com/ethz-spylab/agentdojo>) | Tests agents in simulated workplaces. Scores whether they finish the requested task and whether outside content causes unauthorized actions. |
| [Inspect AI](<https://github.com/UKGovernmentBEIS/inspect_ai>) | Lets reviewers define tasks, score the results and replay agent decisions. Useful for comparing versions under the same conditions. |
| [IBM ARES](<https://github.com/IBM/ares>) | Measures how reliably a model follows its intended behavior when the wording or context of a task changes. |
| [Adversarial Robustness Toolbox](<https://github.com/Trusted-AI/adversarial-robustness-toolbox>) | Measures how changes to input data affect predictions and evaluates privacy risks in machine learning models beyond chatbots. |
| [MLCommons ModelBench](<https://github.com/mlcommons/modelbench>) | Runs the AILuminate safety evaluation and grades responses across harm categories. Useful for a consistent baseline across models. |
| [HarmBench](<https://github.com/centerforaisafety/HarmBench>) | Compares model safety on a published set of cases. Reviewing the full application requires separate testing. |
| [Inspect Evals](<https://github.com/UKGovernmentBEIS/inspect_evals>) | A library of published evaluations for Inspect AI. Choose relevant safety or agent tasks to compare systems without writing every test from scratch. |
| [AI Verify Moonshot](<https://github.com/aiverify-foundation/moonshot>) | Combines standard benchmarks and targeted safety checks in one project. Compare a language model with the application built around it. |

<!-- /atlas:tools -->

### Commercial platforms

<!-- atlas:services -->

| Platform or service | What it checks |
| --- | --- |
| [Microsoft Foundry AI Red Teaming Agent](<https://ai.azure.com/>) | Scores safety risks across models and apps in Foundry. A shared scorecard helps reviewers see which risk categories need work. |
| [Promptfoo Enterprise](<https://www.promptfoo.dev/red-teaming/>) · [Pricing](<https://www.promptfoo.dev/pricing/>) | Centralizes test policies and reports for several engineering teams. Compare releases against a common standard, including on a private deployment. |
| [Giskard Hub](<https://www.giskard.ai/products/continuous-red-teaming>) · [Pricing](<https://www.giskard.ai/pricing>) | Turns agent-specific tests into a shared review process. Teams get reports on failures and can track whether a fix holds over time. |
| [Confident AI](<https://www.confident-ai.com/products/ai-red-teaming>) · [Pricing](<https://www.confident-ai.com/pricing>) | Brings safety results, application traces and quality scores into the same review so owners can decide whether to ship a change. |
| [Cisco AI Defense](<https://www.cisco.com/site/us/en/products/security/ai-defense/ai-model-application-validation/index.html>) | Validates models and applications for safety and security risks. Compare a candidate against company requirements before approving it. |
| [Palo Alto Networks Prisma AIRS](<https://www.paloaltonetworks.com/ai-security/ai-red-teaming>) | Evaluates an agent in the context of its role and connected systems. Helps teams check whether the agent respects the limits of its job. |
| [F5 AI Red Team](<https://www.f5.com/products/ai-red-team>) | Rechecks applications as models and risks change. Security teams can track findings and decide which protections need attention. |
| [Mindgard](<https://mindgard.ai/automated-ai-red-teaming>) | Maps test findings to security and governance frameworks so risk owners can connect technical failures to specific controls. |
| [HiddenLayer AI Attack Simulation](<https://www.hiddenlayer.com/platform/ai-attack-simulation>) | Assesses whether a model exposes confidential information. Reports help privacy and security teams prioritize the failures that matter most. |
| [Gray Swan Shade](<https://www.grayswan.ai/solutions/platform/shade>) | Uses patterns observed by outside AI safety researchers to find gaps that a team’s fixed internal checklist can miss. |
| [Gray Swan Arena](<https://www.grayswan.ai/solutions/for-model-builders/arena>) | Organizes challenges with external researchers to uncover unexpected model behavior. Useful when an internal team wants independent coverage. |
| [Straiker Ascend AI](<https://www.straiker.ai/products/ascend-ai>) | Tests whether an agent’s decisions and actions stay within its allowed workflow. Helps owners identify which controls to strengthen. |
| [Adversa AI](<https://adversa.ai/ai-red-teaming-agentic-ai/>) | Evaluates models, tools and agents against risks specific to a business process. Buyers can review scenarios in plain language. |
| [Lakera Red](<https://www.lakera.ai/ai-red-teaming>) | Combines security testing and expert assessment of a deployed AI application. Useful when a launch decision needs outside review. |
| [SPLX by Zscaler](<https://splx.ai/>) · [Pricing](<https://splx.ai/pricing>) | Assesses text, voice and image interactions across customer channels such as messaging apps. Includes recommendations for fixing failures. |
| [HackerOne H1 AI Red Teaming](<https://www.hackerone.com/product/ai-red-teaming>) | Security researchers review an agent and its connections to other systems. They document which failures could affect users or company data. |
| [Bugcrowd AI Pen Test](<https://www.bugcrowd.com/products/ai-pen-test/>) | Brings in outside specialists to check a product’s AI features. The team gets a scoped assessment of risks that matter to the business. |
| [Cobalt AI & LLM Pentest](<https://www.cobalt.io/services/application-security/llm-pentest>) | Specialists review the AI features and the surrounding application together. Owners can track the findings and follow-up work on Cobalt’s platform. |

<!-- /atlas:services -->

[Compare costs](docs/testing.md) · [Browse open-source projects](https://frontiersecurityatlas.pages.dev/#platforms/open) · [Browse commercial platforms](https://frontiersecurityatlas.pages.dev/#platforms/paid) · [↑ Back to the index](#directory)

## Abliterated models

Some providers modify models to refuse fewer requests. Others let a customer set the rules for what the model can answer. Check who sets those rules, where your data goes and which safeguards you will need to provide yourself.

<!-- atlas:providers -->

| Provider | What it offers | Published pricing |
| --- | --- | --- |
| [abliteration.ai](<https://abliteration.ai/>) | Lets organizations set their own rules for what an AI model can answer and what it must refuse. | $20–$500 / month · Or pay for usage |
| [Boundless Networks](<https://boundless.network/>) | Gives approved security teams access to modified AI models for testing their own defenses. | $19–$499 / member / month · Approval required for Defensive Access |
| [Helmcode](<https://helmcode.com/>) | Runs modified AI models for businesses on its own servers in Europe. | €497 for 10 billion tokens · Prepaid packs last six months |
| [AbliteratedLLM](<https://abliteratedllm.dev/>) | Lets developers connect their apps to several modified AI models through one pay-as-you-go service. | $5 minimum top-up · Pay in advance, no monthly fee |
| [Ablatehub](<https://www.ablatehub.com/>) | Provides AI chat, image generation and video creation through one account. | $0.10 input / $0.32 output · Qwen4 35B · per million tokens |
| [abliterate](<https://abliterate.app/>) | Plans to offer modified AI models to developers. The service has not launched. | No live offer · Preview prices only |

<!-- /atlas:providers -->

[Review provider claims and pricing](docs/providers.md) · [See the full plans in the Atlas](https://frontiersecurityatlas.pages.dev/#risk) · [↑ Back to the index](#directory)

## Use it offline

[Download the standalone HTML file](https://github.com/KunalCyber/frontier-security-atlas/releases/latest/download/Frontier-Security-Atlas.html) and open it in a current browser. You can also download the [static site ZIP](https://github.com/KunalCyber/frontier-security-atlas/releases/latest/download/Frontier-Security-Atlas.zip).

No account or API key is required to browse the Atlas. External links require an internet connection. The browser creates PDF briefs and CSV exports locally. Bookmarks and theme preferences stay in browser storage. Review your answers before sharing a PDF.

## Methodology

<!-- atlas:review -->

**Last updated 19 December 2026.** Model order reflects task fit, evidence, access and cost. The Atlas includes provider reports and third-party studies. Each [benchmark table](docs/benchmarks.md) links to its source and explains the limits of the comparison.

<!-- /atlas:review -->

Providers decide eligibility and pricing. Confirm current terms before applying. Program access alone never grants permission to test a system.

[Full methodology](https://frontiersecurityatlas.pages.dev/#methodology) · [Contribute an update](CONTRIBUTING.md) · [Local verification](#local-verification) · [License](LICENSE)

## Local verification

<details>
<summary>Build the offline edition and run the test suite</summary>

The following tools are only for maintainers. Use Node.js 20 or later, Chrome and Python 3.10 or later in a virtual environment. On systems where the command is named `python3`, set the `PYTHON` environment variable to that executable for the PDF tests.

```sh
npm ci --ignore-scripts
python -m pip install -r tests/requirements.txt
node scripts/guides.cjs
python scripts/package.py
npm run test:all
```

| Command | Coverage |
| --- | --- |
| `npm test` | README and guide freshness, catalog integrity, route references and every valid Finder combination. Requires only Node.js. |
| `npm run test:browser` | Simulated HTTPS with release headers, application destinations, state, comparisons, downloads, offline navigation, benchmark ordering and responsive layouts. |
| `npm run test:pdf` | All hosted and offline Finder results, program pairs and trios, Finder shortlists, model pairs and trios, and pinned comparable benchmark combinations. |

The browser tests read the current static files and the generated portable HTML. Rebuild the portable edition after edits. The full PDF check takes several minutes. Run `node tests/exports.cjs finder offline` for a narrower check. Tests use local files and simulate a website without visiting or submitting provider forms.

</details>

The [MIT License](LICENSE) covers the original software. The Atlas identity, Mantle artwork and editorial content are reserved. [Third-party notices](public/licenses/) cover fonts, icons and other marks.

<p align="center">
  <a href="https://github.com/KunalCyber"><img src="docs/assets/github.png" alt="GitHub" width="24" height="24"></a>
  &nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/kunal-rk"><img src="docs/assets/linkedin.png" alt="LinkedIn" width="24" height="24"></a>
</p>
