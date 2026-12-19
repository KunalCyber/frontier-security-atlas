![Frontier Security Atlas. Sunrise over the Indian Ocean from the International Space Station.](docs/assets/horizon.png)

# Find the Right Cyber Model

Compare prices and benchmarks, see how to apply, and explore open-source security tools.

**[Open the Atlas ↗](https://frontiersecurityatlas.pages.dev/)** &nbsp; · &nbsp; [Download offline](https://github.com/KunalCyber/frontier-security-atlas/releases/latest/download/Frontier-Security-Atlas.html) &nbsp; · &nbsp; [Methodology](#methodology)

![61 models, 47 benchmark views, 17 program guides and 38 security tools](docs/assets/index.png)

---

<h2 align="center">Which program fits your team?</h2>

<p align="center"><strong><a href="https://frontiersecurityatlas.pages.dev/#finder">Open Program Finder ↗</a></strong></p>

![Applicant — Who is applying? Goal — What do you need? Delivery — How will you use it? Audience — Who needs the result?](docs/assets/program-finder.png)

<p align="center">Get a PDF with your options, next steps and official links.</p>

---

## Model Index

| Start here | What you can decide |
| --- | --- |
| [All 61 models](docs/models.md) | Compare capabilities, input and output prices, and the most relevant published result for each model. |
| [Benchmarks](docs/benchmarks.md) | Compare models that ran the same test. Check what the score measures and where the evidence comes from. |
| [Open weights](docs/weights.md) | Review licensing, operating costs and deployment constraints for 25 models. |
| [Saved models](https://frontiersecurityatlas.pages.dev/#saved) | Keep a shortlist in your browser. |

## Access Programs & Partnerships

Which organization applies, what work is covered and who can receive the results? Each guide explains eligibility, costs and how to contact the provider.

| What you need | Where to start |
| --- | --- |
| Investigate internal alerts | [OpenAI Daybreak Blue](docs/access.md#blue) · [Anthropic Cyber Verification](docs/access.md#cvp) · [Google DeepMind Fairwind](docs/access.md#fairwind) |
| Evaluate a specialized cyber model | [Fairwind Beacon](docs/access.md#beacon) · [Model Index](docs/models.md) |
| Deliver work to clients | [Partnerships and cloud access](docs/access.md#partnerships-and-cloud-access) |
| Commission an independent assessment | [Program Finder](https://frontiersecurityatlas.pages.dev/#finder) · Confirm written scope, reporting requirements and who can sign off. |
| Test an AI application | [Open-source and commercial options](docs/testing.md) |

**[Read all 17 guides and find official application links →](docs/access.md)**

## Security Toolkit

Open a project to review its source and maintenance history, or use the guides to compare tools by purpose.

| Area | Selected projects |
| --- | --- |
| Detection | [Sigma](https://github.com/SigmaHQ/sigma) · [Wazuh](https://github.com/wazuh/wazuh) · [Zeek](https://github.com/zeek/zeek) |
| Threat intelligence | [OpenCTI](https://github.com/OpenCTI-Platform/opencti) · [MISP](https://github.com/MISP/MISP) |
| Software security | [Trivy](https://github.com/aquasecurity/trivy) · [Cosign](https://github.com/sigstore/cosign) · [Scorecard](https://github.com/ossf/scorecard) |
| AI evaluation | [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) · [ModelBench](https://github.com/mlcommons/modelbench) |

- [Security Toolkit](docs/toolkit.md) covers defensive tools, AI evaluations and approval considerations for autonomous assessments.
- [AI security testing](docs/testing.md) compares 14 open-source options and 18 commercial offerings.
- [Abliterated models](docs/providers.md) explains changes to safeguards, pricing and review questions across six providers.

## Use it offline

[Download the standalone HTML file](https://github.com/KunalCyber/frontier-security-atlas/releases/latest/download/Frontier-Security-Atlas.html) and open it in a current browser. You can also download the [static site ZIP](https://github.com/KunalCyber/frontier-security-atlas/releases/latest/download/Frontier-Security-Atlas.zip).

No account or API key is required to browse the Atlas. External links require an internet connection. The browser creates PDF briefs and CSV exports locally. Bookmarks and theme preferences stay in browser storage. Review your answers before sharing a PDF.

## Methodology

Last updated 19 December 2026. The Atlas is an editorial snapshot. Model order reflects task fit, evidence, access and cost. A model’s highlighted score can come from a different test than the next model’s score. Use the [benchmark tables](docs/benchmarks.md) for direct comparisons.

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
| `npm test` | Catalog integrity, route references and every valid Finder combination. Requires only Node.js. |
| `npm run test:browser` | Simulated HTTPS with release headers, application destinations, state, comparisons, downloads, offline navigation, benchmark ordering and responsive layouts. |
| `npm run test:pdf` | All hosted and offline Finder results, program pairs and trios, Finder shortlists, model pairs and trios, and pinned comparable benchmark combinations. |

The browser tests read the current static files and the generated portable HTML. Rebuild the portable edition after edits. The full PDF check takes several minutes. Run `node tests/exports.cjs finder offline` for a narrower check. Tests use local files and simulate a website without visiting or submitting provider forms.

</details>

The [MIT License](LICENSE) covers the original software. The Atlas identity, Mantle artwork and editorial content are reserved. [Third-party notices](public/licenses/) cover fonts, icons and other marks.

<p align="center"><sub>Banner photograph by <a href="https://www.nasa.gov/image-article/suns-first-rays-burst-over-earths-horizon/">NASA · ISS063-E-058598</a></sub></p>

<p align="center">
  <a href="https://github.com/KunalCyber"><img src="docs/assets/github.png" alt="GitHub" width="24" height="24"></a>
  &nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/kunal-rk"><img src="docs/assets/linkedin.png" alt="LinkedIn" width="24" height="24"></a>
</p>
