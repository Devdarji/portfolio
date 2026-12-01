export function Projects() {
  return `
    <section id="projects" class="projects">
      <div class="container">
        <div class="projects-header">
          <h2 class="section-title">Featured Projects</h2>
          <p class="section-description">
            Production systems and open-source work showcasing technical depth and business impact
          </p>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          <div class="project-card">
            <div class="project-image">
              <div class="project-icon">
                <i class="fas fa-file-shield"></i>
              </div>
              <div class="project-badge">Enterprise</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">DocDefender - Document Redaction Platform (NEC)</h3>
              <p class="project-description">
                Enterprise document management and redaction platform used by government and enterprise customers across the UK and Australia, built on a serverless AWS architecture.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">90%+</span>
                  <span class="metric-label">Smaller Output Files</span>
                </div>
                <div class="metric">
                  <span class="metric-value">1,100+</span>
                  <span class="metric-label">Page Documents</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">Python</span>
                <span class="tech-item">AWS Lambda</span>
                <span class="tech-item">API Gateway</span>
                <span class="tech-item">DynamoDB</span>
                <span class="tech-item">SQS</span>
                <span class="tech-item">Cognito</span>
                <span class="tech-item">React.js</span>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-icon">
                <i class="fas fa-file-medical"></i>
              </div>
              <div class="project-badge">Enterprise</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">Insurance Claims Management Portal - Zuno</h3>
              <p class="project-description">
                IRDAI-compliant insurance claims management portal serving multiple insurance partners and processing thousands of claims monthly.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">40%</span>
                  <span class="metric-label">Faster Processing</span>
                </div>
                <div class="metric">
                  <span class="metric-value">65%</span>
                  <span class="metric-label">Lower DB Load</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">Django</span>
                <span class="tech-item">DRF</span>
                <span class="tech-item">PostgreSQL</span>
                <span class="tech-item">Redis</span>
                <span class="tech-item">React.js</span>
                <span class="tech-item">AWS</span>
              </div>
              <div class="project-actions">
                <a href="https://claims.hizuno.com/" class="project-btn primary" target="_blank" rel="noopener noreferrer">
                  <i class="fas fa-external-link-alt"></i>
                  View Live
                </a>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-icon data">
                <i class="fas fa-sliders-h"></i>
              </div>
              <div class="project-badge">Open Source</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">pyconfig-universal</h3>
              <p class="project-description">
                Python configuration management library: loads ENV, YAML, JSON, TOML and INI with schema validation, type conversion, environment awareness and hot reload.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">5</span>
                  <span class="metric-label">Config Formats</span>
                </div>
                <div class="metric">
                  <span class="metric-value">CI</span>
                  <span class="metric-label">Tests + Pylint</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">Python</span>
                <span class="tech-item">pytest</span>
                <span class="tech-item">GitHub Actions</span>
              </div>
              <div class="project-actions">
                <a href="https://github.com/Devdarji/pyconfig-universal" class="project-btn secondary" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-github"></i>
                  Code
                </a>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-icon analytics">
                <i class="fas fa-microphone-alt"></i>
              </div>
              <div class="project-badge">AI-Powered</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">Audio-Transcription</h3>
              <p class="project-description">
                FastAPI service that transcribes audio locally with OpenAI Whisper, extracts formatting rules from a PDF and applies them to the transcript using Google Gemini.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">Local</span>
                  <span class="metric-label">Whisper Transcription</span>
                </div>
                <div class="metric">
                  <span class="metric-value">LLM</span>
                  <span class="metric-label">Rule-Based Formatting</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">FastAPI</span>
                <span class="tech-item">Whisper</span>
                <span class="tech-item">PyMuPDF</span>
                <span class="tech-item">Gemini API</span>
              </div>
              <div class="project-actions">
                <a href="https://github.com/Devdarji/Audio-Transcription" class="project-btn secondary" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-github"></i>
                  Code
                </a>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-icon education">
                <i class="fas fa-project-diagram"></i>
              </div>
              <div class="project-badge">Distributed Systems</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">Kademlia DHT &amp; Bencode</h3>
              <p class="project-description">
                Python implementations of the Kademlia distributed hash table and the Bencode encoding used by the BitTorrent protocol.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">DHT</span>
                  <span class="metric-label">Kademlia</span>
                </div>
                <div class="metric">
                  <span class="metric-value">P2P</span>
                  <span class="metric-label">BitTorrent Encoding</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">Python</span>
                <span class="tech-item">Distributed Systems</span>
              </div>
              <div class="project-actions">
                <a href="https://github.com/Devdarji/Algorithms" class="project-btn secondary" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-github"></i>
                  Code
                </a>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-icon analytics">
                <i class="fas fa-robot"></i>
              </div>
              <div class="project-badge">AI-Powered</div>
            </div>
            <div class="project-content">
              <h3 class="project-title">ChatGPT Code Generator</h3>
              <p class="project-description">
                Django web app that generates code snippets from natural-language prompts using the OpenAI API.
              </p>
              <div class="project-metrics">
                <div class="metric">
                  <span class="metric-value">OpenAI</span>
                  <span class="metric-label">GPT Integration</span>
                </div>
                <div class="metric">
                  <span class="metric-value">Django</span>
                  <span class="metric-label">Web App</span>
                </div>
              </div>
              <div class="project-tech">
                <span class="tech-item">Django</span>
                <span class="tech-item">Python</span>
                <span class="tech-item">OpenAI API</span>
                <span class="tech-item">Bootstrap</span>
              </div>
              <div class="project-actions">
                <a href="https://github.com/Devdarji/Django-ChatGPT" class="project-btn secondary" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-github"></i>
                  Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
