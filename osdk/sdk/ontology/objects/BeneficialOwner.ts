import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegisteredEntity } from './RegisteredEntity.js';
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

export namespace BeneficialOwner {
  export type PropertyKeys =
    | 'beneficialOwnerId'
    | 'controlType'
    | 'createdAt'
    | 'disclosureDeadline'
    | 'disclosureFiled'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ownerName'
    | 'ownershipPercentage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ownedEntity: $SingleLinkAccessor<RegisteredEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BeneficialOwnerId'
     */
    readonly beneficialOwnerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ControlType'
     */
    readonly controlType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureDeadline'
     */
    readonly disclosureDeadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureFiled'
     */
    readonly disclosureFiled: $PropType['boolean'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'OwnerName'
     */
    readonly ownerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnershipPercentage'
     */
    readonly ownershipPercentage: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BeneficialOwner, BeneficialOwner.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BeneficialOwner.Props = keyof BeneficialOwner.Props,
  > = $Osdk.Instance<BeneficialOwner, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BeneficialOwner.Props = keyof BeneficialOwner.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BeneficialOwner extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BeneficialOwner';
  primaryKeyApiName: 'beneficialOwnerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BeneficialOwner.ObjectSet;
    props: BeneficialOwner.Props;
    linksType: BeneficialOwner.Links;
    strictProps: BeneficialOwner.StrictProps;
    requiredProps: 'beneficialOwnerId';
    apiName: 'BeneficialOwner';
    description: 'A natural or legal person meeting the >10% ownership-or-control threshold defined by the MoCI Beneficial Ownership Registration Regulation (July 2024).';
    displayName: 'Beneficial Owner';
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
      ownedEntity: $ObjectMetadata.Link<RegisteredEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'beneficialOwnerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BeneficialOwnerId'
       */
      beneficialOwnerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlType'
       */
      controlType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureDeadline'
       */
      disclosureDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureFiled'
       */
      disclosureFiled: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OwnerName'
       */
      ownerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnershipPercentage'
       */
      ownershipPercentage: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.BeneficialOwner';
    status: 'ACTIVE';
    titleProperty: 'beneficialOwnerId';
    type: 'object';
    visibility: undefined;
  };
}

export const BeneficialOwner = {
  type: 'object',
  apiName: 'BeneficialOwner',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'beneficialOwnerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BeneficialOwner',
  },
} satisfies BeneficialOwner & { internalDoNotUseMetadata: { rid: string } } as BeneficialOwner;
