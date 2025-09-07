import type { BD_KPI, BD_Project, BD_Stakeholder } from '@/types';

export const MOCK_BD_KPIS: BD_KPI[] = [
    // Market Penetration & Intelligence
    { id: 'bd-kpi-1', title: 'New Key Accounts Identified', target: 5, current: 4, streak: 2, kpiArea: 'Market Penetration' },
    { id: 'bd-kpi-2', title: 'Competitor Intel Reports Logged', target: 2, current: 1, streak: 0, kpiArea: 'Market Penetration' },
    // Stakeholder Engagement & Relationship Building
    { id: 'bd-kpi-3', title: 'Meaningful Engagements Logged', target: 10, current: 8, streak: 5, kpiArea: 'Engagement' },
    { id: 'bd-kpi-4', title: 'First Meetings with New Contacts', target: 3, current: 3, streak: 1, kpiArea: 'Engagement' },
    { id: 'bd-kpi-5', title: 'Technical Presentations Conducted', target: 1, current: 1, streak: 3, kpiArea: 'Engagement' },
    // Opportunity Generation & Specification
    { id: 'bd-kpi-6', title: 'New Project Opportunities Identified', target: 2, current: 2, streak: 4, kpiArea: 'Opportunity Generation' },
    { id: 'bd-kpi-7', title: '"Get Specified" Activities', target: 3, current: 1, streak: 0, kpiArea: 'Opportunity Generation' },
    { id: 'bd-kpi-8', title: 'Inclusion in Approved Vendor Lists', target: 1, current: 0, streak: 0, kpiArea: 'Opportunity Generation' },
    // Pipeline Contribution & Sales Handoff
    { id: 'bd-kpi-9', title: "Opportunities Qualified to 'Stage 2'", target: 2, current: 1, streak: 2, kpiArea: 'Pipeline Contribution' },
    { id: 'bd-kpi-10', title: 'Qualified Leads Handed to Sales', target: 1, current: 1, streak: 1, kpiArea: 'Pipeline Contribution' },
];

export const BD_MOCK_PROJECTS: BD_Project[] = [
    { id: 'bd-proj-1', name: 'Jupiter Manufacturing Expansion' },
    { id: 'bd-proj-2', name: 'Crestwood City Waterworks RFP' },
    { id: 'bd-proj-3', name: 'Titan Industrial Automation Upgrade' },
];

export const BD_STAKEHOLDERS: BD_Stakeholder[] = [
    // Jupiter Manufacturing
    { 
        id: 'stake-1', name: 'Frank Miller', role: 'Plant Manager', projectId: 'bd-proj-1', avatarUrl: 'https://picsum.photos/100/100?random=5',
        ratings: { LevelOfSupport: 'Supporter', StrategicImportance: 'Critical', RiskLevel: 'Moderate', EngagementPriority: 'Focused', ProjectImpact: 'Substantial' }
    },
    { 
        id: 'stake-2', name: 'GraceCho', role: 'Lead Process Engineer', projectId: 'bd-proj-1', avatarUrl: 'https://picsum.photos/100/100?random=6',
        ratings: { LevelOfSupport: 'Advocate', StrategicImportance: 'Important', RiskLevel: 'Low', EngagementPriority: 'Regular', ProjectImpact: 'Significant' }
    },
    // Crestwood City
    { 
        id: 'stake-3', name: 'Bob Vance', role: 'Director of Public Works', projectId: 'bd-proj-2', avatarUrl: 'https://picsum.photos/100/100?random=7',
        ratings: { LevelOfSupport: 'Neutral', StrategicImportance: 'Critical', RiskLevel: 'High', EngagementPriority: 'Focused', ProjectImpact: 'Substantial' }
    },
    { 
        id: 'stake-4', name: 'Linda Holloway', role: 'Consulting Engineer (AquaConsult)', projectId: 'bd-proj-2', avatarUrl: 'https://picsum.photos/100/100?random=8',
        ratings: { LevelOfSupport: 'Detractor', StrategicImportance: 'Important', RiskLevel: 'High', EngagementPriority: 'Focused', ProjectImpact: 'Significant' }
    },
     // Titan Industrial
    { 
        id: 'stake-5', name: 'Ken Adams', role: 'VP Operations', projectId: 'bd-proj-3', avatarUrl: 'https://picsum.photos/100/100?random=9',
        ratings: { LevelOfSupport: 'Supporter', StrategicImportance: 'Critical', RiskLevel: 'Low', EngagementPriority: 'Regular', ProjectImpact: 'Substantial' }
    },
];
