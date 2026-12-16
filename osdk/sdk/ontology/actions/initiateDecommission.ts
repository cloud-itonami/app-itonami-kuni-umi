import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDecommission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetRecoveryPercent: {
      displayName: 'AssetRecoveryPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    decommissionAuthorized: {
      displayName: 'DecommissionAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    decommissionTimestamp: {
      displayName: 'DecommissionTimestamp';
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
    environmentalImpactScore: {
      displayName: 'EnvironmentalImpactScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Creates a DecommissionRecord for a previously commissioned asset, requiring authorization and environmental impact assessment.
   */
  export interface Params {
    readonly assetRecoveryPercent: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decommissionAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly decommissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentalImpactScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reasonCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a DecommissionRecord for a previously commissioned asset, requiring authorization and environmental impact assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDecommission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDecommission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a DecommissionRecord for a previously commissioned asset, requiring authorization and environmental impact assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} assetRecoveryPercent
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [decommissionAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} decommissionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [environmentalImpactScore]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} reasonCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDecommission extends ActionDefinition<initiateDecommission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDecommission';
    description: 'Creates a DecommissionRecord for a previously commissioned asset, requiring authorization and environmental impact assessment.';
    displayName: 'Initiate Decommission';
    modifiedEntities: {
      DecommissionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDecommission.ParamsDefinition;
    rid: 'ri.action.initiate-decommission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-decommission';

    signatures: initiateDecommission.Signatures;
  };
  apiName: 'initiateDecommission';
  type: 'action';
  unsanitizedApiName: 'initiate-decommission';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDecommission: initiateDecommission = {
  apiName: 'initiateDecommission',
  type: 'action',
  unsanitizedApiName: 'initiate-decommission',
  osdkMetadata: $osdkMetadata,
};
