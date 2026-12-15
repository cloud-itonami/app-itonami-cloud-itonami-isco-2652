import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureStudioSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    captureQuality: {
      displayName: 'CaptureQuality';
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
    equipmentSetup: {
      displayName: 'EquipmentSetup';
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
    isSafetyCritical: {
      displayName: 'IsSafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionDate: {
      displayName: 'SessionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record a new studio session performed by the robotics automation.
   */
  export interface Params {
    readonly captureQuality?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentSetup: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotOperatorId: ActionParam.PrimitiveType<'string'>;

    readonly sessionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new studio session performed by the robotics automation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureStudioSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureStudioSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new studio session performed by the robotics automation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [captureQuality]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentSetup
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCritical]
 * @param {ActionParam.PrimitiveType<"string">} robotOperatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureStudioSession extends ActionDefinition<captureStudioSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureStudioSession';
    description: 'Record a new studio session performed by the robotics automation.';
    displayName: 'Capture Studio Session';
    modifiedEntities: {
      StudioSession: {
        created: true;
        modified: false;
      };
    };
    parameters: captureStudioSession.ParamsDefinition;
    rid: 'ri.action.capture-studio-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-studio-session';

    signatures: captureStudioSession.Signatures;
  };
  apiName: 'captureStudioSession';
  type: 'action';
  unsanitizedApiName: 'capture-studio-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureStudioSession: captureStudioSession = {
  apiName: 'captureStudioSession',
  type: 'action',
  unsanitizedApiName: 'capture-studio-session',
  osdkMetadata: $osdkMetadata,
};
