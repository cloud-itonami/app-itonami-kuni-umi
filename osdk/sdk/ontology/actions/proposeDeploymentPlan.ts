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
    planApproved: {
      displayName: 'PlanApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planVersion: {
      displayName: 'PlanVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    proportionalityScore: {
      displayName: 'ProportionalityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    proposedStartDate: {
      displayName: 'ProposedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotFleetId: {
      displayName: 'RobotFleetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a new deployment plan proposal linking to a site survey, specifying fleet assignment and timeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planVersion: ActionParam.PrimitiveType<'integer'>;

    readonly proportionalityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly proposedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotFleetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new deployment plan proposal linking to a site survey, specifying fleet assignment and timeline.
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
 * Create a new deployment plan proposal linking to a site survey, specifying fleet assignment and timeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationDays
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [planApproved]
 * @param {ActionParam.PrimitiveType<"integer">} planVersion
 * @param {ActionParam.PrimitiveType<"double">} [proportionalityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartDate
 * @param {ActionParam.PrimitiveType<"string">} [robotFleetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeDeploymentPlan extends ActionDefinition<proposeDeploymentPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeDeploymentPlan';
    description: 'Create a new deployment plan proposal linking to a site survey, specifying fleet assignment and timeline.';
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
