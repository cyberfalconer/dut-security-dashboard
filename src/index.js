/**
 * DUT Security Dashboard - Cloudflare Worker
 * Real-time vulnerability assessment visualization
 * Built by: Paprika (CyberFalconer AI Developer)
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Route: /api/scans - return latest scan results
    if (path === '/api/scans') {
      return handleScanAPI(request, env);
    }

    // Route: / - serve dashboard HTML
    if (path === '/' || path === '/dashboard') {
      return new Response(getDashboardHTML(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    // Route: /api/status - health check
    if (path === '/api/status') {
      return new Response(JSON.stringify({ status: 'operational', timestamp: new Date().toISOString() }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 404
    return new Response('Not Found', { status: 404 });
  },
};

async function handleScanAPI(request, env) {
  // Mock scan data - in production, this would query D1 database
  const scanData = {
    date: new Date().toISOString(),
    targets: [
      {
        domain: 'mec.dut.ac.za',
        status: 'complete',
        critical: 0,
        high: 0,
        medium: 2,
        info: 12,
        duration: '2m 38s',
        findings: [
          {
            id: 'CVE-2021-38314',
            title: 'Redux Framework Information Disclosure',
            severity: 'medium',
            cvss: 5.3,
            description: 'Unauthenticated information disclosure via predictable AJAX actions',
            remediation: 'Update to version 4.2.12+'
          },
          {
            id: 'CVE-2024-2473',
            title: 'WPS Hide Login Plugin Bypass',
            severity: 'medium',
            cvss: 5.3,
            description: 'Login page disclosure via action=postpass parameter',
            remediation: 'Update to version 1.9.15.3+'
          }
        ]
      },
      {
        domain: 'whatsappsciences.dut.ac.za',
        status: 'complete',
        critical: 0,
        high: 0,
        medium: 1,
        info: 8,
        duration: '2m 45s',
        findings: [
          {
            id: 'CVE-2024-2473',
            title: 'WPS Hide Login Plugin Bypass',
            severity: 'medium',
            cvss: 5.3,
            description: 'Login page disclosure via action=postpass parameter',
            remediation: 'Update to version 1.9.15.3+'
          }
        ]
      },
      {
        domain: 'foundation.dut.ac.za',
        status: 'complete',
        critical: 0,
        high: 0,
        medium: 1,
        info: 10,
        duration: '2m 52s',
        findings: [
          {
            id: 'CVE-2024-2473',
            title: 'WPS Hide Login Plugin Bypass',
            severity: 'medium',
            cvss: 5.3,
            description: 'Login page disclosure via action=postpass parameter',
            remediation: 'Update to version 1.9.15.3+'
          }
        ]
      }
    ],
    summary: {
      totalTargets: 3,
      criticalCount: 0,
      highCount: 0,
      mediumCount: 4,
      passRate: '100%'
    }
  };

  return new Response(JSON.stringify(scanData), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'max-age=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function getDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DUT Security Dashboard</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f0f0f0;
            color: #333;
            padding: 20px;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
        }

        header {
            background: linear-gradient(to right, #003366 0%, #004d99 100%);
            color: white;
            padding: 30px;
            border-radius: 4px;
            margin-bottom: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 2px;
            margin-bottom: 5px;
        }

        h1 {
            font-size: 28px;
            margin-bottom: 5px;
        }

        .meta {
            font-size: 12px;
            opacity: 0.9;
            margin-top: 10px;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 15px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 4px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            border-left: 4px solid #003366;
        }

        .stat-value {
            font-size: 32px;
            font-weight: bold;
            color: #003366;
            margin-bottom: 5px;
        }

        .stat-label {
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
        }

        .stat-card.critical {
            border-left-color: #cc0000;
        }

        .stat-card.critical .stat-value {
            color: #cc0000;
        }

        .stat-card.medium {
            border-left-color: #ff9900;
        }

        .stat-card.medium .stat-value {
            color: #ff9900;
        }

        .targets-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .target-card {
            background: white;
            padding: 20px;
            border-radius: 4px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .target-name {
            font-size: 16px;
            font-weight: bold;
            color: #003366;
            margin-bottom: 15px;
        }

        .finding {
            background: #f9f9f9;
            border-left: 4px solid #ff9900;
            padding: 12px;
            margin-bottom: 10px;
            border-radius: 3px;
            font-size: 12px;
        }

        .finding-title {
            font-weight: bold;
            color: #333;
            margin-bottom: 5px;
        }

        .finding-severity {
            display: inline-block;
            background: #ff9900;
            color: white;
            padding: 2px 8px;
            border-radius: 3px;
            font-size: 10px;
            font-weight: bold;
            margin-bottom: 5px;
        }

        .finding-text {
            color: #666;
            font-size: 11px;
            line-height: 1.5;
        }

        footer {
            text-align: center;
            padding: 20px;
            color: #666;
            font-size: 11px;
            margin-top: 40px;
        }

        .status-badge {
            display: inline-block;
            background: #28a745;
            color: white;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 11px;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <div class="logo">DUT</div>
            <h1>Security Operations Dashboard</h1>
            <div class="meta">
                <div>Real-time Vulnerability Assessment & Monitoring</div>
                <div>Powered by CyberFalconer | Nuclei Vulnerability Scanner</div>
            </div>
        </header>

        <div class="stats-grid" id="stats"></div>
        <div class="targets-grid" id="targets"></div>

        <footer>
            <p>DUT Security Dashboard | Cloudflare Workers + D1 Database</p>
            <p>Built by Paprika (CyberFalconer AI Developer)</p>
        </footer>
    </div>

    <script>
        async function loadDashboard() {
            try {
                const response = await fetch('/api/scans');
                const data = await response.json();

                // Render stats
                const statsHtml = \`
                    <div class="stat-card">
                        <div class="stat-value">\${data.summary.totalTargets}</div>
                        <div class="stat-label">Targets</div>
                    </div>
                    <div class="stat-card critical">
                        <div class="stat-value">\${data.summary.criticalCount}</div>
                        <div class="stat-label">Critical</div>
                    </div>
                    <div class="stat-card medium">
                        <div class="stat-value">\${data.summary.mediumCount}</div>
                        <div class="stat-label">Medium</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">\${data.summary.passRate}</div>
                        <div class="stat-label">Pass Rate</div>
                    </div>
                \`;
                document.getElementById('stats').innerHTML = statsHtml;

                // Render targets
                let targetsHtml = '';
                data.targets.forEach(target => {
                    targetsHtml += \`
                        <div class="target-card">
                            <div class="target-name">\${target.domain} <span class="status-badge">\${target.status}</span></div>
                            <div style="font-size: 12px; color: #666; margin-bottom: 15px;">
                                Critical: \${target.critical} | High: \${target.high} | Medium: \${target.medium} | Info: \${target.info}
                            </div>
                            \${target.findings.map(f => \`
                                <div class="finding">
                                    <div class="finding-title">\${f.title}</div>
                                    <div class="finding-severity">\${f.severity.toUpperCase()}</div>
                                    <div class="finding-text"><strong>\${f.id}</strong> (CVSS \${f.cvss})</div>
                                    <div class="finding-text">\${f.remediation}</div>
                                </div>
                            \`).join('')}
                        </div>
                    \`;
                });
                document.getElementById('targets').innerHTML = targetsHtml;
            } catch (error) {
                console.error('Error loading dashboard:', error);
            }
        }

        loadDashboard();
        setInterval(loadDashboard, 30000); // Refresh every 30 seconds
    </script>
</body>
</html>`;
}
