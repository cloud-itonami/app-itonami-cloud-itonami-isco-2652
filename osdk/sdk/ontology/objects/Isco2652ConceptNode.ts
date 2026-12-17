import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Isco2652SchemeEntry } from './Isco2652SchemeEntry.js';
import type { Isco2652CrosswalkEdge } from './Isco2652CrosswalkEdge.js';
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

export namespace Isco2652ConceptNode {
  export type PropertyKeys =
    | 'canonicalLabel'
    | 'canonicalTargetId'
    | 'classificationCode'
    | 'conceptNodeId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hierarchyDepth'
    | 'ontologyVerificationState'
    | 'parentConceptCode'
    | 'repositoryAnchorId'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crosswalkEdges: Isco2652CrosswalkEdge.ObjectSet;
    readonly schemeEntry: $SingleLinkAccessor<Isco2652SchemeEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalLabel'
     */
    readonly canonicalLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationCode'
     */
    readonly classificationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HierarchyDepth'
     */
    readonly hierarchyDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentConceptCode'
     */
    readonly parentConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Isco2652ConceptNode, Isco2652ConceptNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco2652ConceptNode.Props = keyof Isco2652ConceptNode.Props,
  > = $Osdk.Instance<Isco2652ConceptNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco2652ConceptNode.Props = keyof Isco2652ConceptNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Isco2652ConceptNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Isco2652ConceptNode';
  primaryKeyApiName: 'conceptNodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Isco2652ConceptNode.ObjectSet;
    props: Isco2652ConceptNode.Props;
    linksType: Isco2652ConceptNode.Links;
    strictProps: Isco2652ConceptNode.StrictProps;
    requiredProps: 'conceptNodeId';
    apiName: 'Isco2652ConceptNode';
    description: 'Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.';
    displayName: 'ISCO-2652 Concept Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      crosswalkEdges: $ObjectMetadata.Link<Isco2652CrosswalkEdge, true>;
      schemeEntry: $ObjectMetadata.Link<Isco2652SchemeEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'conceptNodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalLabel'
       */
      canonicalLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationCode'
       */
      classificationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HierarchyDepth'
       */
      hierarchyDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentConceptCode'
       */
      parentConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Isco2652ConceptNode';
    status: 'ACTIVE';
    titleProperty: 'conceptNodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Isco2652ConceptNode = {
  type: 'object',
  apiName: 'Isco2652ConceptNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'conceptNodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Isco2652ConceptNode',
  },
} satisfies Isco2652ConceptNode & { internalDoNotUseMetadata: { rid: string } } as Isco2652ConceptNode;
