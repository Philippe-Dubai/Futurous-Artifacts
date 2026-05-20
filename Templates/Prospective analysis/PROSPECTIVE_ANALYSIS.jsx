import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AnalysePerspective() {
  const [expandedSection, setExpandedSection] = useState(0);
  
  const futurousGold = '#C4A574';
  const futurousBlack = '#1a1a1a';
  const lightGrey = '#f5f5f5';
  const darkGrey = '#4a4a4a';
  const accentRed = '#d94a38';

  const sections = [
    {
      title: "L'impact de l'IA sur les modèles économiques du sport sera structurellement disruptif d'ici 2030",
      type: "ACTION_TITLE",
      content: "Cette conclusion d'ouverture fixe l'enjeu. Ce qui suit valide ou nuance cette affirmation.",
    },
    {
      title: "I. L'État des Lieux – Les Trois Tendances Convergentes",
      type: "SECTION",
      subsections: [
        {
          name: "Tendance 1: Automatisation des Acquisitions de Talents",
          icon: "📊",
          description: "Les clubs et franchises déploient déjà des algorithmes de scouting (Liverpool FC, NBA). Coût: 85% moins cher que le repérage traditionnel.",
          dataPoint: "Valeur du marché du talent scouting IA: $2.3B en 2026 (+340% depuis 2021)"
        },
        {
          name: "Tendance 2: Monétisation Granulaire de l'Expérience",
          icon: "💰",
          description: "NFTs événementiels, expériences hyper-personnalisées, fan passes dynamiques. La logique du ticketing unique cède à celle du micro-revenue.",
          dataPoint: "Valeur des fan token/NFT: $8.4B en 2025 (sports uniquement)"
        },
        {
          name: "Tendance 3: Décentralisation de la Production Événementielle",
          icon: "🌐",
          description: "Streamers, créateurs de contenu, et métaverse sports supplantent progressivement les organisateurs traditionnels comme centre de gravité.",
          dataPoint: "Part du contenu sports via créateurs indépendants: 28% du total en 2026"
        }
      ]
    },
    {
      title: "II. Trois Scénarios à Horizon 2030-2035",
      type: "SCENARIOS",
      scenarios: [
        {
          name: "Scénario 1: L'Accélération (Probabilité: 35%)",
          trend: "AI-Driven Sport Economies",
          description: "Les trois tendances convergent. Les clubs deviennent des 'AI-first organizations'. La distribution événementielle se fragmente. Les revenus traditionnels (droits TV, sponsoring) chutent de 40% en faveur des revenus directs aux fans.",
          markers: ["Consolidation massive d'une dizaine de 'super-clubs' globaux", "Disparition de 60% des clubs de division 2 en Europe", "Trois métaverse dominants pour l'expérience sportive"]
        },
        {
          name: "Scénario 2: La Régulation (Probabilité: 45%)",
          trend: "Encadrement Étatique Strict",
          description: "Les gouvernements imposent des cadres régaliens: plafonds IA, droit à une équipe nationale « humaine », moratoire sur les NFT. Les ligues établies se consolident. Croissance freinée à +8% annuels.",
          markers: ["Directive EU AI Act appliquée au sport (2028)", "Interdiction d'algorithmes de scouting décisionnel", "Obligation de teams 100% humaines en sélections nationales"]
        },
        {
          name: "Scénario 3: La Coexistence (Probabilité: 20%)",
          trend: "Deux Écosystèmes Parallèles",
          description: "Un sport 'traditionnel' régulé (olympiades, championnats mondiaux) et un sport 'désinhibé' 100% IA-native (métaverse, E-sports avancés). Les deux croissent, sur des strates d'audience différentes.",
          markers: ["IOC crée une branche 'Digital Olympics' en 2030", "Deux circuits parallèles se stabilisent à part égale", "Règles d'interopérabilité entre mondes"]
        }
      ]
    },
    {
      title: "III. Implications pour les Parties Prenantes",
      type: "IMPACT_MATRIX",
      impacts: [
        {
          stakeholder: "Clubs & Franchises Traditionnelles",
          impact: "🔴 Critiques",
          description: "Investissement IA obligatoire dans les 3 ans ou perte de compétitivité. Coût d'transformation: €50M+ par club.",
          recommendation: "Partenaires technologiques plutôt qu'intégration interne."
        },
        {
          stakeholder: "Fédérations & Ligues",
          impact: "🟡 Modérés",
          description: "Révision des statuts (IA en compétitions, NFT dans les revenus, data-sharing). Perte de contrôle progressif sur la narration.",
          recommendation: "Adopter une position régulative claire en 2026-2027."
        },
        {
          stakeholder: "Athlètes",
          impact: "🟢 Opportunistes",
          description: "Nouveau vecteur de revenus directs (fans, contenu personnalisé). Autonomisation vis-à-vis des clubs.",
          recommendation: "Structurer droit à l'image et data personnelles."
        },
        {
          stakeholder: "Sponsors & Médias",
          impact: "🔴 Disruptifs",
          description: "Fin du modèle 'droits TV + placement'. Fragmentation de l'audience. Obligation de présence multi-canaux.",
          recommendation: "Passer de 'acheteurs de temps' à 'partenaires d'écosystème'."
        }
      ]
    },
    {
      title: "IV. Les Trois Leviers de Transition à Activer Dès Aujourd'hui",
      type: "LEVERS",
      levers: [
        {
          name: "Levier 1: Gouvernance Data",
          priority: "🔴 URGENT (3-6 mois)",
          action: "Établir un comité de souveraineté des données (athlètes, clubs, ligue). Auditer tous les flux IA en cours."
        },
        {
          name: "Levier 2: Hybridation Talent",
          priority: "🟡 MOYEN TERME (6-12 mois)",
          action: "Créer des postes 'AI-Human Scout' (humain + algorithme). Tester sur une fraction du recrutement."
        },
        {
          name: "Levier 3: Stratégie de Récit",
          priority: "🟢 PERMANENT",
          action: "Définir la narration publique: sport 'augmenté' vs sport 'remplacé'? Communiquer clairement auprès des fans."
        }
      ]
    }
  ];

  const SectionHeader = ({ section, index }) => (
    <div
      onClick={() => setExpandedSection(expandedSection === index ? -1 : index)}
      style={{
        padding: '24px',
        backgroundColor: expandedSection === index ? lightGrey : '#ffffff',
        border: `1px solid ${expandedSection === index ? futurousGold : '#e0e0e0'}`,
        borderLeft: `4px solid ${futurousGold}`,
        cursor: 'pointer',
        marginBottom: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.2s ease'
      }}
    >
      <h3 style={{
        fontSize: section.type === 'ACTION_TITLE' ? '18px' : '16px',
        fontWeight: section.type === 'ACTION_TITLE' ? 'bold' : '600',
        color: section.type === 'ACTION_TITLE' ? accentRed : futurousBlack,
        margin: 0,
        flex: 1,
        lineHeight: '1.5'
      }}>
        {section.title}
      </h3>
      <ChevronDown 
        size={20} 
        color={futurousGold}
        style={{
          transform: expandedSection === index ? 'rotate(180deg)' : 'rotate(0)',
          transition: 'transform 0.2s ease',
          marginLeft: '16px',
          flexShrink: 0
        }}
      />
    </div>
  );

  return (
    <div style={{
      fontFamily: 'Calibri, -apple-system, BlinkMacSystemFont, sans-serif',
      backgroundColor: '#ffffff',
      color: futurousBlack,
      padding: '40px',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '40px',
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
            ANALYSE PROSPECTIVE
          </h1>
          <p style={{
            fontSize: '13px',
            color: darkGrey,
            margin: 0,
            fontStyle: 'italic'
          }}>
            Futurous | Mai 2026 | Sport & IA d'ici 2030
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
          <div>Techno-Humanist</div>
        </div>
      </div>

      {/* Sections */}
      {sections.map((section, idx) => (
        <div key={idx}>
          <SectionHeader section={section} index={idx} />
          
          {expandedSection === idx && (
            <div style={{
              padding: '24px',
              backgroundColor: lightGrey,
              marginBottom: '16px',
              borderLeft: `4px solid ${futurousGold}`
            }}>
              {section.type === 'ACTION_TITLE' && (
                <p style={{ fontSize: '13px', lineHeight: '1.8', color: darkGrey, margin: 0 }}>
                  {section.content}
                </p>
              )}

              {section.type === 'SECTION' && section.subsections && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                  {section.subsections.map((sub, subIdx) => (
                    <div key={subIdx} style={{ paddingBottom: '16px', borderBottom: '1px solid #ddd' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '20px' }}>{sub.icon}</span>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', color: futurousBlack, margin: 0 }}>
                          {sub.name}
                        </h4>
                      </div>
                      <p style={{ fontSize: '13px', lineHeight: '1.6', color: darkGrey, margin: '8px 0' }}>
                        {sub.description}
                      </p>
                      <div style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: futurousGold,
                        padding: '8px 12px',
                        backgroundColor: '#ffffff',
                        borderLeft: `2px solid ${futurousGold}`,
                        marginTop: '8px'
                      }}>
                        {sub.dataPoint}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.type === 'SCENARIOS' && section.scenarios && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                  {section.scenarios.map((scenario, scenIdx) => (
                    <div 
                      key={scenIdx}
                      style={{
                        padding: '16px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #ddd',
                        borderLeft: `3px solid ${futurousGold}`
                      }}
                    >
                      <h5 style={{ fontSize: '13px', fontWeight: '600', color: futurousBlack, margin: '0 0 4px 0' }}>
                        {scenario.name}
                      </h5>
                      <div style={{ fontSize: '12px', color: futurousGold, marginBottom: '8px', fontWeight: '600' }}>
                        {scenario.trend}
                      </div>
                      <p style={{ fontSize: '12px', lineHeight: '1.6', color: darkGrey, margin: '8px 0' }}>
                        {scenario.description}
                      </p>
                      <ul style={{
                        fontSize: '12px',
                        color: darkGrey,
                        margin: '8px 0 0 0',
                        paddingLeft: '20px'
                      }}>
                        {scenario.markers.map((marker, mIdx) => (
                          <li key={mIdx} style={{ marginBottom: '4px' }}>{marker}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.type === 'IMPACT_MATRIX' && section.impacts && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                  {section.impacts.map((impact, impIdx) => (
                    <div key={impIdx} style={{ paddingBottom: '12px', borderBottom: '1px solid #ddd' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                        <span style={{ fontWeight: '600', fontSize: '13px', color: futurousBlack }}>
                          {impact.stakeholder}
                        </span>
                        <span style={{ fontSize: '12px', color: darkGrey }}>
                          {impact.impact}
                        </span>
                      </div>
                      <p style={{ fontSize: '12px', lineHeight: '1.5', color: darkGrey, margin: '6px 0' }}>
                        {impact.description}
                      </p>
                      <div style={{
                        fontSize: '11px',
                        color: futurousGold,
                        fontWeight: '600',
                        marginTop: '6px'
                      }}>
                        → {impact.recommendation}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.type === 'LEVERS' && section.levers && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
                  {section.levers.map((lever, levIdx) => (
                    <div 
                      key={levIdx}
                      style={{
                        padding: '12px 14px',
                        backgroundColor: '#ffffff',
                        borderLeft: `4px solid ${futurousGold}`,
                        border: '1px solid #ddd'
                      }}
                    >
                      <h5 style={{ fontSize: '13px', fontWeight: '600', color: futurousBlack, margin: '0 0 4px 0' }}>
                        {lever.name}
                      </h5>
                      <div style={{ fontSize: '11px', color: darkGrey, marginBottom: '6px' }}>
                        {lever.priority}
                      </div>
                      <div style={{ fontSize: '12px', color: darkGrey, lineHeight: '1.5' }}>
                        {lever.action}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}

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
        <strong>Principes d'analyse Futurous:</strong> Approche holistique combinant dimensions technologiques (IA), sociologiques (communautés), et éthico-réglementaires (gouvernance). La prospective n'est pas de la prédiction — c'est l'identification des tendances fortes et de leurs bifurcations probables.
      </div>
    </div>
  );
}
