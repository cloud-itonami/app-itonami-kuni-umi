import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeDeploymentPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedDurationDays: {
      displayName: 'EstimatedDurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planningAgentId: {
      displayName: 'PlanningAgentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proportionalityCheckPassed: {
      displayName: 'ProportionalityCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedTimestamp: {
      displayName: 'ProposedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceBudget: {
      displayName: 'ResourceBudget';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a DeploymentPlan linked to an eligible SiteSurvey, running proportionality checks and resource budget allocation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly planningAgentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proportionalityCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceBudget?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a DeploymentPlan linked to an eligible SiteSurvey, running proportionality checks and resource budget allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeDeploymentPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeDeploymentPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a DeploymentPlan linked to an eligible SiteSurvey, running proportionality checks and resource budget allocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationDays
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"string">} [planningAgentId]
 * @param {ActionParam.PrimitiveType<"boolean">} [proportionalityCheckPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [resourceBudget]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeDeploymentPlan extends ActionDefinition<proposeDeploymentPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeDeploymentPlan';
    description: 'Creates a DeploymentPlan linked to an eligible SiteSurvey, running proportionality checks and resource budget allocation.';
    displayName: 'Propose Deployment Plan';
    modifiedEntities: {
      DeploymentPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeDeploymentPlan.ParamsDefinition;
    rid: 'ri.action.propose-deployment-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-deployment-plan';

    signatures: proposeDeploymentPlan.Signatures;
  };
  apiName: 'proposeDeploymentPlan';
  type: 'action';
  unsanitizedApiName: 'propose-deployment-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeDeploymentPlan: proposeDeploymentPlan = {
  apiName: 'proposeDeploymentPlan',
  type: 'action',
  unsanitizedApiName: 'propose-deployment-plan',
  osdkMetadata: $osdkMetadata,
};
