import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConstructionRecord } from './ConstructionRecord.js';
import type { AuditWitness } from './AuditWitness.js';
import type { DecommissionRecord } from './DecommissionRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CommissioningRecord {
  export type PropertyKeys =
    | 'commissioningComplete'
    | 'commissioningDate'
    | 'counterpartyClassification'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationalReadinessScore'
    | 'plcDeviceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditWitnesses: AuditWitness.ObjectSet;
    readonly decommissionRecords: DecommissionRecord.ObjectSet;
    readonly sourceConstruction: $SingleLinkAccessor<ConstructionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissioningComplete'
     */
    readonly commissioningComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommissioningDate'
     */
    readonly commissioningDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CounterpartyClassification'
     */
    readonly counterpartyClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalReadinessScore'
     */
    readonly operationalReadinessScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlcDeviceId'
     */
    readonly plcDeviceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CommissioningRecord, CommissioningRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = $Osdk.Instance<CommissioningRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommissioningRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommissioningRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommissioningRecord.ObjectSet;
    props: CommissioningRecord.Props;
    linksType: CommissioningRecord.Links;
    strictProps: CommissioningRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CommissioningRecord';
    description: 'A record documenting the commissioning hand-off from construction to operational status, including IEC 61499 PLC integration.';
    displayName: 'Commissioning Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditWitnesses: $ObjectMetadata.Link<AuditWitness, true>;
      decommissionRecords: $ObjectMetadata.Link<DecommissionRecord, true>;
      sourceConstruction: $ObjectMetadata.Link<ConstructionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissioningComplete'
       */
      commissioningComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissioningDate'
       */
      commissioningDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CounterpartyClassification'
       */
      counterpartyClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalReadinessScore'
       */
      operationalReadinessScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlcDeviceId'
       */
      plcDeviceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CommissioningRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommissioningRecord = {
  type: 'object',
  apiName: 'CommissioningRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommissioningRecord',
  },
} satisfies CommissioningRecord & { internalDoNotUseMetadata: { rid: string } } as CommissioningRecord;
