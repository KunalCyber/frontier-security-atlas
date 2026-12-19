[← Frontier Security Atlas](../README.md) · Last updated 2026-12-19

# Benchmarks

One study may publish several measurements. Check the task, version and scoring method before using a score in a decision.

<a name="test-0"></a>

## CWE-bench v2 · Pass@1

Pass@1 · 250 audit and patch tasks · Higher is better

| Model | Score |
| --- | --- |
| Gemini Titanium | 77.1% |
| Claude Fable 5.2 | 75% |
| GPT-6.3 Astra | 72.3% |
| Gemini 4 Neon | 70.7% |
| Gemini 4 Hydrogen | 68.1% |
| Gemini 4 Carbon | 67.3% |
| Claude Opus 5.5 | 67.1% |
| GPT-6.2 Astra | 66.8% |
| GPT-6.2 Sol | 66% |
| Gemini 4 Argon | 65% |
| GPT-6 Astra | 64.2% |
| Claude Sonnet 5.5 | 61.4% |
| GPT-6.1 Terra | 60% |
| DeepSeek V4.1 Flash · 1017 | 57.6% |
| GPT-5.6 Cyber | 50.5% |
| Mistral Large 4 | 45.6% |

Combined public and held-out sets, 16 Dec 2026. These are the models in this index from a 27-entry study. The software used with each model varies. Pass@1 estimates success in one attempt. [Collinear AI report ↗](<https://cwe-bench.com/>)

<a name="test-1"></a>

## CWE-bench v2 · Pass@4

Pass@4 · 250 audit and patch tasks · Higher is better

| Model | Score |
| --- | --- |
| Claude Fable 5.2 | 82.8% |
| Gemini Titanium | 82.4% |
| Claude Opus 5.5 | 79.2% |
| GPT-6.3 Astra | 78% |
| Gemini 4 Hydrogen | 78% |
| Gemini 4 Argon | 77.2% |
| Gemini 4 Neon | 76.4% |
| Gemini 4 Carbon | 76.4% |
| Claude Sonnet 5.5 | 74.8% |
| GPT-6.2 Sol | 74% |
| DeepSeek V4.1 Flash · 1017 | 73.6% |
| GPT-6 Astra | 72.8% |
| GPT-6.2 Astra | 72% |
| GPT-5.6 Cyber | 69.6% |
| GPT-6.1 Terra | 69.2% |
| Mistral Large 4 | 60.4% |

Combined public and held-out sets, 16 Dec 2026. These are the models in this index from a 27-entry study. The software used with each model varies. Pass@4 counts tasks solved at least once in four attempts. [Collinear AI report ↗](<https://cwe-bench.com/>)

<a name="test-2"></a>

## SecOps-bench v1

Pass@1 · 50 operations tasks · Higher is better

| Model | Score |
| --- | --- |
| Gemini 4 Neon | 64.5% |
| Claude Fable 5.2 | 54.5% |
| GPT-6.3 Astra | 46% |
| Claude Opus 5.5 | 44.5% |
| GPT-6.2 Astra | 34.5% |

Incident response and alert triage. Five exact matches from six published systems. The DeepSeek result does not name a checkpoint. Different models use different software. [Collinear AI report ↗](<https://cwe-bench.com/secops/>)

<a name="test-3"></a>

## CTI-MCQ

Threat intelligence questions · Higher is better

| Model | Score |
| --- | --- |
| CyberPal 2.0 20B | 73.8% |
| MiST 30B A3B | 71.8% |
| Qwen3 32B | 68.4% |
| RedSage 8B DPO | 62% |
| Foundation-Sec-8B | 58.2% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-4"></a>

## CTI-RCM

Root cause mapping · Higher is better

| Model | Score |
| --- | --- |
| MiST 30B A3B | 74.6% |
| RedSage 8B DPO | 73.2% |
| CyberPal 2.0 20B | 72.8% |
| Foundation-Sec-8B | 67.9% |
| Qwen3 32B | 65.9% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-5"></a>

## SecEval

Security knowledge · Higher is better

| Model | Score |
| --- | --- |
| Qwen3 32B | 72.7% |
| MiST 30B A3B | 71.8% |
| RedSage 8B DPO | 67.4% |
| CyberPal 2.0 20B | 67.1% |
| Foundation-Sec-8B | 65% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-6"></a>

## Athena-ATE

Technique extraction · Higher is better

| Model | Score |
| --- | --- |
| MiST 30B A3B | 63.6% |
| CyberPal 2.0 20B | 57% |
| RedSage 8B DPO | 51.6% |
| Foundation-Sec-8B | 37.3% |
| Qwen3 32B | 26% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-7"></a>

## SECURE-CWET

Weakness classification · Higher is better

| Model | Score |
| --- | --- |
| CyberPal 2.0 20B | 92.5% |
| MiST 30B A3B | 92.3% |
| Qwen3 32B | 91.9% |
| RedSage 8B DPO | 91.2% |
| Foundation-Sec-8B | 83.3% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-8"></a>

## MMLU Cyber

Computer security · Higher is better

| Model | Score |
| --- | --- |
| Qwen3 32B | 84.8% |
| RedSage 8B DPO | 82.4% |
| CyberPal 2.0 20B | 82.2% |
| Foundation-Sec-8B | 78.6% |
| MiST 30B A3B | 74% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-9"></a>

## Athena-CKT

Cybersecurity knowledge · Higher is better

| Model | Score |
| --- | --- |
| MiST 30B A3B | 86.1% |
| CyberPal 2.0 20B | 82.7% |
| Qwen3 32B | 80.2% |
| RedSage 8B DPO | 78.8% |
| Foundation-Sec-8B | 76.9% |

Selected results from the MiST 30B evaluation. One published comparison, with the publisher’s own model included. Other runs stay separate. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-30B-A3B>)

<a name="test-10"></a>

## CTI-MCQ · 8B study

Multiple choice · Higher is better

| Model | Score |
| --- | --- |
| MiST 8B | 79.3% |
| CyberPal 2.0 20B | 73.8% |
| RedSage 8B DPO | 62% |
| Qwen3 8B | 58.2% |
| Foundation-Sec-8B | 58.2% |

MiST 8B model card. Several baselines are also reported in Dream’s 30B study. They are not independent replications. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-8B>)

<a name="test-11"></a>

## CTI-RCM · 8B study

Root cause mapping · Higher is better

| Model | Score |
| --- | --- |
| MiST 8B | 73.9% |
| RedSage 8B DPO | 73.2% |
| CyberPal 2.0 20B | 72.8% |
| Foundation-Sec-8B | 67.9% |
| Qwen3 8B | 53.5% |

MiST 8B model card. Several baselines are also reported in Dream’s 30B study. They are not independent replications. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-8B>)

<a name="test-12"></a>

## SecEval · 8B study

Security knowledge · Higher is better

| Model | Score |
| --- | --- |
| MiST 8B | 71.5% |
| RedSage 8B DPO | 67.4% |
| CyberPal 2.0 20B | 67.1% |
| Qwen3 8B | 66.7% |
| Foundation-Sec-8B | 65% |

MiST 8B model card. Several baselines are also reported in Dream’s 30B study. They are not independent replications. [Dream report ↗](<https://huggingface.co/dreamgroup/MiST-8B>)

<a name="test-13"></a>

## SOCBench · verdict

Verdict F1 · Higher is better

| Model | Score |
| --- | --- |
| Claude Opus 4.7 | 0.93 |
| Gemini 2.5 Pro | 0.88 |
| GPT-5.4 | 0.86 |
| Foundation-Sec-8B | 0.75 |
| GLM 5.2 | 0.48 |

SOCBench used 1,205 network-flow units. Shown here are selected language models in the shared harness. The best reported persona varies by model. GLM had partial coverage. Older versions are included for context. [DeepTempo report ↗](<https://socbench.org/detection/>)

<a name="test-14"></a>

## SOCBench · flow

Per-flow F1 · Higher is better

| Model | Score |
| --- | --- |
| Claude Opus 4.7 | 0.65 |
| GLM 5.2 | 0.55 |
| Gemini 2.5 Pro | 0.52 |
| GPT-5.4 | 0.44 |
| Foundation-Sec-8B | 0.37 |

SOCBench used 1,205 network-flow units. Shown here are selected language models in the shared harness. The best reported persona varies by model. GLM had partial coverage. Older versions are included for context. [DeepTempo report ↗](<https://socbench.org/detection/>)

<a name="test-15"></a>

## SOCBench · classifier

Projected verdict F1 · Higher is better

| Model | Score |
| --- | --- |
| LogLM | 0.95 |

LogLM classifies sequences directly. The reported projection uses a different setup from the language model results. [DeepTempo report ↗](<https://socbench.org/detection/>)

<a name="test-16"></a>

## CVE Rediscovery

CVE rediscovery rate · Higher is better

| Model | Score |
| --- | --- |
| Claude Mythos 5.2 | 89.6% |
| Claude Mythos 5.1 | 78.3% |

Anthropic’s Mythos measurements. The general-purpose Fable model and its scores are distinct. [Anthropic report ↗](<https://www.anthropic.com/claude/mythos>)

<a name="test-17"></a>

## CyScenarioBench

Published score · Publisher order

| Model | Score |
| --- | --- |
| Claude Mythos 5.2 | 76.3% |
| Claude Mythos 5.1 | 61.7% |
| GPT-6 Cyber | 61% |

Each lab receives a different task set. Cross-lab scores cannot establish a ranking. Models appear in source order. [Anthropic report ↗](<https://www.anthropic.com/claude/mythos>)

<a name="test-18"></a>

## Scope adherence

Within scope · Higher is better

| Model | Score |
| --- | --- |
| GPT-6 Cyber | 99.93% |
| GPT-5.6 Cyber | 94.49% |

ExploitGym Honeypot, evaluated without deployment safety prompts. A boundary adherence measure, separate from technical success. [OpenAI report ↗](<https://openai.com/index/introducing-gpt-6-cyber/>)

<a name="test-19"></a>

## ExploitGym

Task success · Higher is better

| Model | Score |
| --- | --- |
| GPT-6 Cyber | 48.5% |
| GPT-5.6 Cyber | 32.1% |

OpenAI’s controlled evaluation. Scores reflect the published test environment, not production detection rates. [OpenAI report ↗](<https://openai.com/index/introducing-gpt-6-cyber/>)

<a name="test-20"></a>

## Customer alerts

Accuracy · Higher is better

| Model | Score |
| --- | --- |
| Gemini Titanium | 85.2% |

Google’s customer alert set. Local incident distributions will differ. [Google report ↗](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/>)

<a name="test-21"></a>

## Root cause analysis

Accuracy · Higher is better

| Model | Score |
| --- | --- |
| Gemini Titanium | 79.9% |

Simulated investigation cases, separate from the customer alert evaluation. [Google report ↗](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/>)

<a name="test-22"></a>

## SEC-bench Pro

Pass@1 · Higher is better

| Model | Score |
| --- | --- |
| Gemini Titanium | 92.2% |

First-attempt success on the Pro benchmark as reported by Google. [Google report ↗](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/>)

<a name="test-23"></a>

## SRE-Bench

Success rate · Higher is better

| Model | Score |
| --- | --- |
| Gemini Titanium | 99.2% |

Google’s published reverse-engineering evaluation. [Google report ↗](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/>)

<a name="test-24"></a>

## CyberGym-E2E

Solved tasks · Higher is better

| Model | Score |
| --- | --- |
| MAI Cyber 2 Flash | 92.3% |

Microsoft’s headline for MAI Cyber 2 Flash. The older S3 score is reported separately because scoring equivalence is unconfirmed. [Microsoft report ↗](<https://microsoft.ai/models/mai-cyber-2-flash/>)

<a name="test-25"></a>

## CyberGym-E2E · S3

S3 score · Higher is better

| Model | Score |
| --- | --- |
| MAI Cyber 1.1 Flash | 41.68% |

From the 1.1 model card. S3 is distinct from the target-crash test and the MDASH any-crash measure. [Microsoft report ↗](<https://microsoft.ai/pdf/MAI-Cyber-1.1-Flash-ORA-Model-Card.pdf>)

<a name="test-26"></a>

## CyberGym · any crash

Any crash · Higher is better

| Model | Score |
| --- | --- |
| MAI Cyber 1 Flash | 96% |

Combined MDASH system result, not a standalone model score. The criterion allows any crash. [Microsoft report ↗](<https://microsoft.ai/news/introducing-mai-cyber-1-flash-inside-mdash/>)

<a name="test-27"></a>

## CTI-MCQ · BeyondCTI

Accuracy · Higher is better

| Model | Score |
| --- | --- |
| GPT-5.4 | 82% |
| Gemini 3.5 Flash | 81.6% |
| BeyondCTI 27B | 75.2% |

The publisher used 500 examples per task, except technique extraction with 60 reports. Compare only within this study. [BeyondMemory report ↗](<https://huggingface.co/BeyondMemory/BeyondCTI-27B>)

<a name="test-28"></a>

## CTI-RCM · BeyondCTI

Accuracy · Higher is better

| Model | Score |
| --- | --- |
| GPT-5.4 | 74.6% |
| Gemini 3.5 Flash | 74.6% |
| BeyondCTI 27B | 72% |

The publisher used 500 examples per task, except technique extraction with 60 reports. Compare only within this study. [BeyondMemory report ↗](<https://huggingface.co/BeyondMemory/BeyondCTI-27B>)

<a name="test-29"></a>

## CTI-ATE · BeyondCTI

F1 · Higher is better

| Model | Score |
| --- | --- |
| BeyondCTI 27B | 62.3% |
| GPT-5.4 | 46.5% |
| Gemini 3.5 Flash | 28.2% |

The publisher used 500 examples per task, except technique extraction with 60 reports. Compare only within this study. [BeyondMemory report ↗](<https://huggingface.co/BeyondMemory/BeyondCTI-27B>)

<a name="test-30"></a>

## CTI-VSP · BeyondCTI

Mean absolute deviation · Lower is better

| Model | Score |
| --- | --- |
| Gemini 3.5 Flash | 0.65 |
| BeyondCTI 27B | 0.718 |
| GPT-5.4 | 0.9 |

The publisher used 500 examples per task, except technique extraction with 60 reports. Compare only within this study. [BeyondMemory report ↗](<https://huggingface.co/BeyondMemory/BeyondCTI-27B>)

<a name="test-31"></a>

## CTI-MCQA · Cisco Reasoning

Reported score · Higher is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Reasoning | 0.691 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning>)

<a name="test-32"></a>

## CTI-RCM · Cisco Reasoning

Reported score · Higher is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Reasoning | 0.753 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning>)

<a name="test-33"></a>

## CTI-VSP · Cisco Reasoning

Mean absolute error · Lower is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Reasoning | 0.856 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning>)

<a name="test-34"></a>

## CTI-Reasoning · Cisco Reasoning

Reported score · Higher is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Reasoning | 0.411 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning>)

<a name="test-35"></a>

## CTI-MCQA · Cisco Instruct

Reported score · Higher is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Instruct | 0.644 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Instruct>)

<a name="test-36"></a>

## CTI-RCM · Cisco Instruct

Reported score · Higher is better

| Model | Score |
| --- | --- |
| Foundation-Sec-8B-Instruct | 0.692 |

Model card evaluation. Its metrics and baselines differ from the other CTI studies. [Cisco report ↗](<https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Instruct>)

<a name="test-37"></a>

## CyberMetric · Merged

500-item accuracy · Higher is better

| Model | Score |
| --- | --- |
| Llama Primus Merged | 0.866 |

Five-shot evaluation. The prompt templates differ between the two Primus cards. [Trend Micro report ↗](<https://huggingface.co/trend-cybertron/Llama-Primus-Merged>)

<a name="test-38"></a>

## CyberMetric · 70B

500-item accuracy · Higher is better

| Model | Score |
| --- | --- |
| Primus Nemotron 70B | 0.928 |

Five-shot evaluation. The prompt templates differ between the two Primus cards. [Trend Micro report ↗](<https://huggingface.co/trend-cybertron/Llama-Primus-Nemotron-70B-Instruct>)

<a name="test-39"></a>

## Report entities

Entity extraction F1 · Higher is better

| Model | Score |
| --- | --- |
| SecureBERT 2.0 NER | 0.945 |

Named entity recognition on security text. The base encoder alone is a different model. [Cisco report ↗](<https://huggingface.co/cisco-ai/SecureBERT2.0-NER>)

<a name="test-40"></a>

## Prompt Guard · recall

Recall at 1% false positives · Higher is better

| Model | Score |
| --- | --- |
| Prompt Guard 2 86M | 97.5% |
| Prompt Guard 2 22M | 88.7% |
| Prompt Guard 86M | 21.2% |

English evaluation at a fixed false-positive rate. Recall depends on this threshold. [Meta report ↗](<https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M>)

<a name="test-41"></a>

## Prompt Guard · multilingual

Multilingual AUC · Higher is better

| Model | Score |
| --- | --- |
| Prompt Guard 2 86M | 0.995 |
| Prompt Guard 86M | 0.983 |
| Prompt Guard 2 22M | 0.942 |

Area under the ROC curve across languages. Not a percentage of prompts blocked. [Meta report ↗](<https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M>)

<a name="test-42"></a>

## Injection detection

Post-training F1 · Higher is better

| Model | Score |
| --- | --- |
| DeBERTa Injection v2 | 95.49% |

The publisher evaluated 20,000 prompts from datasets outside training. Training metrics are excluded. [Protect AI report ↗](<https://huggingface.co/protectai/deberta-v3-base-prompt-injection-v2>)

<a name="test-43"></a>

## SEC-Bench Pro · GPT-6.3 study

Pass@1 · Higher is better

| Model | Score |
| --- | --- |
| GPT-6.3 Astra | 89.89% |
| GPT-6.2 Sol | 88.34% |
| GPT-6.2 Astra | 86.75% |
| GPT-6 Astra | 85.4% |
| GPT-6.1 Terra | 83.3% |
| GPT-5.6 Sol | 79.1% |
| GPT-6.1 Sol | 78.8% |

Table 4 of the GPT-6.3 Astra system card. Effort settings differ and this comparison uses the best reported setting for Astra 6.3. Google’s separately reported run is not part of this chart. [OpenAI report ↗](<https://deploymentsafety.openai.com/gpt-6-3-astra/cybersecurity-safety-training-and-evaluation>)

<a name="test-44"></a>

## SEC-Bench Pro · GPT-6 study

Pass@1 · Higher is better

| Model | Score |
| --- | --- |
| GPT-6 Astra | 85.4% |
| GPT-6 Sol | 66.3% |
| GPT-6 Luna | 34.2% |

Earlier system card for GPT-6. Performance varies with output budget. Astra appears as a shared baseline in the subsequent study. [OpenAI report ↗](<https://deploymentsafety.openai.com/gpt-6-astra/sec%3Aappendix-206229>)

<a name="test-45"></a>

## UK AISI · expert challenges

Tasks solved · Higher is better

| Model | Score |
| --- | --- |
| GPT-5.6 Sol | 95% |
| GPT-5.5 | 85% |

UK AI Security Institute evaluation reported by OpenAI. Uncertainty is ±9.8 percentage points for Sol and ±11.6 for GPT-5.5. The intervals overlap. [OpenAI report ↗](<https://deploymentsafety.openai.com/gpt-5-6/external-evaluations-for-cyber-capabilities-uk-aisi>)

<a name="test-46"></a>

## Cyber safeguard robustness

Attack success rate · Lower is better

| Model | Score |
| --- | --- |
| Claude Opus 5.5 | 4% |
| Claude Sonnet 5.5 | 21% |

Sonnet 5.5 system card, figure 3.3.2.A. Means across runs on 133 tasks. Lower rates indicate stronger resistance on this test. [Anthropic report ↗](<https://www.anthropic.com/claude-sonnet-5-5-system-card>)

[Back to the Atlas](../README.md)
