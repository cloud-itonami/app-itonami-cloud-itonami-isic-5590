import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmBookingWithGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkInDate: {
      displayName: 'CheckInDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutDate: {
      displayName: 'CheckOutDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    guestName: {
      displayName: 'GuestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partySize: {
      displayName: 'PartySize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
   * Runs all eight governor checks (capacity, license, provenance, RBAC, etc.) and confirms or rejects the booking request.
   */
  export interface Params {
    readonly checkInDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestName: ActionParam.PrimitiveType<'string'>;

    readonly partySize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs all eight governor checks (capacity, license, provenance, RBAC, etc.) and confirms or rejects the booking request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmBookingWithGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmBookingWithGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs all eight governor checks (capacity, license, provenance, RBAC, etc.) and confirms or rejects the booking request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInDate
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestName
 * @param {ActionParam.PrimitiveType<"integer">} [partySize]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmBookingWithGovernor extends ActionDefinition<confirmBookingWithGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmBookingWithGovernor';
    description: 'Runs all eight governor checks (capacity, license, provenance, RBAC, etc.) and confirms or rejects the booking request.';
    displayName: 'Confirm Booking via Governor';
    modifiedEntities: {
      BookingRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmBookingWithGovernor.ParamsDefinition;
    rid: 'ri.action.confirm-booking-with-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-booking-with-governor';

    signatures: confirmBookingWithGovernor.Signatures;
  };
  apiName: 'confirmBookingWithGovernor';
  type: 'action';
  unsanitizedApiName: 'confirm-booking-with-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmBookingWithGovernor: confirmBookingWithGovernor = {
  apiName: 'confirmBookingWithGovernor',
  type: 'action',
  unsanitizedApiName: 'confirm-booking-with-governor',
  osdkMetadata: $osdkMetadata,
};
