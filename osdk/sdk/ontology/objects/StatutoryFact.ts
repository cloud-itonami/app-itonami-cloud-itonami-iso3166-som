import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatutoryComplianceCheck } from './StatutoryComplianceCheck.js';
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

export namespace StatutoryFact {
  export type PropertyKeys =
    | 'checkId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'factContent'
    | 'factEffectiveDate'
    | 'factId'
    | 'factSource'
    | 'factVerified'
    | 'factVersion'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingCheck: $SingleLinkAccessor<StatutoryComplianceCheck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactContent'
     */
    readonly factContent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactEffectiveDate'
     */
    readonly factEffectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FactSource'
     */
    readonly factSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactVerified'
     */
    readonly factVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactVersion'
     */
    readonly factVersion: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatutoryFact, StatutoryFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFact.Props = keyof StatutoryFact.Props,
  > = $Osdk.Instance<StatutoryFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryFact.Props = keyof StatutoryFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutoryFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutoryFact';
  primaryKeyApiName: 'factId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutoryFact.ObjectSet;
    props: StatutoryFact.Props;
    linksType: StatutoryFact.Links;
    strictProps: StatutoryFact.StrictProps;
    requiredProps: 'factId';
    apiName: 'StatutoryFact';
    description: 'A governed fact derived from statute or regulation, cataloged in statute/facts.cljk and validated against the Companies Law and MoCI regulations.';
    displayName: 'Statutory Fact';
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
      supportingCheck: $ObjectMetadata.Link<StatutoryComplianceCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'factId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactContent'
       */
      factContent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactEffectiveDate'
       */
      factEffectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactSource'
       */
      factSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactVerified'
       */
      factVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactVersion'
       */
      factVersion: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatutoryFact';
    status: 'ACTIVE';
    titleProperty: 'factId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutoryFact = {
  type: 'object',
  apiName: 'StatutoryFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'factId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutoryFact',
  },
} satisfies StatutoryFact & { internalDoNotUseMetadata: { rid: string } } as StatutoryFact;
