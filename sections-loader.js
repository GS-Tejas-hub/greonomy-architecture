/* =====================================================
   GREONOMY - SECTION LOADER
   Dynamically loads additional HTML sections into the page
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // Sections to load (in order)
    const sectionsToLoad = [
        { id: 'flowchart-container', file: 'sections/flowchart.html' },
        { id: 'user-journey-container', file: 'sections/user-journey.html' },
        { id: 'material-detail-container', file: 'sections/material-detail.html' },
        { id: 'implementation-container', file: 'sections/implementation.html' }
    ];

    // Find the API section (we'll insert new sections before it)
    const apiSection = document.getElementById('api');
    const mainContainer = document.querySelector('.main-container');

    // Load each section
    sectionsToLoad.forEach((section, index) => {
        fetch(section.file)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(html => {
                // Create container for the section
                const container = document.createElement('div');
                container.id = section.id;
                container.innerHTML = html;

                // Insert before API section
                if (apiSection) {
                    mainContainer.insertBefore(container, apiSection);
                } else {
                    mainContainer.appendChild(container);
                }

                // Add flow connector after each section (except the last one before API)
                if (index < sectionsToLoad.length - 1) {
                    const connector = document.createElement('div');
                    connector.className = 'flow-connector loaded';
                    connector.innerHTML = `
                        <div class="connector-line"></div>
                        <div class="connector-arrow">▼</div>
                    `;
                    container.appendChild(connector);
                }

                console.log(`✅ Loaded: ${section.file}`);
            })
            .catch(error => {
                console.warn(`⚠️ Could not load ${section.file}: ${error.message}`);
                console.log('📝 Note: Sections will load when served via a web server (not file://)');
            });
    });

    // Add animation observer for newly loaded content
    setTimeout(() => {
        const newSections = document.querySelectorAll('#flowchart-container .architecture-section, #user-journey-container .architecture-section, #material-detail-container .architecture-section');

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        newSections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.8s ease-out';
            observer.observe(section);
        });
    }, 500);
});

// Alternative: If fetch doesn't work (file:// protocol), inject inline
function injectSectionsInline() {
    const apiSection = document.getElementById('api');
    const mainContainer = document.querySelector('.main-container');

    if (!apiSection || !mainContainer) return;

    // Flowchart Section HTML (inline fallback)
    const flowchartHTML = `
    <section class="architecture-section" id="visual-flowchart">
        <div class="section-header">
            <div class="section-number">10</div>
            <h2>🔀 Complete System Flowchart</h2>
            <p>Visual representation of data flow through the Greonomy platform</p>
        </div>
        <div class="flowchart-container">
            <div class="flow-row">
                <div class="flow-node user-node">
                    <div class="node-icon">👤</div>
                    <div class="node-label">USER</div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row triple">
                <div class="flow-node input-node">
                    <div class="node-icon">📐</div>
                    <div class="node-label">CAD Upload</div>
                    <div class="node-formats">STEP/IGES/STL</div>
                </div>
                <div class="flow-node input-node">
                    <div class="node-icon">🔍</div>
                    <div class="node-label">Material Search</div>
                    <div class="node-formats">Code/UUID</div>
                </div>
                <div class="flow-node input-node">
                    <div class="node-icon">💬</div>
                    <div class="node-label">NLP Query</div>
                    <div class="node-formats">Natural Language</div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row">
                <div class="flow-node ai-node large">
                    <div class="node-header">
                        <span class="pulse-dot"></span>
                        <span>AI INTAKE LAYER</span>
                    </div>
                    <div class="node-processes">
                        <span>CAD Parser</span>
                        <span>NLP Matcher</span>
                        <span>Confidence Scorer</span>
                    </div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row double">
                <div class="flow-node registry-node">
                    <div class="node-icon">📦</div>
                    <div class="node-label">Material Registry</div>
                    <div class="node-sub">50K+ Materials</div>
                </div>
                <div class="flow-node governance-node">
                    <div class="node-icon">🔐</div>
                    <div class="node-label">Governance Queue</div>
                    <div class="node-sub">Admin Approval</div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row">
                <div class="flow-node intel-hub-node extra-large">
                    <div class="node-header">
                        <span>🌍 SUSTAINABILITY INTELLIGENCE HUB</span>
                    </div>
                    <div class="hub-grid">
                        <div class="hub-item green">LCA Engine</div>
                        <div class="hub-item blue">Impact Analyzer</div>
                        <div class="hub-item purple">Alternatives</div>
                        <div class="hub-item teal">Circularity</div>
                        <div class="hub-item orange">Optimizer</div>
                        <div class="hub-item red">Compliance</div>
                    </div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row">
                <div class="flow-node simulation-node">
                    <div class="node-icon">🎮</div>
                    <div class="node-label">What-If Simulation</div>
                    <div class="node-sub">Test scenarios</div>
                </div>
            </div>
            <div class="flow-arrow-down">
                <div class="arrow-stem"></div>
                <div class="arrow-head">▼</div>
            </div>
            <div class="flow-row quad">
                <div class="flow-node output-node">
                    <div class="node-icon">📊</div>
                    <div class="node-label">Dashboard</div>
                </div>
                <div class="flow-node output-node">
                    <div class="node-icon">📄</div>
                    <div class="node-label">PDF</div>
                </div>
                <div class="flow-node output-node">
                    <div class="node-icon">{ }</div>
                    <div class="node-label">API</div>
                </div>
                <div class="flow-node output-node">
                    <div class="node-icon">🔗</div>
                    <div class="node-label">PLM</div>
                </div>
            </div>
        </div>
    </section>
    `;

    // Insert inline content
    const flowchartContainer = document.createElement('div');
    flowchartContainer.id = 'flowchart-container';
    flowchartContainer.innerHTML = flowchartHTML;
    mainContainer.insertBefore(flowchartContainer, apiSection);
}

// Check if sections loaded, if not inject inline
setTimeout(() => {
    if (!document.getElementById('visual-flowchart')) {
        console.log('📥 Loading sections inline (file:// mode)...');
        injectSectionsInline();
    }
}, 1000);
