import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5590 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAccommodationProperty = defineObject({
  apiName: "AccommodationProperty",
  displayName: "Accommodation Property",
  pluralDisplayName: "Accommodation Propertys",
  description: "A registered physical property classified under ISIC 5590 (hostel, guesthouse, camping cabin, or dormitory), distinct from hotels and whole-home short-term rental.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyName: str(),
    isicCode: str(),
    propertyType: str(),
    maxOccupancy: int(),
    licenseExpiryDate: ts(),
    fireSafetyCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingRequest = defineObject({
  apiName: "BookingRequest",
  displayName: "Booking Request",
  pluralDisplayName: "Booking Requests",
  description: "An incoming reservation request submitted by a guest or booking partner, pending governor validation and confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guestName: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    partySize: int(),
    status: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOccupancyRecord = defineObject({
  apiName: "OccupancyRecord",
  displayName: "Occupancy Record",
  pluralDisplayName: "Occupancy Records",
  description: "A confirmed occupancy entry tracking bed/unit usage for a specific date range, used for capacity-overbooking detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bedUnitId: str(),
    occupantCount: int(),
    startDate: ts(),
    endDate: ts(),
    confirmedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingPartner = defineObject({
  apiName: "BookingPartner",
  displayName: "Booking Partner",
  pluralDisplayName: "Booking Partners",
  description: "An external booking platform or agency that submits reservation requests and receives governed occupancy reports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partnerName: str(),
    partnerTier: str(),
    disclosureEntitlement: bool(),
    apiEndpoint: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A single validation check executed by the StayGovernor before confirming a booking, covering capacity, licensing, provenance, and RBAC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkType: str(),
    passed: bool(),
    evaluatedAt: ts(),
    detailMessage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOccupancyReport = defineObject({
  apiName: "OccupancyReport",
  displayName: "Occupancy Report",
  pluralDisplayName: "Occupancy Reports",
  description: "A governed report summarizing occupancy data for a property over a date range, distributed only to disclosure-entitled partners.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    periodStart: ts(),
    periodEnd: ts(),
    totalOccupancyRate: dbl(),
    totalConfirmedBookings: int(),
    generatedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPropertyHasBookingRequests = defineLink({
  apiName: "propertyHasBookingRequests",
  one: {
    object: objAccommodationProperty,
    metadata: {
      apiName: "bookingRequests",
      displayName: "bookingRequests",
      pluralDisplayName: "bookingRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingRequest,
    metadata: {
      apiName: "propertyRef",
      displayName: "propertyRef",
      pluralDisplayName: "propertyRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingRequestHasOccupancyRecords = defineLink({
  apiName: "bookingRequestHasOccupancyRecords",
  one: {
    object: objBookingRequest,
    metadata: {
      apiName: "occupancyRecords",
      displayName: "occupancyRecords",
      pluralDisplayName: "occupancyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOccupancyRecord,
    metadata: {
      apiName: "bookingRequest",
      displayName: "bookingRequest",
      pluralDisplayName: "bookingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingPartnerSubmitsRequests = defineLink({
  apiName: "bookingPartnerSubmitsRequests",
  one: {
    object: objBookingPartner,
    metadata: {
      apiName: "submittedRequests",
      displayName: "submittedRequests",
      pluralDisplayName: "submittedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingRequest,
    metadata: {
      apiName: "submittingPartner",
      displayName: "submittingPartner",
      pluralDisplayName: "submittingPartner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingRequestTriggersGovernorChecks = defineLink({
  apiName: "bookingRequestTriggersGovernorChecks",
  one: {
    object: objBookingRequest,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "triggeringRequest",
      displayName: "triggeringRequest",
      pluralDisplayName: "triggeringRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPropertyGeneratesOccupancyReports = defineLink({
  apiName: "propertyGeneratesOccupancyReports",
  one: {
    object: objAccommodationProperty,
    metadata: {
      apiName: "occupancyReports",
      displayName: "occupancyReports",
      pluralDisplayName: "occupancyReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOccupancyReport,
    metadata: {
      apiName: "sourceProperty",
      displayName: "sourceProperty",
      pluralDisplayName: "sourceProperty",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAccommodationProperty = defineCreateObjectAction({
  objectType: objAccommodationProperty,
  apiName: "register-accommodation-property",
  displayName: "Register Accommodation Property",
  description: "Registers a new hostel, guesthouse, camping cabin, or dormitory property into the ontology with license and fire-safety metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    propertyName: reqStr(),
    isicCode: reqStr(),
    propertyType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitBookingRequest = defineCreateObjectAction({
  objectType: objBookingRequest,
  apiName: "submit-booking-request",
  displayName: "Submit Booking Request",
  description: "Creates a new booking request from a guest or booking partner, initiating the governor validation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guestName: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmBookingWithGovernor = defineCreateObjectAction({
  objectType: objBookingRequest,
  apiName: "confirm-booking-with-governor",
  displayName: "Confirm Booking via Governor",
  description: "Runs all eight governor checks (capacity, license, provenance, RBAC, etc.) and confirms or rejects the booking request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guestName: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateOccupancyReport = defineCreateObjectAction({
  objectType: objOccupancyReport,
  apiName: "generate-occupancy-report",
  displayName: "Generate Occupancy Report",
  description: "Produces a governed occupancy report for a property over a specified date range, respecting partner disclosure entitlements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokePartnerDisclosure = defineCreateObjectAction({
  objectType: objBookingPartner,
  apiName: "revoke-partner-disclosure",
  displayName: "Revoke Partner Disclosure Entitlement",
  description: "Removes a booking partner's entitlement to receive governed occupancy reports.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partnerName: reqStr(),
    partnerTier: reqStr(),
    disclosureEntitlement: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
