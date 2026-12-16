<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kuni-umi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kuni-umi-v1`
- **Display Name**: Kuni-Umi Planetary Infrastructure Fleet Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuniUmiPlanetaryInfraFleetToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuniUmiPlanetaryInfraFleetToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 12 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SiteSurvey` (PK: `entityId`) — Physical survey record of a deployment site including terrain, jurisdiction eligibility, and resource availability assessments.
- `DeploymentPlan` (PK: `entityId`) — Proposed deployment plan linking a site survey to construction orchestration parameters and resource allocation.
- `ConstructionRecord` (PK: `entityId`) — Progress tracking record for physical infrastructure construction at a deployment site.
- `CommissioningRecord` (PK: `entityId`) — Final commissioning record validating that deployed infrastructure meets operational readiness criteria.
- `AuditWitness` (PK: `entityId`) — Immutable audit trail record capturing physical audit events across the deployment lifecycle.
- `DecommissionRecord` (PK: `entityId`) — Record governing the decommissioning of deployed infrastructure assets at end-of-life or when superseded.
