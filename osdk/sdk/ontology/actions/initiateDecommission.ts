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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decommissionDate: {
      displayName: 'DecommissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disposalMethod: {
      displayName: 'DisposalMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    siteRestorationComplete: {
      displayName: 'SiteRestorationComplete';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Begin the decommissioning process for a commissioned deployment, tracking asset recovery.
   */
  export interface Params {
    readonly assetRecoveryPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decommissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly disposalMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly siteRestorationComplete: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Begin the decommissioning process for a commissioned deployment, tracking asset recovery.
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
 * Begin the decommissioning process for a commissioned deployment, tracking asset recovery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} assetRecoveryPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decommissionDate
 * @param {ActionParam.PrimitiveType<"string">} [disposalMethod]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} siteRestorationComplete
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDecommission extends ActionDefinition<initiateDecommission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDecommission';
    description: 'Begin the decommissioning process for a commissioned deployment, tracking asset recovery.';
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
