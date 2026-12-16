import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateOccupancyReport {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedBy: {
      displayName: 'GeneratedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalConfirmedBookings: {
      displayName: 'TotalConfirmedBookings';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalOccupancyRate: {
      displayName: 'TotalOccupancyRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Produces a governed occupancy report for a property over a specified date range, respecting partner disclosure entitlements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly periodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalConfirmedBookings?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalOccupancyRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a governed occupancy report for a property over a specified date range, respecting partner disclosure entitlements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateOccupancyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateOccupancyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a governed occupancy report for a property over a specified date range, respecting partner disclosure entitlements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [generatedBy]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} periodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"integer">} [totalConfirmedBookings]
 * @param {ActionParam.PrimitiveType<"double">} [totalOccupancyRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateOccupancyReport extends ActionDefinition<generateOccupancyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateOccupancyReport';
    description: 'Produces a governed occupancy report for a property over a specified date range, respecting partner disclosure entitlements.';
    displayName: 'Generate Occupancy Report';
    modifiedEntities: {
      OccupancyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateOccupancyReport.ParamsDefinition;
    rid: 'ri.action.generate-occupancy-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-occupancy-report';

    signatures: generateOccupancyReport.Signatures;
  };
  apiName: 'generateOccupancyReport';
  type: 'action';
  unsanitizedApiName: 'generate-occupancy-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateOccupancyReport: generateOccupancyReport = {
  apiName: 'generateOccupancyReport',
  type: 'action',
  unsanitizedApiName: 'generate-occupancy-report',
  osdkMetadata: $osdkMetadata,
};
