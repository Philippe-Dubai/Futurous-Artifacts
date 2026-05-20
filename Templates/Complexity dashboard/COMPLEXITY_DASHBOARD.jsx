import React, { useState } from 'react';
import { Filter, ZoomIn, ZoomOut } from 'lucide-react';

export default function ComplexityDashboard() {
  const [selectedActor, setSelectedActor] = useState(null);
  const [filterMode, setFilterMode] = useState('all');
  const [zoom, setZoom] = useState(1);

  const futurousGold = '#C4A574';
  const futurousBlack = '#1a1a1a';
  const lightGrey = '#f5f5f5';
  const darkGrey = '#4a4a4a';
  
  // Actor categories and their colors
  const actorTypes = {
    'institution': { color: '#4a90e2', label: 'Institution', shape: 'square' },
    'government': { color: '#d94a38', label: 'Gouvernement', shape: 'circle' },
    'market': { color: '#2ecc71', label: 'Marché', shape: 'hexagon' },
    'civil-society': { color: '#f39c12', label: 'Société Civile', shape: 'pentagon' }
  };

  // Complex stakeholder ecosystem
  const actors = [
    {
      id: 'cio',
      name: 'Comité International Olympique',
      type: 'institution',
      x: 50, y: 20,
      power: 9,
      interest: 9,
      description: 'Gouverne les JO. Enjeu majeur: perte de contrôle sur la narration événementielle vers métaverse.',
      relationships: ['ioc-exec', 'bid-cities', 'sponsors', 'media']
    },
    {
      id: 'ioc-exec',
      name: 'Exécutif CIO (Bureau)',
      type: 'institution',
      x: 35, y: 30,
      power: 8,
      interest: 9,
      description: 'Décision tactique sur IA, NFT, data governance.',
      relationships: ['cio', 'bid-cities', 'athletes']
    },
    {
      id: 'bid-cities',
      name: 'Villes Candidates',
      type: 'government',
      x: 65, y: 40,
      power: 6,
      interest: 8,
      description: 'Coût d\'organisation explosif. Enjeu: mutualisation IA + économies.',
      relationships: ['cio', 'national-govs', 'local-tech']
    },
    {
      id: 'national-govs',
      name: 'Gouvernements Nationaux',
      type: 'government',
      x: 30, y: 55,
      power: 8,
      interest: 7,
      description: 'Régulation: moratoires IA, protection jeunesse, droit à l\'oubli.',
      relationships: ['cio', 'bid-cities', 'civil-society-orgs']
    },
    {
      id: 'sponsors',
      name: 'Sponsors Globaux',
      type: 'market',
      x: 75, y: 50,
      power: 7,
      interest: 9,
      description: 'Transition urgente: de « droits TV » à « écosystèmes data-driven ».',
      relationships: ['cio', 'media', 'tech-platform']
    },
    {
      id: 'athletes',
      name: 'Athlètes & Unions',
      type: 'civil-society',
      x: 50, y: 70,
      power: 5,
      interest: 10,
      description: 'Enjeu crucial: ownership de l\'image personnelle, compensation IA.',
      relationships: ['ioc-exec', 'agents', 'civil-society-orgs']
    },
    {
      id: 'agents',
      name: 'Agents & Managers',
      type: 'market',
      x: 60, y: 80,
      power: 6,
      interest: 9,
      description: 'Redistribution des revenus. Nouveau modèle: direct-to-fan.',
      relationships: ['athletes', 'tech-platform', 'sponsors']
    },
    {
      id: 'tech-platform',
      name: 'Plates-formes Tech (Meta, Google, etc.)',
      type: 'market',
      x: 80, y: 60,
      power: 10,
      interest: 8,
      description: 'Contrôlent distribution et données fans. Plus puissants que les ligues.',
      relationships: ['sponsors', 'media', 'national-govs', 'cio']
    },
    {
      id: 'media',
      name: 'Médias Traditionnels',
      type: 'market',
      x: 65, y: 25,
      power: 6,
      interest: 8,
      description: 'Modèle fragmenté. Droits TV dépréciés. Recherche des partenariats IA.',
      relationships: ['cio', 'sponsors', 'tech-platform']
    },
    {
      id: 'civil-society-orgs',
      name: 'ONG & Civil Society',
      type: 'civil-society',
      x: 20, y: 70,
      power: 4,
      interest: 7,
      description: 'Enjeux: protection jeunesse, durabilité, data-ethics.',
      relationships: ['national-govs', 'athletes', 'cio']
    },
    {
      id: 'local-tech',
      name: 'Écosystème Tech Local',
      type: 'market',
      x: 50, y: 85,
      power: 5,
      interest: 6,
      description: 'Start-ups événementiques. Niche mais croissance forte.',
      relationships: ['bid-cities', 'tech-platform', 'sponsors']
    }
  ];

  // Tensions (edges with conflict potential)
  const tensions = [
    {
      from: 'cio',
      to: 'tech-platform',
      intensity: 'high',
      label: 'Contrôle de la narration',
      description: 'IOC perd le contrôle narratif vers les plateformes.'
    },
    {
      from: 'national-govs',
      to: 'sponsors',
      intensity: 'medium',
      label: 'Régulation vs commercialité',
      description: 'Gouvernements veulent réguler, sponsors résistent.'
    },
    {
      from: 'athletes',
      to: 'cio',
      intensity: 'medium',
      label: 'Ownership de données',
      description: 'Les athlètes demandent ownership de leur image IA.'
    },
    {
      from: 'bid-cities',
      to: 'sponsors',
      intensity: 'high',
      label: 'Coûts explosifs vs ROI incomplet',
      description: 'Franchissement du seuil de rentabilité du sponsoring.'
    },
    {
      from: 'media',
      to: 'tech-platform',
      intensity: 'high',
      label: 'Disruption du modèle éditorial',
      description: 'Médias vs plateforme pour l\'accès aux audiences.'
    }
  ];

  // Power-Interest Matrix analysis
  const matrixQuadrants = [
    {
      name: 'Manage Closely',
      x: '65%',
      y: '15%',
      actors: ['cio', 'tech-platform', 'sponsors'],
      description: 'Haute puissance + Intérêt élevé'
    },
    {
      name: 'Keep Satisfied',
      x: '65%',
      y: '65%',
      actors: ['national-govs', 'bid-cities'],
      description: 'Haute puissance + Intérêt modéré'
    },
    {
      name: 'Keep Informed',
      x: '30%',
      y: '15%',
      actors: ['civil-society-orgs', 'local-tech'],
      description: 'Faible puissance + Intérêt élevé'
    },
    {
      name: 'Monitor',
      x: '30%',
      y: '65%',
      actors: ['agents'],
      description: 'Faible puissance + Intérêt modéré'
    }
  ];

  const ActorCircle = ({ actor, isSelected }) => {
    const size = 60 + (actor.power * 3);
    const isPowerful = actor.power >= 7;
    
    return (
      <g key={actor.id}>
        {/* Connection lines */}
        {actor.relationships.map((relId) => {
          const target = actors.find(a => a.id === relId);
          if (!target) return null;
          return (
            <line
              key={`line-${actor.id}-${relId}`}
              x1={actor.x}
              y1={actor.y}
              x2={target.x}
              y2={target.y}
              stroke={lightGrey}
              strokeWidth="0.5"
              opacity="0.4"
            />
          );
        })}
        
        {/* Tension lines */}
        {tensions.map((tension) => {
          if (tension.from === actor.id) {
            const target = actors.find(a => a.id === tension.to);
            if (!target) return null;
            return (
              <line
                key={`tension-${tension.from}-${tension.to}`}
                x1={actor.x}
                y1={actor.y}
                x2={target.x}
                y2={target.y}
                stroke={tension.intensity === 'high' ? '#d94a38' : '#f39c12'}
                strokeWidth={tension.intensity === 'high' ? '1.5' : '1'}
                opacity="0.6"
                strokeDasharray={tension.intensity === 'high' ? '3,3' : '0'}
              />
            );
          }
          return null;
        })}

        {/* Actor circle */}
        <circle
          cx={actor.x}
          cy={actor.y}
          r={size / 2}
          fill={actorTypes[actor.type].color}
          opacity={isSelected ? 0.9 : 0.7}
          stroke={isSelected ? futurousGold : actorTypes[actor.type].color}
          strokeWidth={isSelected ? '2' : '1'}
          style={{ cursor: 'pointer', transition: 'all 0.2s' }}
          onClick={() => setSelectedActor(isSelected ? null : actor.id)}
        />
        
        {/* Label */}
        <text
          x={actor.x}
          y={actor.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="8"
          fill="white"
          fontWeight="600"
          style={{ cursor: 'pointer', pointerEvents: 'none' }}
        >
          {actor.name.split(' ').slice(0, 2).join(' ')}
        </text>
        
        {/* Power indicator */}
        <text
          x={actor.x}
          y={actor.y + (size / 2) + 8}
          textAnchor="middle"
          fontSize="7"
          fill={darkGrey}
          fontWeight="600"
        >
          Power: {actor.power}/10
        </text>
      </g>
    );
  };

  return (
    <div style={{
      fontFamily: 'Calibri, -apple-system, BlinkMacSystemFont, sans-serif',
      backgroundColor: '#ffffff',
      color: futurousBlack,
      padding: '40px',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '30px',
        paddingBottom: '20px',
        borderBottom: `2px solid ${futurousGold}`
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            margin: '0 0 8px 0',
            color: futurousBlack
          }}>
            CARTOGRAPHIE DE COMPLEXITÉ
          </h1>
          <p style={{
            fontSize: '13px',
            color: darkGrey,
            margin: 0,
            fontStyle: 'italic'
          }}>
            Parties Prenantes & Tensions — Belgrade 2027 Expo | Futurous
          </p>
        </div>
        <div style={{
          fontSize: '11px',
          color: darkGrey,
          backgroundColor: lightGrey,
          padding: '12px 16px',
          textAlign: 'right'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '4px' }}>FUTUROUS</div>
          <div>Complexity Management</div>
        </div>
      </div>

      {/* Network Visualization */}
      <div style={{
        backgroundColor: lightGrey,
        border: `1px solid #ddd`,
        borderRadius: '4px',
        padding: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '600',
            color: futurousBlack,
            margin: 0
          }}>
            Réseau Acteurs & Tensions
          </h3>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setZoom(Math.max(0.6, zoom - 0.1))}
              style={{
                padding: '6px 10px',
                backgroundColor: '#ffffff',
                border: `1px solid ${futurousGold}`,
                color: futurousGold,
                cursor: 'pointer',
                borderRadius: '3px',
                fontSize: '12px'
              }}
            >
              <ZoomOut size={14} />
            </button>
            <button
              onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
              style={{
                padding: '6px 10px',
                backgroundColor: '#ffffff',
                border: `1px solid ${futurousGold}`,
                color: futurousGold,
                cursor: 'pointer',
                borderRadius: '3px',
                fontSize: '12px'
              }}
            >
              <ZoomIn size={14} />
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 100 100"
          style={{
            width: '100%',
            height: '400px',
            backgroundColor: '#ffffff',
            borderRadius: '3px',
            border: `1px solid #e0e0e0`
          }}
        >
          {/* Grid reference (subtle) */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f0f0f0" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" opacity="0.3" />

          {/* Actor nodes */}
          {actors.map(actor => (
            <ActorCircle
              key={actor.id}
              actor={actor}
              isSelected={selectedActor === actor.id}
            />
          ))}
        </svg>

        {/* Legend */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          marginTop: '20px',
          fontSize: '11px'
        }}>
          <div>
            <div style={{ fontWeight: '600', marginBottom: '8px', color: futurousBlack }}>
              Types d'Acteurs
            </div>
            {Object.entries(actorTypes).map(([key, val]) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: val.color,
                  borderRadius: '2px'
                }} />
                <span style={{ color: darkGrey }}>{val.label}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: '600', marginBottom: '8px', color: futurousBlack }}>
              Tensions
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <svg width="30" height="2" style={{ backgroundColor: 'transparent' }}>
                <line x1="0" y1="1" x2="30" y2="1" stroke="#d94a38" strokeWidth="1.5" strokeDasharray="3,3" />
              </svg>
              <span style={{ color: darkGrey }}>Haute intensité</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="30" height="2" style={{ backgroundColor: 'transparent' }}>
                <line x1="0" y1="1" x2="30" y2="1" stroke="#f39c12" strokeWidth="1" />
              </svg>
              <span style={{ color: darkGrey }}>Moyenne intensité</span>
            </div>
          </div>
        </div>
      </div>

      {/* Power-Interest Matrix */}
      <div style={{
        backgroundColor: lightGrey,
        border: `1px solid #ddd`,
        borderRadius: '4px',
        padding: '20px',
        marginBottom: '30px'
      }}>
        <h3 style={{
          fontSize: '14px',
          fontWeight: '600',
          color: futurousBlack,
          margin: '0 0 20px 0'
        }}>
          Matrice Pouvoir-Intérêt (Engagement Stratégique)
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px'
        }}>
          {matrixQuadrants.map((quad, idx) => (
            <div key={idx} style={{
              padding: '16px',
              backgroundColor: '#ffffff',
              border: `1px solid #e0e0e0`,
              borderLeft: `4px solid ${futurousGold}`
            }}>
              <h4 style={{
                fontSize: '13px',
                fontWeight: '600',
                color: futurousBlack,
                margin: '0 0 4px 0'
              }}>
                {quad.name}
              </h4>
              <p style={{
                fontSize: '11px',
                color: darkGrey,
                margin: '4px 0 12px 0',
                fontStyle: 'italic'
              }}>
                {quad.description}
              </p>
              <ul style={{
                fontSize: '11px',
                color: darkGrey,
                margin: 0,
                paddingLeft: '16px'
              }}>
                {quad.actors.map(actorId => {
                  const actor = actors.find(a => a.id === actorId);
                  return <li key={actorId}>{actor?.name}</li>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tensions Detail */}
      <div style={{
        backgroundColor: lightGrey,
        border: `1px solid #ddd`,
        borderRadius: '4px',
        padding: '20px',
        marginBottom: '30px'
      }}>
        <h3 style={{
          fontSize: '14px',
          fontWeight: '600',
          color: futurousBlack,
          margin: '0 0 20px 0'
        }}>
          Points de Tension Critiques
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
          {tensions.map((tension, idx) => {
            const fromActor = actors.find(a => a.id === tension.from);
            const toActor = actors.find(a => a.id === tension.to);
            const intensityColor = tension.intensity === 'high' ? '#d94a38' : '#f39c12';
            
            return (
              <div key={idx} style={{
                padding: '14px',
                backgroundColor: '#ffffff',
                border: `1px solid #e0e0e0`,
                borderLeft: `4px solid ${intensityColor}`
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px'
                }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    color: intensityColor,
                    textTransform: 'uppercase'
                  }}>
                    {tension.intensity === 'high' ? '🔴 HAUTE' : '🟡 MOYEN'}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: futurousBlack }}>
                    {fromActor?.name} ↔ {toActor?.name}
                  </span>
                </div>
                <p style={{ fontSize: '11px', color: darkGrey, margin: '8px 0 0 0', lineHeight: '1.5' }}>
                  {tension.description}
                </p>
                <div style={{
                  fontSize: '11px',
                  color: futurousGold,
                  fontWeight: '600',
                  marginTop: '6px'
                }}>
                  {tension.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Actor Detail */}
      {selectedActor && (
        <div style={{
          backgroundColor: lightGrey,
          border: `2px solid ${futurousGold}`,
          borderRadius: '4px',
          padding: '20px'
        }}>
          {(() => {
            const actor = actors.find(a => a.id === selectedActor);
            return (
              <div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: futurousBlack,
                  margin: '0 0 12px 0'
                }}>
                  {actor?.name}
                </h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '16px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <div style={{ fontSize: '11px', color: darkGrey, fontWeight: '600', marginBottom: '4px' }}>
                      POUVOIR
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: futurousGold
                    }}>
                      {actor?.power}/10
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: darkGrey, fontWeight: '600', marginBottom: '4px' }}>
                      INTÉRÊT
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: futurousGold
                    }}>
                      {actor?.interest}/10
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', lineHeight: '1.6', color: darkGrey, margin: 0 }}>
                  {actor?.description}
                </p>
              </div>
            );
          })()}
        </div>
      )}

      {/* Footer */}
      <div style={{
        marginTop: '40px',
        padding: '16px 20px',
        backgroundColor: lightGrey,
        borderLeft: `4px solid ${futurousGold}`,
        fontSize: '11px',
        color: darkGrey,
        lineHeight: '1.6'
      }}>
        <strong>Méthodologie:</strong> Cartographie d'écosystème basée sur la matrice Pouvoir-Intérêt. Les tensions sont pondérées par l'intensité du conflit structurel. L'engagement stratégique varie par quadrant: Manage Closely → Keep Satisfied → Keep Informed → Monitor.
      </div>
    </div>
  );
}
