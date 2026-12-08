import type { ComponentType } from 'react'

export type MenuSubItem = {
  label: string
  href: string
  badge?: string
}

export type MenuItem = {
  alertCount?: number
  icon: ComponentType
  label: string
  href: string
}

export type actionFunction = (prevState: any, formData: FormData) => Promise<{ message: string }>

export enum delegateRecommendation {
  Confirm = 'confirm',
  TransferFromSagicam = 'transfer_From_SAGICAM',
  TransferFromSagiEurope = 'transfer_From_SAGIEUROPE',
  TransferFromSAgiNigeria = 'transfer_From_SAGINIGERIA',
  TransferFromSagiGhana = 'transfer_From_SAGIGHANA',
  TransferFromSagiCoteDivoire = 'transfer_From_SAGICOTEDIVOIRE',
  TransferIn = 'transfer_In',
  TransferOut = 'transfer_Out'
}

export const delegateRecommendationOptions = [
  delegateRecommendation.Confirm,
  delegateRecommendation.TransferFromSagicam,
  delegateRecommendation.TransferFromSagiEurope,
  delegateRecommendation.TransferFromSAgiNigeria,
  delegateRecommendation.TransferFromSagiGhana,
  delegateRecommendation.TransferFromSagiCoteDivoire
] as const

export enum memberStatus {
  Pending = 'pending',
  Awaiting = 'awaiting_publication',
  Vested = 'vested',
  Delinquent = 'not_in_good_standing'
}

export const countryOfResidenceOptions = ['UNITED STATES', 'CANADA', 'MEXICO'] as const
export type CountryOfResidenceOption = (typeof countryOfResidenceOptions)[number]
export const defaultCountryOfResidence = countryOfResidenceOptions[0]
export const addMemberCountryOfResidenceOptions = [defaultCountryOfResidence] as const

export const getCountryOfResidenceDefault = (country?: string | null): CountryOfResidenceOption => {
  const normalizedCountry = country?.trim().toUpperCase()

  return countryOfResidenceOptions.includes(normalizedCountry as CountryOfResidenceOption)
    ? (normalizedCountry as CountryOfResidenceOption)
    : defaultCountryOfResidence
}

export type MemberType = {
  id: string
  clerkId: string
  firstName: string
  lastAndMiddleNames: string
  dateOfBirth: string
  countryOfResidence: string
  memberMatriculationNumber: string
  delegateRecommendation?: string
  memberStatus?: string
  nameOfBeneficiary?: string
  associationName: string
  associationCode: string
  createdAt: Date
  vestedAt?: Date | null
  updatedAt: Date
}

export type RemovedMemberType = {
  id: string
  originalMemberId?: string | null
  clerkId: string
  firstName: string
  lastAndMiddleNames: string
  dateOfBirth: string
  countryOfResidence: string
  memberMatriculationNumber: string
  registrationDate: string
  associationName?: string | null
  associationCode: string
  nameOfBeneficiary?: string | null
  delegateRecommendation?: string | null
  memberStatus?: string | null
  reasonForLeaving: string
  originalMemberCreatedAt?: Date | null
  createdAt: Date
  updatedAt: Date
}

export enum reasonForLeaving {
  NoReason = 'No Reason',
  Relocated = 'Moved out of USA',
  TooExpensive = 'Too Expensive',
  NotNeededAnymore = 'Not Interested Anymore'
}

export type DeceasedMemberType = {
  id: string
  originalMemberId?: string | null
  clerkId: string
  firstName: string
  lastAndMiddleNames: string
  contributionStatus: string
  registrationDate: string
  dateOfBirth?: string | null
  countryOfResidence: string
  memberMatriculationNumber: string
  nameOfBeneficiary?: string
  associationName: string
  associationCode?: string | null
  delegateRecommendation?: string | null
  memberStatus?: string | null
  originalMemberCreatedAt?: Date | null
  familyContactName?: string | null
  familyContactPhoneNumber?: string | null
  dateOfDeath: string
  placeOfDeath: string
  placeOfDeathCountry?: string | null
  hasApprovedDeathDocuments?: boolean
  hasRejectedDeathDocuments?: boolean
  hasSubmittedDeathDocuments?: boolean
  documentDeadlineStatus?: DeathDocumentDeadlineStatus
  createdAt: Date
  updatedAt: Date
}

export enum contributionStatus {
  review = 'Case_In_Review',
  denied = 'Contribution_Denied',
  underway = 'Contribution_Underway',
  completed = 'Contribution_Completed'
}

export const deceasedMemberUnitedStatesDocumentTypes = [
  'death_certificate',
  'deceased_id_card',
  'deceased_picture',
  'funeral_home_invoice',
  'funeral_program'
] as const

export const deceasedMemberInternationalDocumentTypes = [
  'ministry_certified_death_certificate',
  'social_security_death_report',
  'green_card_or_us_passport',
  'passport_visa_page',
  'trip_tickets',
  'funeral_program',
  'deceased_picture'
] as const

export const deceasedMemberDocumentTypes = [
  'death_certificate',
  'deceased_id_card',
  'deceased_picture',
  'funeral_home_invoice',
  'funeral_program',
  'ministry_certified_death_certificate',
  'social_security_death_report',
  'green_card_or_us_passport',
  'passport_visa_page',
  'trip_tickets'
] as const

export type DeceasedMemberDocumentType = (typeof deceasedMemberDocumentTypes)[number]

export const deceasedMemberDocumentLabels: Record<DeceasedMemberDocumentType, string> = {
  death_certificate: 'Death certificate',
  deceased_id_card: 'Deceased ID card',
  deceased_picture: 'Deceased picture(s)',
  funeral_home_invoice: 'Funeral Home invoice',
  funeral_program: 'Funeral program',
  green_card_or_us_passport: 'Copy of the deceased green card or US passport',
  ministry_certified_death_certificate:
    'Copy of death certificate certified by the Ministry of External Relations of the country of death',
  passport_visa_page: 'Visa page of the passport',
  social_security_death_report: 'Proof that the death has been reported to the Social Security Administration',
  trip_tickets: 'Copy of the deceased trip ticket(s)'
}

export const deceasedMemberDocumentStatuses = ['submitted', 'approved', 'rejected'] as const

export type DeceasedMemberDocumentStatus = (typeof deceasedMemberDocumentStatuses)[number]

export const deceasedMemberDocumentStatusLabels: Record<DeceasedMemberDocumentStatus, string> = {
  approved: 'Approved',
  rejected: 'Rejected',
  submitted: 'Submitted'
}

export type DeceasedMemberDocument = {
  id: string
  deceasedMemberId: string
  clerkId: string
  associationCode?: string | null
  documentType: string
  fileName: string
  mimeType: string
  fileSize: number
  status: string
  rejectionReason?: string | null
  createdAt: Date
  updatedAt: Date
}

const unitedStatesDeathCountryValues = new Set([
  'UNITED STATES',
  'UNITED STATES OF AMERICA',
  'USA',
  'US',
  'U.S.',
  'U.S.A.'
])

export const isUnitedStatesDeathCountry = (country?: string | null) => {
  const normalizedCountry = country?.trim().toUpperCase()

  return normalizedCountry ? unitedStatesDeathCountryValues.has(normalizedCountry) : false
}

export const getRequiredDeceasedMemberDocumentTypes = (
  deceasedMember: Pick<DeceasedMemberType, 'placeOfDeathCountry'>
): DeceasedMemberDocumentType[] => {
  const countryOfDeath = deceasedMember.placeOfDeathCountry?.trim()

  if (countryOfDeath && !isUnitedStatesDeathCountry(countryOfDeath)) {
    return [...deceasedMemberInternationalDocumentTypes]
  }

  return [...deceasedMemberUnitedStatesDocumentTypes]
}

export const hasApprovedRequiredDeceasedMemberDocuments = (
  deceasedMember: Pick<DeceasedMemberType, 'placeOfDeathCountry'> & {
    documents?: Pick<DeceasedMemberDocument, 'documentType' | 'status'>[]
  }
) => {
  const documentsByType = new Map(
    deceasedMember.documents?.map(document => [document.documentType, document.status]) ?? []
  )

  return getRequiredDeceasedMemberDocumentTypes(deceasedMember).every(
    documentType => documentsByType.get(documentType) === 'approved'
  )
}

export const deathDocumentDeadlineDays = 180

export const deathDocumentDeadlineStatuses = [
  'Completed',
  'Awaiting_Contribution',
  'Awaiting_Documents',
  'Expired'
] as const

export type DeathDocumentDeadlineStatus = (typeof deathDocumentDeadlineStatuses)[number]

const dayInMilliseconds = 24 * 60 * 60 * 1000

// Date of death is stored as MM/DD/YYYY (older rows may be ISO). Returns UTC midnight of that calendar day.
const parseDateOfDeath = (dateOfDeath: string) => {
  const usDate = dateOfDeath.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)

  if (usDate) return Date.UTC(Number(usDate[3]), Number(usDate[1]) - 1, Number(usDate[2]))

  const isoDate = dateOfDeath.trim().match(/^(\d{4})-(\d{2})-(\d{2})/)

  if (isoDate) return Date.UTC(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]))

  return null
}

// Whole days between the date of death and the day the death was announced (in the viewer's local time zone).
export const getDaysFromDeathToAnnouncement = (dateOfDeath: string, announcedAt: Date | string) => {
  const deathDay = parseDateOfDeath(dateOfDeath)
  const announced = new Date(announcedAt)

  if (deathDay === null || Number.isNaN(announced.getTime())) return null

  const announcedDay = Date.UTC(announced.getFullYear(), announced.getMonth(), announced.getDate())

  return Math.round((announcedDay - deathDay) / dayInMilliseconds)
}

// Completed: the contribution for this death is completed.
// Awaiting_Contribution: every required document was received (uploaded and not rejected) within 180 days of death.
// Awaiting_Documents: documents are still missing but the 180-day window is still open.
// Expired: the window closed before every required document was received.
export const getDeathDocumentDeadlineStatus = (
  deceasedMember: Pick<DeceasedMemberType, 'dateOfDeath' | 'placeOfDeathCountry'> & {
    contributionStatus?: string | null
    documents?: Pick<DeceasedMemberDocument, 'createdAt' | 'documentType' | 'status'>[]
  },
  now = new Date()
): DeathDocumentDeadlineStatus => {
  if (deceasedMember.contributionStatus === 'Contribution_Completed') return 'Completed'

  const deathDay = parseDateOfDeath(deceasedMember.dateOfDeath)
  const deadline = deathDay === null ? null : deathDay + (deathDocumentDeadlineDays + 1) * dayInMilliseconds
  const documentsByType = new Map(deceasedMember.documents?.map(document => [document.documentType, document]) ?? [])

  const requiredDocuments = getRequiredDeceasedMemberDocumentTypes(deceasedMember).map(documentType =>
    documentsByType.get(documentType)
  )

  const allReceived = requiredDocuments.every(document => document && document.status !== 'rejected')

  if (allReceived) {
    const lastReceivedAt = Math.max(...requiredDocuments.map(document => new Date(document!.createdAt).getTime()))

    return deadline === null || lastReceivedAt < deadline ? 'Awaiting_Contribution' : 'Expired'
  }

  return deadline === null || now.getTime() < deadline ? 'Awaiting_Documents' : 'Expired'
}

export type DeceasedMemberWithDocuments = DeceasedMemberType & {
  documents: DeceasedMemberDocument[]
}

export const nameChangeRequestReasons = ['typo_or_error', 'legal_document'] as const

export type NameChangeRequestReason = (typeof nameChangeRequestReasons)[number]

export const nameChangeRequestReasonLabels: Record<NameChangeRequestReason, string> = {
  legal_document: 'Legal document',
  typo_or_error: 'Typo or correction'
}

export const nameChangeRequestStatuses = ['submitted', 'documentation_requested', 'approved', 'rejected'] as const

export type NameChangeRequestStatus = (typeof nameChangeRequestStatuses)[number]

export const nameChangeRequestStatusLabels: Record<NameChangeRequestStatus, string> = {
  approved: 'Approved',
  documentation_requested: 'Documentation requested',
  rejected: 'Rejected',
  submitted: 'Submitted'
}

export const memberTransferRequestStatuses = [
  'admin_initiated',
  'receiving_delegate_pending',
  'initiating_delegate_approved',
  'receiving_delegate_approved',
  'receiving_delegate_rejected',
  'admin_approved',
  'admin_rejected',
  'cancelled'
] as const

export type MemberTransferRequestStatus = (typeof memberTransferRequestStatuses)[number]

export const memberTransferRequestStatusLabels: Record<MemberTransferRequestStatus, string> = {
  admin_initiated: 'Admin initiated - delegate release pending',
  admin_approved: 'Admin approved',
  admin_rejected: 'Admin rejected',
  cancelled: 'Cancelled',
  initiating_delegate_approved: 'Receiving delegate approval pending',
  receiving_delegate_approved: 'Both delegates approved',
  receiving_delegate_pending: 'Delegate release pending',
  receiving_delegate_rejected: 'Delegate rejected'
}

export type DashboardActivityLogMovedMember = {
  associationCode: string
  memberMatriculationNumber: string
  name: string
}

export type DashboardActivityLogRow = {
  action: string
  actorEmail: string
  associationCode: string
  associationLabel: string
  createdAt: string
  dashboardScope: string
  entityId: string
  entityType: string
  id: string
  movedMembers: DashboardActivityLogMovedMember[]
  summary: string
}

export const delegateIssueNoteStatuses = ['open', 'resolved'] as const

export type DelegateIssueNoteStatus = (typeof delegateIssueNoteStatuses)[number]

export const delegateIssueNoteStatusLabels: Record<DelegateIssueNoteStatus, string> = {
  open: 'Open',
  resolved: 'Resolved'
}

export const delegateIssueNotePriorities = ['normal', 'urgent'] as const

export type DelegateIssueNotePriority = (typeof delegateIssueNotePriorities)[number]

export const delegateIssueNotePriorityLabels: Record<DelegateIssueNotePriority, string> = {
  normal: 'Normal',
  urgent: 'Urgent'
}

export const delegateIssueNoteRoles = ['admin', 'delegate'] as const

export type DelegateIssueNoteRole = (typeof delegateIssueNoteRoles)[number]
