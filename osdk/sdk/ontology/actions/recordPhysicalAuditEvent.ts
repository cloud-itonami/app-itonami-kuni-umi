import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPhysicalAuditEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationVerified: {
      displayName: 'AttestationVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    auditEventTimestamp: {
      displayName: 'AuditEventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: false;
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
    evidenceHash: {
      displayName: 'EvidenceHash';
      multiplicity: false;
      nullable: true;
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
    witnessSignature: {
      displayName: 'WitnessSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an immutable audit witness event with cryptographic attestation for a deployment artifact.
   */
  export interface Params {
    readonly attestationVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly auditEventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly witnessSignature: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an immutable audit witness event with cryptographic attestation for a deployment artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPhysicalAuditEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPhysicalAuditEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an immutable audit witness event with cryptographic attestation for a deployment artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [attestationVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} auditEventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceHash]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} witnessSignature
 */
export interface recordPhysicalAuditEvent extends ActionDefinition<recordPhysicalAuditEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPhysicalAuditEvent';
    description: 'Record an immutable audit witness event with cryptographic attestation for a deployment artifact.';
    displayName: 'Record Physical Audit Event';
    modifiedEntities: {
      AuditWitness: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPhysicalAuditEvent.ParamsDefinition;
    rid: 'ri.action.record-physical-audit-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-physical-audit-event';

    signatures: recordPhysicalAuditEvent.Signatures;
  };
  apiName: 'recordPhysicalAuditEvent';
  type: 'action';
  unsanitizedApiName: 'record-physical-audit-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPhysicalAuditEvent: recordPhysicalAuditEvent = {
  apiName: 'recordPhysicalAuditEvent',
  type: 'action',
  unsanitizedApiName: 'record-physical-audit-event',
  osdkMetadata: $osdkMetadata,
};
