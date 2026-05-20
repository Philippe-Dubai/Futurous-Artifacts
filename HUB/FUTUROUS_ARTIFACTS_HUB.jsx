import React, { useState } from 'react';
import { Copy, Download, GitBranch, Calendar, Eye, Code, Lock, CheckCircle } from 'lucide-react';

export default function FuturousArtifactsHub() {
  const [activeTab, setActiveTab] = useState('library');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [expandedVersion, setExpandedVersion] = useState(null);

  const futurousGold = '#C4A574';
  const futurousBlack = '#1a1a1a';
  const lightGrey = '#f5f5f5';
  const darkGrey = '#4a4a4a';
  const accentRed = '#d94a38';

  // SVG Logo Futurous
  const FuturousLogo = ({ size = 60 }) => (
    <svg width={size} height={size * 0.8} viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      {/* Waves */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <path
          key={`wave-${i}`}
          d={`M ${10 + i * 18} 70 Q ${18 + i * 18} 60 ${26 + i * 18} 70`}
          stroke={futurousGold}
          strokeWidth="2"
          fill="none"
        />
      ))}
      {/* Human figure in motion */}
      <g>
        {/* Head */}
        <circle cx="60" cy="25" r="8" fill={futurousGold} />
        {/* Body */}
        <line x1="60" y1="33" x2="60" y2="50" stroke={futurousGold} strokeWidth="2" />
        {/* Arm stretched */}
        <line x1="60" y1="38" x2="80" y2="30" stroke={futurousGold} strokeWidth="2" />
        {/* Other arm */}
        <line x1="60" y1="38" x2="45" y2="32" stroke={futurousGold} strokeWidth="2" />
        {/* Leg */}
        <line x1="60" y1="50" x2="50" y2="65" stroke={futurousGold} strokeWidth="2" />
        <line x1="60" y1="50" x2="70" y2="65" stroke={futurousGold} strokeWidth="2" />
      </g>
    </svg>
  );

  // Template Library Structure
  const templates = [
    {
      id: 'prospective-analysis',
      name: 'Analyse Prospective Structurée',
      shortname: 'Prospective',
      category: 'Analyses Prospectives',
      icon: '🔮',
      description: 'Framework complet pour analyses futures : tendances, scénarios, impacts structurés via la pyramide de Minto.',
      features: ['Action Titles', 'Scénarios multi-horizons', 'Matrice d\'impacts', 'Levers de transition'],
      complexity: 'Avancé',
      useCase: 'Strategic foresight, disruption analysis, scenario planning',
      dataToInk: 'Optimisé',
      versions: [
        { version: '2.1', date: '2026-05-20', status: 'stable', changes: 'Ajout levers de transition, improved data viz' },
        { version: '2.0', date: '2026-05-10', status: 'stable', changes: 'Restructure complète Minto + Action Titles' },
        { version: '1.5', date: '2026-04-15', status: 'archived', changes: 'Initial release' }
      ],
      codeSize: '12.4 KB',
      componentsCount: 8,
      dataPoints: '15-20 par template',
      estimatedTime: '2-3 jours'
    },
    {
      id: 'complexity-dashboard',
      name: 'Dashboard Complexité Parties Prenantes',
      shortname: 'Complexity Dashboard',
      category: 'Dashboards & Mapping',
      icon: '🎯',
      description: 'Cartographie interactive multi-niveaux : réseau d\'acteurs, matrice pouvoir-intérêt, points de tension.',
      features: ['Réseau acteurs SVG', 'Matrice Pouvoir-Intérêt', 'Tensions détaillées', 'Engagement stratégique'],
      complexity: 'Avancé',
      useCase: 'Stakeholder mapping, ecosystem complexity, governance design',
      dataToInk: 'Optimisé (zero decoration)',
      versions: [
        { version: '1.2', date: '2026-05-20', status: 'stable', changes: 'Interactive nodes, tension highlighting' },
        { version: '1.0', date: '2026-04-20', status: 'stable', changes: 'Initial release avec 11 acteurs' }
      ],
      codeSize: '18.7 KB',
      componentsCount: 6,
      dataPoints: '11 acteurs + 5 tensions',
      estimatedTime: '3-4 jours'
    },
    {
      id: 'tech-socio-ethical',
      name: 'Grille Tech-Socio-Éthique',
      shortname: 'TSE Framework',
      category: 'Frameworks Systémiques',
      icon: '⚙️',
      description: 'Analyse holistique d\'une disruption selon les trois piliers Futurous : Technologie, Sociologie, Éthique/Régulation.',
      features: ['3 piliers', 'Impacts croisés', 'Risk assessment', 'Governance pathways'],
      complexity: 'Avancé',
      useCase: 'Technology assessment, regulation review, holistic analysis',
      dataToInk: 'Épuré',
      versions: [
        { version: '1.0', date: '2026-05-15', status: 'beta', changes: 'Framework initial, needs field testing' }
      ],
      codeSize: '14.2 KB',
      componentsCount: 5,
      dataPoints: '9 quadrants d\'analyse',
      estimatedTime: 'En développement'
    },
    {
      id: 'legacy-framework',
      name: 'Legacy Impact Framework',
      shortname: 'Legacy Framework',
      category: 'Mega-Events',
      icon: '🏛️',
      description: 'Analyse rétrospective/prospective : Logic (objectifs), Legacy (héritage durable), Liability (risques). IOC Transfer of Knowledge.',
      features: ['3L framework', 'Timeline prospective', 'Stakeholder outcomes', 'Metrics intégrées'],
      complexity: 'Moyen',
      useCase: 'Mega-event planning, legacy strategy, IOC frameworks',
      dataToInk: 'Strict',
      versions: [
        { version: '1.0', date: '2026-06-01', status: 'roadmap', changes: 'À créer — priorité: Belgrade 2027' }
      ],
      codeSize: 'En développement',
      componentsCount: '7 (estimé)',
      dataPoints: '12-15 domaines d\'impact',
      estimatedTime: '2-3 jours'
    }
  ];

  const designStandards = {
    typography: {
      primary: 'Calibri',
      fallback: '-apple-system, BlinkMacSystemFont, sans-serif',
      sizes: {
        'h1': '28-32px',
        'h2': '18-20px',
        'h3': '14-16px',
        'body': '12-13px',
        'caption': '10-11px'
      }
    },
    colors: {
      gold: '#C4A574',
      black: '#1a1a1a',
      lightGrey: '#f5f5f5',
      darkGrey: '#4a4a4a',
      accent: '#d94a38'
    },
    principles: [
      { name: 'Action Titles', description: 'Titres comme conclusions, jamais descriptifs' },
      { name: 'Pyramide Minto', description: 'Conclusion → Arguments → Données' },
      { name: 'Data-to-Ink Ratio', description: 'Zero pixels inutiles, design épuré' },
      { name: 'Palette 3 Rôles', description: 'Couleur dominante (80%) + neutre + accent laser' },
      { name: 'Marges Respirantes', description: '40px minimum, espaces blancs intentionnels' },
      { name: 'Tableaux Épurés', description: 'Lignes horizontales fines, pas de lignes verticales' }
    ]
  };

  const CopyButton = ({ code, label = 'Copier le code' }) => {
    const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    };
    return (
      <button
        onClick={handleCopy}
        style={{
          padding: '10px 16px',
          backgroundColor: copiedCode ? '#2ecc71' : futurousGold,
          color: '#ffffff',
          border: 'none',
          fontWeight: '600',
          fontSize: '12px',
          cursor: 'pointer',
          borderRadius: '3px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <Copy size={14} />
        {copiedCode ? 'Copié!' : label}
      </button>
    );
  };

  return (
    <div style={{
      fontFamily: 'Calibri, -apple-system, BlinkMacSystemFont, sans-serif',
      backgroundColor: '#ffffff',
      color: futurousBlack,
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: lightGrey,
        padding: '40px',
        borderBottom: `2px solid ${futurousGold}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <FuturousLogo size={80} />
            <div>
              <h1 style={{
                fontSize: '32px',
                fontWeight: 'bold',
                margin: '0 0 4px 0',
                letterSpacing: '-0.5px'
              }}>
                FUTUROUS ARTIFACTS HUB
              </h1>
              <p style={{
                fontSize: '13px',
                color: darkGrey,
                margin: 0,
                fontStyle: 'italic'
              }}>
                Central repository for strategic templates & design standards
              </p>
            </div>
          </div>
        </div>
        <div style={{
          textAlign: 'right',
          fontSize: '11px',
          color: darkGrey
        }}>
          <div style={{ fontWeight: '600', marginBottom: '4px' }}>Version 1.0</div>
          <div>Stable | Mai 2026</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        display: 'flex',
        gap: '0',
        padding: '20px 40px',
        borderBottom: `1px solid #e0e0e0`,
        backgroundColor: lightGrey
      }}>
        {['library', 'standards', 'versioning'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === tab ? '#ffffff' : 'transparent',
              color: activeTab === tab ? futurousBlack : darkGrey,
              border: 'none',
              fontWeight: activeTab === tab ? '600' : '500',
              fontSize: '13px',
              cursor: 'pointer',
              borderBottom: activeTab === tab ? `3px solid ${futurousGold}` : 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
          >
            {tab === 'library' && '📚 Library'}
            {tab === 'standards' && '🎨 Design Standards'}
            {tab === 'versioning' && '📋 Versioning'}
          </button>
        ))}
      </div>

      <div style={{ padding: '40px' }}>
        {/* LIBRARY TAB */}
        {activeTab === 'library' && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              marginBottom: '40px'
            }}>
              {templates.map(template => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  style={{
                    padding: '20px',
                    backgroundColor: selectedTemplate?.id === template.id ? lightGrey : '#ffffff',
                    border: `1px solid ${selectedTemplate?.id === template.id ? futurousGold : '#e0e0e0'}`,
                    borderLeft: `4px solid ${selectedTemplate?.id === template.id ? futurousGold : lightGrey}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    borderRadius: '3px'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '12px'
                  }}>
                    <span style={{ fontSize: '24px' }}>{template.icon}</span>
                    <div>
                      <h3 style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        margin: '0 0 2px 0'
                      }}>
                        {template.shortname}
                      </h3>
                      <span style={{
                        fontSize: '10px',
                        color: darkGrey,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {template.category}
                      </span>
                    </div>
                  </div>

                  <p style={{
                    fontSize: '12px',
                    color: darkGrey,
                    margin: '12px 0',
                    lineHeight: '1.5'
                  }}>
                    {template.description}
                  </p>

                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    marginBottom: '12px'
                  }}>
                    {template.features.slice(0, 2).map((feature, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '10px',
                          backgroundColor: lightGrey,
                          color: darkGrey,
                          padding: '3px 8px',
                          borderRadius: '2px',
                          textTransform: 'capitalize'
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '11px',
                    color: darkGrey,
                    paddingTop: '12px',
                    borderTop: '1px solid #e0e0e0'
                  }}>
                    <span>
                      <strong>{template.codeSize}</strong>
                    </span>
                    <span style={{
                      backgroundColor: template.versions[0].status === 'stable' ? '#2ecc71' : '#f39c12',
                      color: '#ffffff',
                      padding: '2px 8px',
                      borderRadius: '3px',
                      fontWeight: '600',
                      fontSize: '10px',
                      textTransform: 'uppercase'
                    }}>
                      {template.versions[0].status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Template View */}
            {selectedTemplate && (
              <div style={{
                padding: '30px',
                backgroundColor: lightGrey,
                border: `2px solid ${futurousGold}`,
                borderRadius: '4px'
              }}>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  style={{
                    float: 'right',
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    color: darkGrey
                  }}
                >
                  ✕
                </button>

                <h2 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  margin: '0 0 20px 0',
                  color: futurousBlack
                }}>
                  {selectedTemplate.name}
                </h2>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '20px',
                  marginBottom: '30px'
                }}>
                  <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '3px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '600', color: darkGrey, marginBottom: '6px', textTransform: 'uppercase' }}>Use Case</div>
                    <p style={{ fontSize: '12px', margin: 0, lineHeight: '1.6' }}>{selectedTemplate.useCase}</p>
                  </div>
                  <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '3px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '600', color: darkGrey, marginBottom: '6px', textTransform: 'uppercase' }}>Complexité</div>
                    <p style={{ fontSize: '12px', margin: 0 }}><strong>{selectedTemplate.complexity}</strong></p>
                  </div>
                  <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '3px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '600', color: darkGrey, marginBottom: '6px', textTransform: 'uppercase' }}>Data Points</div>
                    <p style={{ fontSize: '12px', margin: 0 }}>{selectedTemplate.dataPoints}</p>
                  </div>
                  <div style={{ backgroundColor: '#ffffff', padding: '16px', borderRadius: '3px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '600', color: darkGrey, marginBottom: '6px', textTransform: 'uppercase' }}>Temps Estimation</div>
                    <p style={{ fontSize: '12px', margin: 0 }}>{selectedTemplate.estimatedTime}</p>
                  </div>
                </div>

                <div style={{ marginBottom: '30px' }}>
                  <h3 style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    margin: '0 0 12px 0',
                    color: futurousBlack
                  }}>
                    Caractéristiques
                  </h3>
                  <ul style={{
                    fontSize: '12px',
                    color: darkGrey,
                    margin: 0,
                    paddingLeft: '20px',
                    lineHeight: '1.8'
                  }}>
                    {selectedTemplate.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div style={{
                  padding: '16px',
                  backgroundColor: '#ffffff',
                  borderLeft: `4px solid ${futurousGold}`,
                  marginBottom: '24px'
                }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: darkGrey, marginBottom: '8px', textTransform: 'uppercase' }}>Code Snippet</div>
                  <code style={{
                    fontSize: '11px',
                    color: darkGrey,
                    fontFamily: 'monospace',
                    display: 'block',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '150px',
                    overflowY: 'auto',
                    lineHeight: '1.4'
                  }}>
                    {`// Import template
import ${selectedTemplate.shortname.replace(/\s/g, '')} from '@futurous/artifacts/${selectedTemplate.id}'

// Use in your application
<${selectedTemplate.shortname.replace(/\s/g, '')} 
  data={yourData}
  theme="futurous"
  palette="gold-white-grey"
/>

// Customization
const theme = {
  primary: '#C4A574',   // Futurous Gold
  secondary: '#1a1a1a', // Futurous Black
  accent: '#d94a38'     // Accent Red
}`}
                  </code>
                </div>

                <CopyButton code={`Template: ${selectedTemplate.name}\nID: ${selectedTemplate.id}\nSize: ${selectedTemplate.codeSize}\nStatus: ${selectedTemplate.versions[0].status}`} />
              </div>
            )}
          </div>
        )}

        {/* STANDARDS TAB */}
        {activeTab === 'standards' && (
          <div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              margin: '0 0 30px 0',
              color: futurousBlack,
              borderBottom: `2px solid ${futurousGold}`,
              paddingBottom: '16px'
            }}>
              Design Standards — BCG/McKinsey Principles
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '24px',
              marginBottom: '40px'
            }}>
              {/* Typography */}
              <div style={{
                padding: '24px',
                backgroundColor: lightGrey,
                border: `1px solid #e0e0e0`,
                borderLeft: `4px solid ${futurousGold}`
              }}>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  margin: '0 0 16px 0',
                  color: futurousBlack
                }}>
                  📝 Typography
                </h3>
                <div style={{ fontSize: '12px', color: darkGrey, lineHeight: '1.8' }}>
                  <p><strong>Primary Font:</strong> {designStandards.typography.primary}</p>
                  <p><strong>Fallback:</strong> {designStandards.typography.fallback}</p>
                  <div style={{ marginTop: '12px' }}>
                    <strong>Scale:</strong>
                    <ul style={{ margin: '8px 0 0 0', paddingLeft: '16px' }}>
                      {Object.entries(designStandards.typography.sizes).map(([key, size]) => (
                        <li key={key}>{key}: {size}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Color Palette */}
              <div style={{
                padding: '24px',
                backgroundColor: lightGrey,
                border: `1px solid #e0e0e0`,
                borderLeft: `4px solid ${futurousGold}`
              }}>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  margin: '0 0 16px 0',
                  color: futurousBlack
                }}>
                  🎨 Color Palette
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {Object.entries(designStandards.colors).map(([name, color]) => (
                    <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: color,
                        border: `1px solid #ddd`,
                        borderRadius: '3px'
                      }} />
                      <div style={{ fontSize: '11px' }}>
                        <div style={{ fontWeight: '600', color: futurousBlack }}>{name}</div>
                        <div style={{ color: darkGrey, fontFamily: 'monospace' }}>{color}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Principles */}
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              margin: '0 0 16px 0',
              color: futurousBlack
            }}>
              ✅ Core Design Principles
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '12px'
            }}>
              {designStandards.principles.map((principle, idx) => (
                <div key={idx} style={{
                  padding: '16px',
                  backgroundColor: lightGrey,
                  border: `1px solid #e0e0e0`,
                  borderLeft: `4px solid ${futurousGold}`,
                  borderRadius: '3px'
                }}>
                  <h4 style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    margin: '0 0 6px 0',
                    color: futurousBlack,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <CheckCircle size={16} color={futurousGold} />
                    {principle.name}
                  </h4>
                  <p style={{
                    fontSize: '12px',
                    color: darkGrey,
                    margin: 0
                  }}>
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VERSIONING TAB */}
        {activeTab === 'versioning' && (
          <div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              margin: '0 0 30px 0',
              color: futurousBlack,
              borderBottom: `2px solid ${futurousGold}`,
              paddingBottom: '16px'
            }}>
              Release History & Versioning
            </h2>

            {templates.map(template => (
              <div key={template.id} style={{ marginBottom: '30px' }}>
                <button
                  onClick={() => setExpandedVersion(expandedVersion === template.id ? null : template.id)}
                  style={{
                    width: '100%',
                    padding: '16px',
                    backgroundColor: expandedVersion === template.id ? lightGrey : '#ffffff',
                    border: `1px solid ${expandedVersion === template.id ? futurousGold : '#e0e0e0'}`,
                    borderLeft: `4px solid ${futurousGold}`,
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'inherit',
                    borderRadius: '3px'
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: futurousBlack,
                      marginBottom: '4px'
                    }}>
                      {template.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: darkGrey
                    }}>
                      Latest: v{template.versions[0].version} ({template.versions[0].date})
                    </div>
                  </div>
                  <span style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: futurousGold
                  }}>
                    {expandedVersion === template.id ? '▼' : '▶'}
                  </span>
                </button>

                {expandedVersion === template.id && (
                  <div style={{
                    backgroundColor: lightGrey,
                    padding: '20px',
                    borderLeft: `4px solid ${futurousGold}`,
                    borderRight: '1px solid #e0e0e0',
                    borderBottom: '1px solid #e0e0e0'
                  }}>
                    {template.versions.map((ver, idx) => (
                      <div key={idx} style={{
                        marginBottom: idx < template.versions.length - 1 ? '20px' : 0,
                        paddingBottom: idx < template.versions.length - 1 ? '20px' : 0,
                        borderBottom: idx < template.versions.length - 1 ? '1px solid #ddd' : 'none'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px'
                        }}>
                          <div style={{
                            fontSize: '13px',
                            fontWeight: '600',
                            color: futurousBlack
                          }}>
                            v{ver.version}
                          </div>
                          <div style={{
                            display: 'flex',
                            gap: '8px',
                            alignItems: 'center'
                          }}>
                            <span style={{
                              fontSize: '11px',
                              color: darkGrey
                            }}>
                              {ver.date}
                            </span>
                            <span style={{
                              fontSize: '10px',
                              fontWeight: '600',
                              backgroundColor: ver.status === 'stable' ? '#2ecc71' : ver.status === 'beta' ? '#f39c12' : '#aaa',
                              color: '#ffffff',
                              padding: '2px 8px',
                              borderRadius: '3px',
                              textTransform: 'uppercase'
                            }}>
                              {ver.status}
                            </span>
                          </div>
                        </div>
                        <p style={{
                          fontSize: '12px',
                          color: darkGrey,
                          margin: 0
                        }}>
                          {ver.changes}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Roadmap */}
            <div style={{
              padding: '24px',
              backgroundColor: lightGrey,
              border: `1px solid #e0e0e0`,
              borderLeft: `4px solid ${accentRed}`,
              borderRadius: '3px',
              marginTop: '30px'
            }}>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '600',
                margin: '0 0 12px 0',
                color: futurousBlack
              }}>
                🚀 Roadmap 2026
              </h3>
              <ul style={{
                fontSize: '12px',
                color: darkGrey,
                margin: 0,
                paddingLeft: '20px',
                lineHeight: '1.8'
              }}>
                <li><strong>Q2 2026:</strong> Release Legacy Framework (mega-events)</li>
                <li><strong>Q3 2026:</strong> Tech-Socio-Ethical framework field testing</li>
                <li><strong>Q4 2026:</strong> Integration with Futurous Academy curriculum</li>
                <li><strong>2027:</strong> Open-source release + public GitHub repository</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        backgroundColor: lightGrey,
        padding: '20px 40px',
        borderTop: `1px solid #e0e0e0`,
        fontSize: '11px',
        color: darkGrey,
        textAlign: 'center'
      }}>
        Futurous Artifacts Hub v1.0 | Standards compliant with BCG/McKinsey design principles | Maintained by Futurous Academy
      </div>
    </div>
  );
}