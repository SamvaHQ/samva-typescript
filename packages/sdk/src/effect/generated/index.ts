// Auto-generated from OpenAPI; do not edit.

import { HttpApi, HttpApiGroup, OpenApi } from "effect/http-api";

import {
  AccountsListEndpoint,
  AccountsGetEndpoint,
  AccountsRemoveEndpoint,
  AccountsCheckEndpoint,
  AccountsConnectEndpoint,
  AccountsListContactConnectionsEndpoint,
} from "./accounts";
import {
  AgentsListEndpoint,
  AgentsCreateEndpoint,
  AgentsGetEndpoint,
  AgentsRemoveEndpoint,
  AgentsUpdateEndpoint,
  AgentsContinueOnAutoEndpoint,
  AgentsReplaceDraftEndpoint,
  AgentsGetProcedureRunEndpoint,
  AgentsListProceduresEndpoint,
  AgentsGetProcedureEndpoint,
  AgentsStartProcedureRunEndpoint,
  AgentsPublishEndpoint,
  AgentsPublishReviewEndpoint,
  AgentsReadinessEndpoint,
  AgentsRerunTestsEndpoint,
  AgentsListVersionsEndpoint,
  AgentsPublishVersionEndpoint,
  AgentsGetVersionEndpoint,
  AgentsListModelsEndpoint,
} from "./agents";
import {
  AnalyticsGetChannelStatsEndpoint,
  AnalyticsGetDeliveryMetricsEndpoint,
  AnalyticsExportDataEndpoint,
  AnalyticsGetHourlyDistributionEndpoint,
  AnalyticsGetStatsEndpoint,
  AnalyticsGetTopContactsEndpoint,
} from "./analytics";
import {
  AnsweringGetHoursEndpoint,
  AnsweringReplaceHoursEndpoint,
  AnsweringPreviewEndpoint,
  AnsweringListRoutesEndpoint,
  AnsweringGetRouteEndpoint,
  AnsweringReplaceRouteEndpoint,
  AnsweringReturnToSingleEndpoint,
} from "./answering";
import {
  ApiKeysListEndpoint,
  ApiKeysCreateEndpoint,
  ApiKeysGetEndpoint,
  ApiKeysUpdateEndpoint,
  ApiKeysGetActivityEndpoint,
  ApiKeysRevokeEndpoint,
  ApiKeysRotateEndpoint,
  ApiKeysGetStatsEndpoint,
} from "./api-keys";
import {
  AttachmentsListEndpoint,
  AttachmentsGetByIdEndpoint,
  AttachmentsRemoveEndpoint,
  AttachmentsDownloadUrlEndpoint,
} from "./attachments";
import {
  BrandsListEndpoint,
  BrandsCreateEndpoint,
  BrandsGetEndpoint,
  BrandsRemoveEndpoint,
  BrandsUpdateEndpoint,
  BrandsSetDefaultEndpoint,
} from "./brands";
import {
  CallsListEndpoint,
  CallsPlaceEndpoint,
  CallsGetEndpoint,
  CallsCancelEndpoint,
  CallsGetRecordingEndpoint,
  CallsListHistoryEndpoint,
  CallsGetHistoryEndpoint,
} from "./calls";
import {
  CampaignDraftsListEndpoint,
  CampaignDraftsCreateEndpoint,
  CampaignDraftsGetEndpoint,
  CampaignDraftsReplaceEndpoint,
  CampaignDraftsDiscardEndpoint,
  CampaignDraftsPrepareEndpoint,
} from "./campaign-drafts";
import {
  CampaignsListEndpoint,
  CampaignsCreateEndpoint,
  CampaignsGetEndpoint,
  CampaignsUpdateEndpoint,
  CampaignsArchiveEndpoint,
  CampaignsExcludeRecipientsEndpoint,
  CampaignsReviewRunEndpoint,
  CampaignsListRunsEndpoint,
  CampaignsScheduleRunEndpoint,
  CampaignsGetRunEndpoint,
  CampaignsCancelRunEndpoint,
  CampaignsPauseRunEndpoint,
  CampaignsListRecipientsEndpoint,
  CampaignsGetRunReportEndpoint,
  CampaignsResumeRunEndpoint,
  CampaignsEstimateAudienceEndpoint,
  CampaignsPreviewEndpoint,
  CampaignsSendTestEndpoint,
} from "./campaigns";
import { ContactEventsListEventsEndpoint } from "./contact-events";
import {
  ContactGroupsListEndpoint,
  ContactGroupsCreateEndpoint,
  ContactGroupsGetByIdEndpoint,
  ContactGroupsRemoveEndpoint,
  ContactGroupsUpdateEndpoint,
  ContactGroupsEvaluateDynamicEndpoint,
  ContactGroupsGetMembersEndpoint,
  ContactGroupsAddMembersEndpoint,
  ContactGroupsRemoveMembersEndpoint,
  ContactGroupsPreviewEndpoint,
} from "./contact-groups";
import {
  ContactsListEndpoint,
  ContactsCreateEndpoint,
  ContactsGetEndpoint,
  ContactsRemoveEndpoint,
  ContactsUpdateEndpoint,
  ContactsGetActivityTimelineEndpoint,
  ContactsGetEngagementEndpoint,
  ContactsGetGroupMembershipsEndpoint,
  ContactsAddIdentityEndpoint,
  ContactsRemoveIdentityEndpoint,
  ContactsSetConsentEndpoint,
  ContactsMergeEndpoint,
  ContactsMergeByConnectionEndpoint,
  ContactsAddTagsEndpoint,
  ContactsRemoveTagsEndpoint,
  ContactsBulkDeleteEndpoint,
  ContactsBulkUpdateStatusEndpoint,
  ContactsBulkUpdateTagsEndpoint,
  ContactsExportEndpoint,
  ContactsFindEndpoint,
  ContactsFindOrCreateEndpoint,
  ContactsStartImportEndpoint,
  ContactsGetImportJobEndpoint,
  ContactsPlanImportEndpoint,
} from "./contacts";
import {
  ConversationsListEndpoint,
  ConversationsCreateEndpoint,
  ConversationsGetByIdEndpoint,
  ConversationsUpdateEndpoint,
  ConversationsAddCategoriesEndpoint,
  ConversationsRemoveCategoriesEndpoint,
  ConversationsAddChannelsEndpoint,
  ConversationsRemoveChannelsEndpoint,
  ConversationsAddContactsEndpoint,
  ConversationsRemoveContactsEndpoint,
  ConversationsListMessagesEndpoint,
  ConversationsAddTagsEndpoint,
  ConversationsRemoveTagsEndpoint,
} from "./conversations";
import {
  CustomFieldsListEndpoint,
  CustomFieldsCreateEndpoint,
  CustomFieldsRemoveEndpoint,
  CustomFieldsUpdateEndpoint,
} from "./custom-fields";
import {
  EmailListBlocksEndpoint,
  EmailAddBlockEndpoint,
  EmailRemoveBlockEndpoint,
  EmailUpdateBlockEndpoint,
  EmailCheckBlockedEndpoint,
  EmailGetBlockLogsEndpoint,
  EmailGetCatchAllConfigEndpoint,
  EmailUpdateCatchAllConfigEndpoint,
  EmailGetCatchAllStatsEndpoint,
  EmailListDomainsEndpoint,
  EmailAddDomainEndpoint,
  EmailGetDomainByIdEndpoint,
  EmailRemoveDomainEndpoint,
  EmailUpdateDomainConfigEndpoint,
  EmailGetCustomTrackingEndpoint,
  EmailEnableCustomTrackingEndpoint,
  EmailDisableCustomTrackingEndpoint,
  EmailGetCustomTrackingDomainConnectEndpoint,
  EmailBuildCustomTrackingDomainConnectApplyUrlEndpoint,
  EmailCompleteCustomTrackingDomainConnectEndpoint,
  EmailRecheckCustomTrackingEndpoint,
  EmailSetDefaultDomainEndpoint,
  EmailGetDeliverabilityInsightsEndpoint,
  EmailDisableCatchAllEndpoint,
  EmailGetDomainConnectEndpoint,
  EmailBuildDomainConnectApplyUrlEndpoint,
  EmailCompleteDomainConnectEndpoint,
  EmailEnableCatchAllEndpoint,
  EmailEnableReceivingEndpoint,
  EmailGetReceivingStatusEndpoint,
  EmailDetectRegistrarEndpoint,
  EmailRotateDomainDkimEndpoint,
  EmailGetDomainVerificationEndpoint,
  EmailAdvanceDomainVerificationEndpoint,
  EmailGetDomainWarmingEndpoint,
  EmailCreateDomainWarmingPlanEndpoint,
  EmailCancelDomainWarmingBatchEndpoint,
  EmailCompleteDomainWarmingEndpoint,
  EmailPauseDomainWarmingEndpoint,
  EmailUpdateDomainWarmingPolicyEndpoint,
  EmailResumeDomainWarmingEndpoint,
  EmailListForwardingRulesEndpoint,
  EmailCreateForwardingRuleEndpoint,
  EmailDeleteForwardingRuleEndpoint,
  EmailUpdateForwardingRuleEndpoint,
  EmailGetForwardingLogEndpoint,
  EmailGetOnboardingReviewEndpoint,
  EmailReapplyOnboardingReviewEndpoint,
  EmailRespondToOnboardingInformationRequestEndpoint,
  EmailListSendersEndpoint,
  EmailAddSenderEndpoint,
  EmailGetSenderEndpoint,
  EmailRemoveSenderEndpoint,
  EmailUpdateSenderEndpoint,
  EmailSetDefaultSenderEndpoint,
  EmailCheckSenderVerificationEndpoint,
  EmailGetStatsEndpoint,
  EmailListSuppressionsEndpoint,
  EmailRemoveSuppressionEndpoint,
  EmailCountSuppressionsEndpoint,
  EmailGetTrackingDefaultsEndpoint,
  EmailUpdateTrackingDefaultsEndpoint,
  EmailGetRecipientTrackingPreferenceEndpoint,
  EmailUpdateRecipientTrackingPreferenceEndpoint,
} from "./email";
import { EventsCreateEndpoint, EventsBatchEndpoint } from "./events";
import { FeedbackSendEndpoint } from "./feedback";
import {
  IntegrationsListEndpoint,
  IntegrationsInstallEndpoint,
  IntegrationsGetEndpoint,
  IntegrationsRemoveEndpoint,
  IntegrationsUpdateEndpoint,
  IntegrationsListCalendarsEndpoint,
  IntegrationsListToolsEndpoint,
  IntegrationsReadToolEndpoint,
} from "./integrations";
import {
  IntegrationCatalogListEndpoint,
  IntegrationCatalogPrepareEndpoint,
  IntegrationCatalogSearchEndpoint,
} from "./integrations-catalog";
import {
  JourneysListEndpoint,
  JourneysCreateEndpoint,
  JourneysGetEndpoint,
  JourneysRemoveEndpoint,
  JourneysUpdateEndpoint,
  JourneysArchiveEndpoint,
  JourneysReplaceDraftEndpoint,
  JourneysPauseEndpoint,
  JourneysPublishEndpoint,
  JourneysResumeEndpoint,
  JourneysListRunsEndpoint,
  JourneysGetRunEndpoint,
  JourneysSimulateEndpoint,
  JourneysStatsEndpoint,
  JourneysGetVersionEndpoint,
} from "./journeys";
import { LogsListEndpoint, LogsGetEndpoint } from "./logs";
import {
  MailboxesListEndpoint,
  MailboxesCreateEndpoint,
  MailboxesGetEndpoint,
  MailboxesRemoveEndpoint,
  MailboxesUpdateEndpoint,
  MailboxesListActionsEndpoint,
  MailboxesGetActionEndpoint,
  MailboxesApproveActionEndpoint,
  MailboxesCancelActionEndpoint,
  MailboxesDenyActionEndpoint,
  MailboxesRetryActionEndpoint,
  MailboxesPreviewSendReviewEndpoint,
  MailboxesRequestSendReviewEndpoint,
  MailboxesDismissStoppedSendEndpoint,
  MailboxesEditStoppedSendEndpoint,
  MailboxesWithdrawSendReviewEndpoint,
  MailboxesListAddressesEndpoint,
  MailboxesGetAgentActivityEndpoint,
  MailboxesListAutomatedSendsEndpoint,
  MailboxesGetAutomatedSendEndpoint,
  MailboxesWriteDraftEndpoint,
  MailboxesListDraftsEndpoint,
  MailboxesCreateDraftEndpoint,
  MailboxesGetDraftEndpoint,
  MailboxesDeleteDraftEndpoint,
  MailboxesUpdateDraftEndpoint,
  MailboxesGetDraftDesignEndpoint,
  MailboxesUpdateDraftDesignEndpoint,
  MailboxesSuggestDraftFieldEndpoint,
  MailboxesApplyDraftTemplateEndpoint,
  MailboxesScheduleDraftEndpoint,
  MailboxesListDraftScheduledCopiesEndpoint,
  MailboxesSendDraftEndpoint,
  MailboxesChangeDraftSenderEndpoint,
  MailboxesCreateEndpointEndpoint,
  MailboxesRemoveEndpointEndpoint,
  MailboxesUpdateEndpointEndpoint,
  MailboxesListEventsEndpoint,
  MailboxesListFoldersEndpoint,
  MailboxesListGrantsEndpoint,
  MailboxesCreateGrantEndpoint,
  MailboxesRevokeGrantEndpoint,
  MailboxesUpdateGrantEndpoint,
  MailboxesListImportsEndpoint,
  MailboxesGetImportEndpoint,
  MailboxesDiscardImportEndpoint,
  MailboxesStartImportEndpoint,
  MailboxesDiscardImportUploadEndpoint,
  MailboxesCompleteImportUploadEndpoint,
  MailboxesSignImportUploadPartsEndpoint,
  MailboxesCreateImportUploadEndpoint,
  MailboxesListInvitesEndpoint,
  MailboxesListLabelsEndpoint,
  MailboxesCreateLabelEndpoint,
  MailboxesDeleteLabelEndpoint,
  MailboxesUpdateLabelEndpoint,
  MailboxesSendMessageEndpoint,
  MailboxesGetMessageEndpoint,
  MailboxesGetMessageAttachmentEndpoint,
  MailboxesCopyMessageAttachmentEndpoint,
  MailboxesForwardEndpoint,
  MailboxesGetMessageRawEndpoint,
  MailboxesReplyEndpoint,
  MailboxesReplyAllEndpoint,
  MailboxesRsvpEndpoint,
  MailboxesPauseEndpoint,
  MailboxesResumeEndpoint,
  MailboxesListScheduledSendsEndpoint,
  MailboxesUnscheduleSendEndpoint,
  MailboxesRescheduleSendEndpoint,
  MailboxesSendScheduledNowEndpoint,
  MailboxesGetSendingStatusEndpoint,
  MailboxesEmptySpamEndpoint,
  MailboxesListSpamHeldEndpoint,
  MailboxesDiscardSpamHeldEndpoint,
  MailboxesListThreadsEndpoint,
  MailboxesGetThreadEndpoint,
  MailboxesDeleteThreadEndpoint,
  MailboxesUpdateThreadEndpoint,
  MailboxesGetThreadContentEndpoint,
  MailboxesListThreadFilterApplicationsEndpoint,
  MailboxesAddThreadLabelsEndpoint,
  MailboxesRemoveThreadLabelsEndpoint,
  MailboxesListThreadMessagesEndpoint,
  MailboxesListThreadNotesEndpoint,
  MailboxesCreateNoteEndpoint,
  MailboxesDeleteNoteEndpoint,
  MailboxesUpdateNoteEndpoint,
  MailboxesGetThreadReaderEndpoint,
  MailboxesUnsubscribeThreadEndpoint,
  MailboxesEmptyTrashEndpoint,
  MailboxesListOrganizationDraftsEndpoint,
  MailboxesListFiltersEndpoint,
  MailboxesCreateFilterEndpoint,
  MailboxesUpdateFilterEndpoint,
  MailboxesDeleteFilterEndpoint,
  MailboxesApplyFilterEndpoint,
  MailboxesListFilterCatchesEndpoint,
  MailboxesCorrectFilterApplicationEndpoint,
  MailboxesUndoFilterCorrectionEndpoint,
  MailboxesPreviewSavedFilterEndpoint,
  MailboxesTurnOnFilterEndpoint,
  MailboxesListBundlesEndpoint,
  MailboxesOpenBundleEndpoint,
  MailboxesDraftFilterEndpoint,
  MailboxesImportGmailFiltersEndpoint,
  MailboxesPreviewGmailFilterImportEndpoint,
  MailboxesListFilterHealthEndpoint,
  MailboxesReorderFiltersEndpoint,
  MailboxesPreviewFilterEndpoint,
  MailboxesGetFilterRunEndpoint,
  MailboxesUndoFilterRunEndpoint,
  MailboxesListFilterSuggestionsEndpoint,
  MailboxesProposeFilterEndpoint,
  MailboxesAcceptFilterSuggestionEndpoint,
  MailboxesDismissFilterSuggestionEndpoint,
  MailboxesListFollowUpsEndpoint,
  MailboxesCreateFollowUpEndpoint,
  MailboxesGetFollowUpEndpoint,
  MailboxesUpdateFollowUpEndpoint,
  MailboxesListIdentitiesEndpoint,
  MailboxesGetNeedsYouEndpoint,
  MailboxesListSplitsEndpoint,
  MailboxesCreateSplitEndpoint,
  MailboxesUpdateSplitEndpoint,
  MailboxesDeleteSplitEndpoint,
  MailboxesCountSplitsEndpoint,
  MailboxesListOrganizationThreadsEndpoint,
  MailboxesBatchGetThreadsEndpoint,
  MailboxesListWaitingEndpoint,
} from "./mailboxes";
import {
  MediaCreateEndpoint,
  MediaGetByIdEndpoint,
  MediaRemoveEndpoint,
  MediaCompleteEndpoint,
  MediaDownloadUrlEndpoint,
} from "./media";
import {
  MessagesListEndpoint,
  MessagesSendEndpoint,
  MessagesGetEndpoint,
  MessagesRemoveEndpoint,
  MessagesGetContentEndpoint,
  MessagesListDeliveriesEndpoint,
  MessagesGetEmailEndpoint,
  MessagesGetEventsEndpoint,
  MessagesGetStatusEndpoint,
  MessagesValidateEmailEndpoint,
} from "./messages";
import {
  NamespacesListEndpoint,
  NamespacesCreateEndpoint,
  NamespacesGetEndpoint,
  NamespacesRemoveEndpoint,
  NamespacesUpdateEndpoint,
  NamespacesListPortalLinksEndpoint,
  NamespacesCreatePortalLinkEndpoint,
  NamespacesRevokePortalLinkEndpoint,
  NamespacesAssignResourceEndpoint,
  NamespacesRemoveResourceEndpoint,
  NamespacesGetUsageEndpoint,
} from "./namespaces";
import {
  NewsletterDomainsListEndpoint,
  NewsletterDomainsAddEndpoint,
  NewsletterDomainsGetEndpoint,
  NewsletterDomainsRemoveEndpoint,
} from "./newsletter-domains";
import {
  NewsletterIssuesListEndpoint,
  NewsletterIssuesCreateEndpoint,
  NewsletterIssuesUpdateEndpoint,
  NewsletterIssuesCheckEndpoint,
  NewsletterIssuesGetEndpoint,
  NewsletterIssuesHeadEndpoint,
  NewsletterIssuesHistoryEndpoint,
  NewsletterIssuesRemoveEndpoint,
  NewsletterIssuesRenderEndpoint,
  NewsletterIssuesRestoreEndpoint,
  NewsletterIssuesSaveEndpoint,
  NewsletterIssuesVersionEndpoint,
  NewsletterIssuesVersionsEndpoint,
  NewsletterIssuesRenderVersionEndpoint,
  NewsletterIssuesOpenEndpoint,
} from "./newsletter-issues";
import {
  NewslettersListEndpoint,
  NewslettersCreateEndpoint,
  NewslettersGetEndpoint,
  NewslettersRemoveEndpoint,
  NewslettersUpdateEndpoint,
} from "./newsletters";
import {
  OperationsListEndpoint,
  OperationsGetEndpoint,
  OperationsRetryEndpoint,
} from "./operations";
import {
  OrganizationsCreateEndpoint,
  OrganizationsGetEndpoint,
  OrganizationsUpdateEndpoint,
  OrganizationsCreateAvatarUploadEndpoint,
  OrganizationsGetProfileEndpoint,
  OrganizationsDeleteEndpoint,
  OrganizationsAssignPersonalMailboxEndpoint,
  OrganizationsInviteMemberEndpoint,
  OrganizationsGetPersonalMailboxAddressOptionsEndpoint,
  OrganizationsListPersonalMailboxAssignmentsEndpoint,
  OrganizationsGetTrustTierEndpoint,
  OrganizationsGetUsageEndpoint,
} from "./organizations";
import {
  PhoneNumbersListPhoneNumbersEndpoint,
  PhoneNumbersPurchaseNumberEndpoint,
  PhoneNumbersGetPhoneNumberEndpoint,
  PhoneNumbersReleasePhoneNumberEndpoint,
  PhoneNumbersGetPhoneNumberAnsweringEndpoint,
  PhoneNumbersSetPhoneNumberVoiceEndpoint,
  PhoneNumbersSearchAvailableNumbersEndpoint,
} from "./phone-numbers";
import {
  PoliciesGetPolicyEndpoint,
  PoliciesSetPolicyEndpoint,
  PoliciesDeletePolicyEndpoint,
} from "./policies";
import {
  ScheduledMessagesListEndpoint,
  ScheduledMessagesCreateEndpoint,
  ScheduledMessagesGetEndpoint,
  ScheduledMessagesCancelEndpoint,
  ScheduledMessagesResumeEndpoint,
} from "./scheduled-messages";
import { SubscriptionsSubscribeEndpoint } from "./subscriptions";
import {
  TemplateRegistrationsListEndpoint,
  TemplateRegistrationsSubmitEndpoint,
  TemplateRegistrationsGetEndpoint,
} from "./template-registrations";
import {
  TemplateSectionsListEndpoint,
  TemplateSectionsCreateEndpoint,
  TemplateSectionsDeleteEndpoint,
  TemplateSectionsRenameEndpoint,
  TemplateSectionsInsertEndpoint,
} from "./template-sections";
import {
  TemplateShareLinksGetEndpoint,
  TemplateShareLinksCreateEndpoint,
  TemplateShareLinksDeleteEndpoint,
  TemplateShareLinksRenameEndpoint,
  TemplateShareLinksUpdateEndpoint,
} from "./template-share-links";
import {
  TemplatesListEndpoint,
  TemplatesCreateEndpoint,
  TemplatesGetByIdEndpoint,
  TemplatesDeleteEndpoint,
  TemplatesUpdateEndpoint,
  TemplatesDuplicateEndpoint,
  TemplatesListInputContractsEndpoint,
  TemplatesGetInputContractEndpoint,
  TemplatesListPublicationsEndpoint,
  TemplatesPublishEndpoint,
  TemplatesGetPublicationEndpoint,
  TemplatesRenderPublicationEndpoint,
  TemplatesGetGitRepositoryEndpoint,
  TemplatesIssueGitCredentialEndpoint,
  TemplatesGetTransferEndpoint,
  TemplatesTransferEndpoint,
  TemplatesPreviewTransferEndpoint,
  TemplatesResumeTransferEndpoint,
  TemplatesOpenWorkspaceEndpoint,
  TemplatesPatchWorkspaceEndpoint,
  TemplatesPutWorkspaceAssetEndpoint,
  TemplatesCheckWorkspaceEndpoint,
  TemplatesResolveWorkspaceConflictEndpoint,
  TemplatesDiffWorkspaceEndpoint,
  TemplatesRenderWorkspaceFixtureEndpoint,
  TemplatesWorkspaceHistoryEndpoint,
  TemplatesAttachWorkspaceResourceEndpoint,
  TemplatesRemoveWorkspaceResourceEndpoint,
  TemplatesRestoreWorkspaceEndpoint,
  TemplatesSaveWorkspaceEndpoint,
  TemplatesListFamiliesEndpoint,
  TemplatesCreateFamilyEndpoint,
  TemplatesGetFamilyEndpoint,
  TemplatesDeleteFamilyEndpoint,
  TemplatesRenameFamilyEndpoint,
  TemplatesAttachFamilyMemberEndpoint,
  TemplatesDetachFamilyMemberEndpoint,
  TemplatesCreateFamilyFromTemplateEndpoint,
  TemplatesCreateFromBriefEndpoint,
  TemplatesCreateFromWebsiteEndpoint,
  TemplatesListProjectsEndpoint,
  TemplatesGetProjectEndpoint,
  TemplatesDeleteProjectEndpoint,
  TemplatesPreviewProjectArchiveEndpoint,
  TemplatesArchiveProjectEndpoint,
  TemplatesAddEntryEndpoint,
  TemplatesProjectHistoryEndpoint,
  TemplatesRestoreProjectEndpoint,
  TemplatesSuggestStartersEndpoint,
} from "./templates";
import {
  TopicFormsListEndpoint,
  TopicFormsCreateEndpoint,
  TopicFormsGetEndpoint,
  TopicFormsRemoveEndpoint,
  TopicFormsUpdateEndpoint,
} from "./topic-forms";
import {
  TopicsListEndpoint,
  TopicsCreateEndpoint,
  TopicsGetEndpoint,
  TopicsRemoveEndpoint,
  TopicsUpdateEndpoint,
  TopicsSetDefaultEndpoint,
  TopicsListSubscriptionsEndpoint,
  TopicsSetSubscriptionsEndpoint,
  TopicsCheckSubscriptionEndpoint,
} from "./topics";
import {
  WebhooksListEndpoint,
  WebhooksCreateEndpoint,
  WebhooksGetEndpoint,
  WebhooksRemoveEndpoint,
  WebhooksUpdateEndpoint,
  WebhooksRetryDeliveryEndpoint,
  WebhooksGetLogsEndpoint,
  WebhooksRegenerateSecretEndpoint,
  WebhooksGetSecretEndpoint,
  WebhooksGetStatsEndpoint,
  WebhooksTestEndpoint,
} from "./webhooks";
import {
  WhatsappListAccountsEndpoint,
  WhatsappGetAccountEndpoint,
  WhatsappGetMarketingLimitEndpoint,
  WhatsappUpdateMarketingLimitEndpoint,
  WhatsappGetMediaDownloadUrlEndpoint,
  WhatsappListNumbersEndpoint,
  WhatsappGetNumberEndpoint,
  WhatsappDisconnectNumberEndpoint,
  WhatsappUpdateNumberEndpoint,
  WhatsappGetNumberAnsweringEndpoint,
  WhatsappReleaseNumberEndpoint,
  WhatsappSetDefaultNumberEndpoint,
  WhatsappSyncNumberStatusEndpoint,
  WhatsappGetServiceWindowBillingEndpoint,
  WhatsappGetServiceWindowStatusEndpoint,
  WhatsappCreateSignupSessionEndpoint,
  WhatsappGetSignupSessionStatusEndpoint,
  WhatsappCompleteSignupSessionEndpoint,
  WhatsappGetStatsEndpoint,
  WhatsappGetTemplateStatsEndpoint,
} from "./whats-app";
import {
  WhatsappFlowsListEndpoint,
  WhatsappFlowsCreateEndpoint,
  WhatsappFlowsGetEndpoint,
  WhatsappFlowsSetEndpointEndpoint,
  WhatsappFlowsRotateEndpointSecretEndpoint,
  WhatsappFlowsListRegistrationsEndpoint,
  WhatsappFlowsRegisterEndpoint,
  WhatsappFlowsListVersionsEndpoint,
  WhatsappFlowsRecordVersionEndpoint,
  WhatsappFlowsRotateEncryptionKeyEndpoint,
} from "./whats-app-flows";
import {
  WhatsappSetupLinksListEndpoint,
  WhatsappSetupLinksCreateEndpoint,
  WhatsappSetupLinksGetEndpoint,
  WhatsappSetupLinksRevokeEndpoint,
} from "./whats-app-setup-links";
import { WhoamiGetEndpoint } from "./whoami";

export * from "./shared";

export * from "./accounts";

export * from "./agents";

export * from "./analytics";

export * from "./answering";

export * from "./api-keys";

export * from "./attachments";

export * from "./brands";

export * from "./calls";

export * from "./campaign-drafts";

export * from "./campaigns";

export * from "./contact-groups";

export * from "./contacts";

export * from "./contact-events";

export * from "./conversations";

export * from "./custom-fields";

export * from "./email";

export * from "./events";

export * from "./feedback";

export * from "./integrations";

export * from "./integrations-catalog";

export * from "./journeys";

export * from "./logs";

export * from "./mailboxes";

export * from "./media";

export * from "./messages";

export * from "./scheduled-messages";

export * from "./namespaces";

export * from "./newsletters";

export * from "./newsletter-domains";

export * from "./newsletter-issues";

export * from "./operations";

export * from "./organizations";

export * from "./phone-numbers";

export * from "./policies";

export * from "./subscriptions";

export * from "./template-share-links";

export * from "./template-sections";

export * from "./templates";

export * from "./template-registrations";

export * from "./topics";

export * from "./topic-forms";

export * from "./webhooks";

export * from "./whats-app";

export * from "./whats-app-flows";

export * from "./whats-app-setup-links";

export * from "./whoami";

const AccountsGroupBase: HttpApiGroup.HttpApiGroup<
  "Accounts",
  | typeof AccountsListEndpoint
  | typeof AccountsGetEndpoint
  | typeof AccountsRemoveEndpoint
  | typeof AccountsCheckEndpoint
  | typeof AccountsConnectEndpoint
  | typeof AccountsListContactConnectionsEndpoint
> = HttpApiGroup.make("Accounts")
  .add(
    AccountsListEndpoint,
    AccountsGetEndpoint,
    AccountsRemoveEndpoint,
    AccountsCheckEndpoint,
    AccountsConnectEndpoint,
    AccountsListContactConnectionsEndpoint,
  )
  .annotate(OpenApi.Description, "Provider accounts connected for integrations");
export class AccountsGroup extends AccountsGroupBase {}

const AgentsGroupBase: HttpApiGroup.HttpApiGroup<
  "Agents",
  | typeof AgentsListEndpoint
  | typeof AgentsCreateEndpoint
  | typeof AgentsGetEndpoint
  | typeof AgentsRemoveEndpoint
  | typeof AgentsUpdateEndpoint
  | typeof AgentsContinueOnAutoEndpoint
  | typeof AgentsReplaceDraftEndpoint
  | typeof AgentsGetProcedureRunEndpoint
  | typeof AgentsListProceduresEndpoint
  | typeof AgentsGetProcedureEndpoint
  | typeof AgentsStartProcedureRunEndpoint
  | typeof AgentsPublishEndpoint
  | typeof AgentsPublishReviewEndpoint
  | typeof AgentsReadinessEndpoint
  | typeof AgentsRerunTestsEndpoint
  | typeof AgentsListVersionsEndpoint
  | typeof AgentsPublishVersionEndpoint
  | typeof AgentsGetVersionEndpoint
  | typeof AgentsListModelsEndpoint
> = HttpApiGroup.make("Agents")
  .add(
    AgentsListEndpoint,
    AgentsCreateEndpoint,
    AgentsGetEndpoint,
    AgentsRemoveEndpoint,
    AgentsUpdateEndpoint,
    AgentsContinueOnAutoEndpoint,
    AgentsReplaceDraftEndpoint,
    AgentsGetProcedureRunEndpoint,
    AgentsListProceduresEndpoint,
    AgentsGetProcedureEndpoint,
    AgentsStartProcedureRunEndpoint,
    AgentsPublishEndpoint,
    AgentsPublishReviewEndpoint,
    AgentsReadinessEndpoint,
    AgentsRerunTestsEndpoint,
    AgentsListVersionsEndpoint,
    AgentsPublishVersionEndpoint,
    AgentsGetVersionEndpoint,
    AgentsListModelsEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Agents that answer conversations on your mailbox endpoints, with a draft, published versions, and rules for action review, hours, and staff takeover",
  );
export class AgentsGroup extends AgentsGroupBase {}

const AnalyticsGroupBase: HttpApiGroup.HttpApiGroup<
  "Analytics",
  | typeof AnalyticsGetChannelStatsEndpoint
  | typeof AnalyticsGetDeliveryMetricsEndpoint
  | typeof AnalyticsExportDataEndpoint
  | typeof AnalyticsGetHourlyDistributionEndpoint
  | typeof AnalyticsGetStatsEndpoint
  | typeof AnalyticsGetTopContactsEndpoint
> = HttpApiGroup.make("Analytics")
  .add(
    AnalyticsGetChannelStatsEndpoint,
    AnalyticsGetDeliveryMetricsEndpoint,
    AnalyticsExportDataEndpoint,
    AnalyticsGetHourlyDistributionEndpoint,
    AnalyticsGetStatsEndpoint,
    AnalyticsGetTopContactsEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Messaging analytics, channel stats, and data export. Namespace keys read only their own traffic; organization callers can narrow results with namespaceId. Every date range is half-open — `after` inclusive, `before` exclusive — and may span at most 366 days. Both bounds are absolute ISO-8601 instants carrying `Z` or a numeric offset; a bare calendar date is rejected, because reading it as UTC midnight would shift every bucket for an organization outside UTC. `AnalyticsQueryError` refuses a longer span and a `before` sent without an `after`, which bounds nothing. Omitting both bounds reports the organization's whole history. Calendar buckets follow the organization's timezone.",
  );
export class AnalyticsGroup extends AnalyticsGroupBase {}

const AnsweringGroupBase: HttpApiGroup.HttpApiGroup<
  "Answering",
  | typeof AnsweringGetHoursEndpoint
  | typeof AnsweringReplaceHoursEndpoint
  | typeof AnsweringPreviewEndpoint
  | typeof AnsweringListRoutesEndpoint
  | typeof AnsweringGetRouteEndpoint
  | typeof AnsweringReplaceRouteEndpoint
  | typeof AnsweringReturnToSingleEndpoint
> = HttpApiGroup.make("Answering")
  .add(
    AnsweringGetHoursEndpoint,
    AnsweringReplaceHoursEndpoint,
    AnsweringPreviewEndpoint,
    AnsweringListRoutesEndpoint,
    AnsweringGetRouteEndpoint,
    AnsweringReplaceRouteEndpoint,
    AnsweringReturnToSingleEndpoint,
  )
  .annotate(OpenApi.Description, "Choose who answers calls and WhatsApp messages, and when.");
export class AnsweringGroup extends AnsweringGroupBase {}

const APIKeysGroupBase: HttpApiGroup.HttpApiGroup<
  "API Keys",
  | typeof ApiKeysListEndpoint
  | typeof ApiKeysCreateEndpoint
  | typeof ApiKeysGetEndpoint
  | typeof ApiKeysUpdateEndpoint
  | typeof ApiKeysGetActivityEndpoint
  | typeof ApiKeysRevokeEndpoint
  | typeof ApiKeysRotateEndpoint
  | typeof ApiKeysGetStatsEndpoint
> = HttpApiGroup.make("API Keys")
  .add(
    ApiKeysListEndpoint,
    ApiKeysCreateEndpoint,
    ApiKeysGetEndpoint,
    ApiKeysUpdateEndpoint,
    ApiKeysGetActivityEndpoint,
    ApiKeysRevokeEndpoint,
    ApiKeysRotateEndpoint,
    ApiKeysGetStatsEndpoint,
  )
  .annotate(OpenApi.Description, "API key management, rotation, and usage statistics");
export class APIKeysGroup extends APIKeysGroupBase {}

const AttachmentsGroupBase: HttpApiGroup.HttpApiGroup<
  "Attachments",
  | typeof AttachmentsListEndpoint
  | typeof AttachmentsGetByIdEndpoint
  | typeof AttachmentsRemoveEndpoint
  | typeof AttachmentsDownloadUrlEndpoint
> = HttpApiGroup.make("Attachments")
  .add(
    AttachmentsListEndpoint,
    AttachmentsGetByIdEndpoint,
    AttachmentsRemoveEndpoint,
    AttachmentsDownloadUrlEndpoint,
  )
  .annotate(OpenApi.Description, "Email attachment metadata and secure download URLs");
export class AttachmentsGroup extends AttachmentsGroupBase {}

const BrandsGroupBase: HttpApiGroup.HttpApiGroup<
  "Brands",
  | typeof BrandsListEndpoint
  | typeof BrandsCreateEndpoint
  | typeof BrandsGetEndpoint
  | typeof BrandsRemoveEndpoint
  | typeof BrandsUpdateEndpoint
  | typeof BrandsSetDefaultEndpoint
> = HttpApiGroup.make("Brands")
  .add(
    BrandsListEndpoint,
    BrandsCreateEndpoint,
    BrandsGetEndpoint,
    BrandsRemoveEndpoint,
    BrandsUpdateEndpoint,
    BrandsSetDefaultEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Brand themes, logos and footers that templates import with `samva:brand`.",
  );
export class BrandsGroup extends BrandsGroupBase {}

const CallsGroupBase: HttpApiGroup.HttpApiGroup<
  "Calls",
  | typeof CallsListEndpoint
  | typeof CallsPlaceEndpoint
  | typeof CallsGetEndpoint
  | typeof CallsCancelEndpoint
  | typeof CallsGetRecordingEndpoint
  | typeof CallsListHistoryEndpoint
  | typeof CallsGetHistoryEndpoint
> = HttpApiGroup.make("Calls")
  .add(
    CallsListEndpoint,
    CallsPlaceEndpoint,
    CallsGetEndpoint,
    CallsCancelEndpoint,
    CallsGetRecordingEndpoint,
    CallsListHistoryEndpoint,
    CallsGetHistoryEndpoint,
  )
  .annotate(OpenApi.Description, "Place phone calls held by your agents, and read how they ended.");
export class CallsGroup extends CallsGroupBase {}

const CampaignDraftsGroupBase: HttpApiGroup.HttpApiGroup<
  "Campaign drafts",
  | typeof CampaignDraftsListEndpoint
  | typeof CampaignDraftsCreateEndpoint
  | typeof CampaignDraftsGetEndpoint
  | typeof CampaignDraftsReplaceEndpoint
  | typeof CampaignDraftsDiscardEndpoint
  | typeof CampaignDraftsPrepareEndpoint
> = HttpApiGroup.make("Campaign drafts")
  .add(
    CampaignDraftsListEndpoint,
    CampaignDraftsCreateEndpoint,
    CampaignDraftsGetEndpoint,
    CampaignDraftsReplaceEndpoint,
    CampaignDraftsDiscardEndpoint,
    CampaignDraftsPrepareEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Email campaigns being written, before they are ready to schedule",
  );
export class CampaignDraftsGroup extends CampaignDraftsGroupBase {}

const CampaignsGroupBase: HttpApiGroup.HttpApiGroup<
  "Campaigns",
  | typeof CampaignsListEndpoint
  | typeof CampaignsCreateEndpoint
  | typeof CampaignsGetEndpoint
  | typeof CampaignsUpdateEndpoint
  | typeof CampaignsArchiveEndpoint
  | typeof CampaignsExcludeRecipientsEndpoint
  | typeof CampaignsReviewRunEndpoint
  | typeof CampaignsListRunsEndpoint
  | typeof CampaignsScheduleRunEndpoint
  | typeof CampaignsGetRunEndpoint
  | typeof CampaignsCancelRunEndpoint
  | typeof CampaignsPauseRunEndpoint
  | typeof CampaignsListRecipientsEndpoint
  | typeof CampaignsGetRunReportEndpoint
  | typeof CampaignsResumeRunEndpoint
  | typeof CampaignsEstimateAudienceEndpoint
  | typeof CampaignsPreviewEndpoint
  | typeof CampaignsSendTestEndpoint
> = HttpApiGroup.make("Campaigns")
  .add(
    CampaignsListEndpoint,
    CampaignsCreateEndpoint,
    CampaignsGetEndpoint,
    CampaignsUpdateEndpoint,
    CampaignsArchiveEndpoint,
    CampaignsExcludeRecipientsEndpoint,
    CampaignsReviewRunEndpoint,
    CampaignsListRunsEndpoint,
    CampaignsScheduleRunEndpoint,
    CampaignsGetRunEndpoint,
    CampaignsCancelRunEndpoint,
    CampaignsPauseRunEndpoint,
    CampaignsListRecipientsEndpoint,
    CampaignsGetRunReportEndpoint,
    CampaignsResumeRunEndpoint,
    CampaignsEstimateAudienceEndpoint,
    CampaignsPreviewEndpoint,
    CampaignsSendTestEndpoint,
  )
  .annotate(OpenApi.Description, "Campaign drafts and scheduled campaign runs");
export class CampaignsGroup extends CampaignsGroupBase {}

const ContactGroupsGroupBase: HttpApiGroup.HttpApiGroup<
  "Contact Groups",
  | typeof ContactGroupsListEndpoint
  | typeof ContactGroupsCreateEndpoint
  | typeof ContactGroupsGetByIdEndpoint
  | typeof ContactGroupsRemoveEndpoint
  | typeof ContactGroupsUpdateEndpoint
  | typeof ContactGroupsEvaluateDynamicEndpoint
  | typeof ContactGroupsGetMembersEndpoint
  | typeof ContactGroupsAddMembersEndpoint
  | typeof ContactGroupsRemoveMembersEndpoint
  | typeof ContactGroupsPreviewEndpoint
> = HttpApiGroup.make("Contact Groups")
  .add(
    ContactGroupsListEndpoint,
    ContactGroupsCreateEndpoint,
    ContactGroupsGetByIdEndpoint,
    ContactGroupsRemoveEndpoint,
    ContactGroupsUpdateEndpoint,
    ContactGroupsEvaluateDynamicEndpoint,
    ContactGroupsGetMembersEndpoint,
    ContactGroupsAddMembersEndpoint,
    ContactGroupsRemoveMembersEndpoint,
    ContactGroupsPreviewEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Segment management — static and dynamic groups with membership operations",
  );
export class ContactGroupsGroup extends ContactGroupsGroupBase {}

const ContactsGroupBase: HttpApiGroup.HttpApiGroup<
  "Contacts",
  | typeof ContactsListEndpoint
  | typeof ContactsCreateEndpoint
  | typeof ContactsGetEndpoint
  | typeof ContactsRemoveEndpoint
  | typeof ContactsUpdateEndpoint
  | typeof ContactsGetActivityTimelineEndpoint
  | typeof ContactsGetEngagementEndpoint
  | typeof ContactsGetGroupMembershipsEndpoint
  | typeof ContactsAddIdentityEndpoint
  | typeof ContactsRemoveIdentityEndpoint
  | typeof ContactsSetConsentEndpoint
  | typeof ContactsMergeEndpoint
  | typeof ContactsMergeByConnectionEndpoint
  | typeof ContactsAddTagsEndpoint
  | typeof ContactsRemoveTagsEndpoint
  | typeof ContactsBulkDeleteEndpoint
  | typeof ContactsBulkUpdateStatusEndpoint
  | typeof ContactsBulkUpdateTagsEndpoint
  | typeof ContactsExportEndpoint
  | typeof ContactsFindEndpoint
  | typeof ContactsFindOrCreateEndpoint
  | typeof ContactsStartImportEndpoint
  | typeof ContactsGetImportJobEndpoint
  | typeof ContactsPlanImportEndpoint
> = HttpApiGroup.make("Contacts")
  .add(
    ContactsListEndpoint,
    ContactsCreateEndpoint,
    ContactsGetEndpoint,
    ContactsRemoveEndpoint,
    ContactsUpdateEndpoint,
    ContactsGetActivityTimelineEndpoint,
    ContactsGetEngagementEndpoint,
    ContactsGetGroupMembershipsEndpoint,
    ContactsAddIdentityEndpoint,
    ContactsRemoveIdentityEndpoint,
    ContactsSetConsentEndpoint,
    ContactsMergeEndpoint,
    ContactsMergeByConnectionEndpoint,
    ContactsAddTagsEndpoint,
    ContactsRemoveTagsEndpoint,
    ContactsBulkDeleteEndpoint,
    ContactsBulkUpdateStatusEndpoint,
    ContactsBulkUpdateTagsEndpoint,
    ContactsExportEndpoint,
    ContactsFindEndpoint,
    ContactsFindOrCreateEndpoint,
    ContactsStartImportEndpoint,
    ContactsGetImportJobEndpoint,
    ContactsPlanImportEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Contact CRUD, bulk operations, engagement metrics, and activity timeline",
  );
export class ContactsGroup extends ContactsGroupBase {}

const ContactEventsGroupBase: HttpApiGroup.HttpApiGroup<
  "Contact events",
  typeof ContactEventsListEventsEndpoint
> = HttpApiGroup.make("Contact events")
  .add(ContactEventsListEventsEndpoint)
  .annotate(OpenApi.Description, "A contact's custom and lifecycle event timeline");
export class ContactEventsGroup extends ContactEventsGroupBase {}

const ConversationsGroupBase: HttpApiGroup.HttpApiGroup<
  "Conversations",
  | typeof ConversationsListEndpoint
  | typeof ConversationsCreateEndpoint
  | typeof ConversationsGetByIdEndpoint
  | typeof ConversationsUpdateEndpoint
  | typeof ConversationsAddCategoriesEndpoint
  | typeof ConversationsRemoveCategoriesEndpoint
  | typeof ConversationsAddChannelsEndpoint
  | typeof ConversationsRemoveChannelsEndpoint
  | typeof ConversationsAddContactsEndpoint
  | typeof ConversationsRemoveContactsEndpoint
  | typeof ConversationsListMessagesEndpoint
  | typeof ConversationsAddTagsEndpoint
  | typeof ConversationsRemoveTagsEndpoint
> = HttpApiGroup.make("Conversations")
  .add(
    ConversationsListEndpoint,
    ConversationsCreateEndpoint,
    ConversationsGetByIdEndpoint,
    ConversationsUpdateEndpoint,
    ConversationsAddCategoriesEndpoint,
    ConversationsRemoveCategoriesEndpoint,
    ConversationsAddChannelsEndpoint,
    ConversationsRemoveChannelsEndpoint,
    ConversationsAddContactsEndpoint,
    ConversationsRemoveContactsEndpoint,
    ConversationsListMessagesEndpoint,
    ConversationsAddTagsEndpoint,
    ConversationsRemoveTagsEndpoint,
  )
  .annotate(OpenApi.Description, "Create, update, and list conversations with your contacts.");
export class ConversationsGroup extends ConversationsGroupBase {}

const CustomFieldsGroupBase: HttpApiGroup.HttpApiGroup<
  "Custom Fields",
  | typeof CustomFieldsListEndpoint
  | typeof CustomFieldsCreateEndpoint
  | typeof CustomFieldsRemoveEndpoint
  | typeof CustomFieldsUpdateEndpoint
> = HttpApiGroup.make("Custom Fields")
  .add(
    CustomFieldsListEndpoint,
    CustomFieldsCreateEndpoint,
    CustomFieldsRemoveEndpoint,
    CustomFieldsUpdateEndpoint,
  )
  .annotate(OpenApi.Description, "Custom field definitions for contact metadata");
export class CustomFieldsGroup extends CustomFieldsGroupBase {}

const EmailGroupBase: HttpApiGroup.HttpApiGroup<
  "Email",
  | typeof EmailListBlocksEndpoint
  | typeof EmailAddBlockEndpoint
  | typeof EmailRemoveBlockEndpoint
  | typeof EmailUpdateBlockEndpoint
  | typeof EmailCheckBlockedEndpoint
  | typeof EmailGetBlockLogsEndpoint
  | typeof EmailGetCatchAllConfigEndpoint
  | typeof EmailUpdateCatchAllConfigEndpoint
  | typeof EmailGetCatchAllStatsEndpoint
  | typeof EmailListDomainsEndpoint
  | typeof EmailAddDomainEndpoint
  | typeof EmailGetDomainByIdEndpoint
  | typeof EmailRemoveDomainEndpoint
  | typeof EmailUpdateDomainConfigEndpoint
  | typeof EmailGetCustomTrackingEndpoint
  | typeof EmailEnableCustomTrackingEndpoint
  | typeof EmailDisableCustomTrackingEndpoint
  | typeof EmailGetCustomTrackingDomainConnectEndpoint
  | typeof EmailBuildCustomTrackingDomainConnectApplyUrlEndpoint
  | typeof EmailCompleteCustomTrackingDomainConnectEndpoint
  | typeof EmailRecheckCustomTrackingEndpoint
  | typeof EmailSetDefaultDomainEndpoint
  | typeof EmailGetDeliverabilityInsightsEndpoint
  | typeof EmailDisableCatchAllEndpoint
  | typeof EmailGetDomainConnectEndpoint
  | typeof EmailBuildDomainConnectApplyUrlEndpoint
  | typeof EmailCompleteDomainConnectEndpoint
  | typeof EmailEnableCatchAllEndpoint
  | typeof EmailEnableReceivingEndpoint
  | typeof EmailGetReceivingStatusEndpoint
  | typeof EmailDetectRegistrarEndpoint
  | typeof EmailRotateDomainDkimEndpoint
  | typeof EmailGetDomainVerificationEndpoint
  | typeof EmailAdvanceDomainVerificationEndpoint
  | typeof EmailGetDomainWarmingEndpoint
  | typeof EmailCreateDomainWarmingPlanEndpoint
  | typeof EmailCancelDomainWarmingBatchEndpoint
  | typeof EmailCompleteDomainWarmingEndpoint
  | typeof EmailPauseDomainWarmingEndpoint
  | typeof EmailUpdateDomainWarmingPolicyEndpoint
  | typeof EmailResumeDomainWarmingEndpoint
  | typeof EmailListForwardingRulesEndpoint
  | typeof EmailCreateForwardingRuleEndpoint
  | typeof EmailDeleteForwardingRuleEndpoint
  | typeof EmailUpdateForwardingRuleEndpoint
  | typeof EmailGetForwardingLogEndpoint
  | typeof EmailGetOnboardingReviewEndpoint
  | typeof EmailReapplyOnboardingReviewEndpoint
  | typeof EmailRespondToOnboardingInformationRequestEndpoint
  | typeof EmailListSendersEndpoint
  | typeof EmailAddSenderEndpoint
  | typeof EmailGetSenderEndpoint
  | typeof EmailRemoveSenderEndpoint
  | typeof EmailUpdateSenderEndpoint
  | typeof EmailSetDefaultSenderEndpoint
  | typeof EmailCheckSenderVerificationEndpoint
  | typeof EmailGetStatsEndpoint
  | typeof EmailListSuppressionsEndpoint
  | typeof EmailRemoveSuppressionEndpoint
  | typeof EmailCountSuppressionsEndpoint
  | typeof EmailGetTrackingDefaultsEndpoint
  | typeof EmailUpdateTrackingDefaultsEndpoint
  | typeof EmailGetRecipientTrackingPreferenceEndpoint
  | typeof EmailUpdateRecipientTrackingPreferenceEndpoint
> = HttpApiGroup.make("Email")
  .add(
    EmailListBlocksEndpoint,
    EmailAddBlockEndpoint,
    EmailRemoveBlockEndpoint,
    EmailUpdateBlockEndpoint,
    EmailCheckBlockedEndpoint,
    EmailGetBlockLogsEndpoint,
    EmailGetCatchAllConfigEndpoint,
    EmailUpdateCatchAllConfigEndpoint,
    EmailGetCatchAllStatsEndpoint,
    EmailListDomainsEndpoint,
    EmailAddDomainEndpoint,
    EmailGetDomainByIdEndpoint,
    EmailRemoveDomainEndpoint,
    EmailUpdateDomainConfigEndpoint,
    EmailGetCustomTrackingEndpoint,
    EmailEnableCustomTrackingEndpoint,
    EmailDisableCustomTrackingEndpoint,
    EmailGetCustomTrackingDomainConnectEndpoint,
    EmailBuildCustomTrackingDomainConnectApplyUrlEndpoint,
    EmailCompleteCustomTrackingDomainConnectEndpoint,
    EmailRecheckCustomTrackingEndpoint,
    EmailSetDefaultDomainEndpoint,
    EmailGetDeliverabilityInsightsEndpoint,
    EmailDisableCatchAllEndpoint,
    EmailGetDomainConnectEndpoint,
    EmailBuildDomainConnectApplyUrlEndpoint,
    EmailCompleteDomainConnectEndpoint,
    EmailEnableCatchAllEndpoint,
    EmailEnableReceivingEndpoint,
    EmailGetReceivingStatusEndpoint,
    EmailDetectRegistrarEndpoint,
    EmailRotateDomainDkimEndpoint,
    EmailGetDomainVerificationEndpoint,
    EmailAdvanceDomainVerificationEndpoint,
    EmailGetDomainWarmingEndpoint,
    EmailCreateDomainWarmingPlanEndpoint,
    EmailCancelDomainWarmingBatchEndpoint,
    EmailCompleteDomainWarmingEndpoint,
    EmailPauseDomainWarmingEndpoint,
    EmailUpdateDomainWarmingPolicyEndpoint,
    EmailResumeDomainWarmingEndpoint,
    EmailListForwardingRulesEndpoint,
    EmailCreateForwardingRuleEndpoint,
    EmailDeleteForwardingRuleEndpoint,
    EmailUpdateForwardingRuleEndpoint,
    EmailGetForwardingLogEndpoint,
    EmailGetOnboardingReviewEndpoint,
    EmailReapplyOnboardingReviewEndpoint,
    EmailRespondToOnboardingInformationRequestEndpoint,
    EmailListSendersEndpoint,
    EmailAddSenderEndpoint,
    EmailGetSenderEndpoint,
    EmailRemoveSenderEndpoint,
    EmailUpdateSenderEndpoint,
    EmailSetDefaultSenderEndpoint,
    EmailCheckSenderVerificationEndpoint,
    EmailGetStatsEndpoint,
    EmailListSuppressionsEndpoint,
    EmailRemoveSuppressionEndpoint,
    EmailCountSuppressionsEndpoint,
    EmailGetTrackingDefaultsEndpoint,
    EmailUpdateTrackingDefaultsEndpoint,
    EmailGetRecipientTrackingPreferenceEndpoint,
    EmailUpdateRecipientTrackingPreferenceEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Unified email domain for sending, domains, templates, threads, catch-all, blocking, forwarding, and onboarding",
  );
export class EmailGroup extends EmailGroupBase {}

const EventsGroupBase: HttpApiGroup.HttpApiGroup<
  "Events",
  typeof EventsCreateEndpoint | typeof EventsBatchEndpoint
> = HttpApiGroup.make("Events")
  .add(EventsCreateEndpoint, EventsBatchEndpoint)
  .annotate(OpenApi.Description, "Custom contact event ingestion");
export class EventsGroup extends EventsGroupBase {}

const FeedbackGroupBase: HttpApiGroup.HttpApiGroup<"Feedback", typeof FeedbackSendEndpoint> =
  HttpApiGroup.make("Feedback")
    .add(FeedbackSendEndpoint)
    .annotate(OpenApi.Description, "Reports to Samva about the API itself.");
export class FeedbackGroup extends FeedbackGroupBase {}

const IntegrationsGroupBase: HttpApiGroup.HttpApiGroup<
  "Integrations",
  | typeof IntegrationsListEndpoint
  | typeof IntegrationsInstallEndpoint
  | typeof IntegrationsGetEndpoint
  | typeof IntegrationsRemoveEndpoint
  | typeof IntegrationsUpdateEndpoint
  | typeof IntegrationsListCalendarsEndpoint
  | typeof IntegrationsListToolsEndpoint
  | typeof IntegrationsReadToolEndpoint
> = HttpApiGroup.make("Integrations")
  .add(
    IntegrationsListEndpoint,
    IntegrationsInstallEndpoint,
    IntegrationsGetEndpoint,
    IntegrationsRemoveEndpoint,
    IntegrationsUpdateEndpoint,
    IntegrationsListCalendarsEndpoint,
    IntegrationsListToolsEndpoint,
    IntegrationsReadToolEndpoint,
  )
  .annotate(OpenApi.Description, "Apps installed for hosted agents, on connected accounts");
export class IntegrationsGroup extends IntegrationsGroupBase {}

const IntegrationsCatalogGroupBase: HttpApiGroup.HttpApiGroup<
  "Integrations catalog",
  | typeof IntegrationCatalogListEndpoint
  | typeof IntegrationCatalogPrepareEndpoint
  | typeof IntegrationCatalogSearchEndpoint
> = HttpApiGroup.make("Integrations catalog")
  .add(
    IntegrationCatalogListEndpoint,
    IntegrationCatalogPrepareEndpoint,
    IntegrationCatalogSearchEndpoint,
  )
  .annotate(OpenApi.Description, "Providers an organization can connect");
export class IntegrationsCatalogGroup extends IntegrationsCatalogGroupBase {}

const JourneysGroupBase: HttpApiGroup.HttpApiGroup<
  "Journeys",
  | typeof JourneysListEndpoint
  | typeof JourneysCreateEndpoint
  | typeof JourneysGetEndpoint
  | typeof JourneysRemoveEndpoint
  | typeof JourneysUpdateEndpoint
  | typeof JourneysArchiveEndpoint
  | typeof JourneysReplaceDraftEndpoint
  | typeof JourneysPauseEndpoint
  | typeof JourneysPublishEndpoint
  | typeof JourneysResumeEndpoint
  | typeof JourneysListRunsEndpoint
  | typeof JourneysGetRunEndpoint
  | typeof JourneysSimulateEndpoint
  | typeof JourneysStatsEndpoint
  | typeof JourneysGetVersionEndpoint
> = HttpApiGroup.make("Journeys")
  .add(
    JourneysListEndpoint,
    JourneysCreateEndpoint,
    JourneysGetEndpoint,
    JourneysRemoveEndpoint,
    JourneysUpdateEndpoint,
    JourneysArchiveEndpoint,
    JourneysReplaceDraftEndpoint,
    JourneysPauseEndpoint,
    JourneysPublishEndpoint,
    JourneysResumeEndpoint,
    JourneysListRunsEndpoint,
    JourneysGetRunEndpoint,
    JourneysSimulateEndpoint,
    JourneysStatsEndpoint,
    JourneysGetVersionEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Versioned event-triggered automations that send email and WhatsApp, wait for events, and publish webhooks",
  );
export class JourneysGroup extends JourneysGroupBase {}

const LogsGroupBase: HttpApiGroup.HttpApiGroup<
  "Logs",
  typeof LogsListEndpoint | typeof LogsGetEndpoint
> = HttpApiGroup.make("Logs")
  .add(LogsListEndpoint, LogsGetEndpoint)
  .annotate(OpenApi.Description, "Message events and rejected submissions");
export class LogsGroup extends LogsGroupBase {}

const MailboxesGroupBase: HttpApiGroup.HttpApiGroup<
  "Mailboxes",
  | typeof MailboxesListEndpoint
  | typeof MailboxesCreateEndpoint
  | typeof MailboxesGetEndpoint
  | typeof MailboxesRemoveEndpoint
  | typeof MailboxesUpdateEndpoint
  | typeof MailboxesListActionsEndpoint
  | typeof MailboxesGetActionEndpoint
  | typeof MailboxesApproveActionEndpoint
  | typeof MailboxesCancelActionEndpoint
  | typeof MailboxesDenyActionEndpoint
  | typeof MailboxesRetryActionEndpoint
  | typeof MailboxesPreviewSendReviewEndpoint
  | typeof MailboxesRequestSendReviewEndpoint
  | typeof MailboxesDismissStoppedSendEndpoint
  | typeof MailboxesEditStoppedSendEndpoint
  | typeof MailboxesWithdrawSendReviewEndpoint
  | typeof MailboxesListAddressesEndpoint
  | typeof MailboxesGetAgentActivityEndpoint
  | typeof MailboxesListAutomatedSendsEndpoint
  | typeof MailboxesGetAutomatedSendEndpoint
  | typeof MailboxesWriteDraftEndpoint
  | typeof MailboxesListDraftsEndpoint
  | typeof MailboxesCreateDraftEndpoint
  | typeof MailboxesGetDraftEndpoint
  | typeof MailboxesDeleteDraftEndpoint
  | typeof MailboxesUpdateDraftEndpoint
  | typeof MailboxesGetDraftDesignEndpoint
  | typeof MailboxesUpdateDraftDesignEndpoint
  | typeof MailboxesSuggestDraftFieldEndpoint
  | typeof MailboxesApplyDraftTemplateEndpoint
  | typeof MailboxesScheduleDraftEndpoint
  | typeof MailboxesListDraftScheduledCopiesEndpoint
  | typeof MailboxesSendDraftEndpoint
  | typeof MailboxesChangeDraftSenderEndpoint
  | typeof MailboxesCreateEndpointEndpoint
  | typeof MailboxesRemoveEndpointEndpoint
  | typeof MailboxesUpdateEndpointEndpoint
  | typeof MailboxesListEventsEndpoint
  | typeof MailboxesListFoldersEndpoint
  | typeof MailboxesListGrantsEndpoint
  | typeof MailboxesCreateGrantEndpoint
  | typeof MailboxesRevokeGrantEndpoint
  | typeof MailboxesUpdateGrantEndpoint
  | typeof MailboxesListImportsEndpoint
  | typeof MailboxesGetImportEndpoint
  | typeof MailboxesDiscardImportEndpoint
  | typeof MailboxesStartImportEndpoint
  | typeof MailboxesDiscardImportUploadEndpoint
  | typeof MailboxesCompleteImportUploadEndpoint
  | typeof MailboxesSignImportUploadPartsEndpoint
  | typeof MailboxesCreateImportUploadEndpoint
  | typeof MailboxesListInvitesEndpoint
  | typeof MailboxesListLabelsEndpoint
  | typeof MailboxesCreateLabelEndpoint
  | typeof MailboxesDeleteLabelEndpoint
  | typeof MailboxesUpdateLabelEndpoint
  | typeof MailboxesSendMessageEndpoint
  | typeof MailboxesGetMessageEndpoint
  | typeof MailboxesGetMessageAttachmentEndpoint
  | typeof MailboxesCopyMessageAttachmentEndpoint
  | typeof MailboxesForwardEndpoint
  | typeof MailboxesGetMessageRawEndpoint
  | typeof MailboxesReplyEndpoint
  | typeof MailboxesReplyAllEndpoint
  | typeof MailboxesRsvpEndpoint
  | typeof MailboxesPauseEndpoint
  | typeof MailboxesResumeEndpoint
  | typeof MailboxesListScheduledSendsEndpoint
  | typeof MailboxesUnscheduleSendEndpoint
  | typeof MailboxesRescheduleSendEndpoint
  | typeof MailboxesSendScheduledNowEndpoint
  | typeof MailboxesGetSendingStatusEndpoint
  | typeof MailboxesEmptySpamEndpoint
  | typeof MailboxesListSpamHeldEndpoint
  | typeof MailboxesDiscardSpamHeldEndpoint
  | typeof MailboxesListThreadsEndpoint
  | typeof MailboxesGetThreadEndpoint
  | typeof MailboxesDeleteThreadEndpoint
  | typeof MailboxesUpdateThreadEndpoint
  | typeof MailboxesGetThreadContentEndpoint
  | typeof MailboxesListThreadFilterApplicationsEndpoint
  | typeof MailboxesAddThreadLabelsEndpoint
  | typeof MailboxesRemoveThreadLabelsEndpoint
  | typeof MailboxesListThreadMessagesEndpoint
  | typeof MailboxesListThreadNotesEndpoint
  | typeof MailboxesCreateNoteEndpoint
  | typeof MailboxesDeleteNoteEndpoint
  | typeof MailboxesUpdateNoteEndpoint
  | typeof MailboxesGetThreadReaderEndpoint
  | typeof MailboxesUnsubscribeThreadEndpoint
  | typeof MailboxesEmptyTrashEndpoint
  | typeof MailboxesListOrganizationDraftsEndpoint
  | typeof MailboxesListFiltersEndpoint
  | typeof MailboxesCreateFilterEndpoint
  | typeof MailboxesUpdateFilterEndpoint
  | typeof MailboxesDeleteFilterEndpoint
  | typeof MailboxesApplyFilterEndpoint
  | typeof MailboxesListFilterCatchesEndpoint
  | typeof MailboxesCorrectFilterApplicationEndpoint
  | typeof MailboxesUndoFilterCorrectionEndpoint
  | typeof MailboxesPreviewSavedFilterEndpoint
  | typeof MailboxesTurnOnFilterEndpoint
  | typeof MailboxesListBundlesEndpoint
  | typeof MailboxesOpenBundleEndpoint
  | typeof MailboxesDraftFilterEndpoint
  | typeof MailboxesImportGmailFiltersEndpoint
  | typeof MailboxesPreviewGmailFilterImportEndpoint
  | typeof MailboxesListFilterHealthEndpoint
  | typeof MailboxesReorderFiltersEndpoint
  | typeof MailboxesPreviewFilterEndpoint
  | typeof MailboxesGetFilterRunEndpoint
  | typeof MailboxesUndoFilterRunEndpoint
  | typeof MailboxesListFilterSuggestionsEndpoint
  | typeof MailboxesProposeFilterEndpoint
  | typeof MailboxesAcceptFilterSuggestionEndpoint
  | typeof MailboxesDismissFilterSuggestionEndpoint
  | typeof MailboxesListFollowUpsEndpoint
  | typeof MailboxesCreateFollowUpEndpoint
  | typeof MailboxesGetFollowUpEndpoint
  | typeof MailboxesUpdateFollowUpEndpoint
  | typeof MailboxesListIdentitiesEndpoint
  | typeof MailboxesGetNeedsYouEndpoint
  | typeof MailboxesListSplitsEndpoint
  | typeof MailboxesCreateSplitEndpoint
  | typeof MailboxesUpdateSplitEndpoint
  | typeof MailboxesDeleteSplitEndpoint
  | typeof MailboxesCountSplitsEndpoint
  | typeof MailboxesListOrganizationThreadsEndpoint
  | typeof MailboxesBatchGetThreadsEndpoint
  | typeof MailboxesListWaitingEndpoint
> = HttpApiGroup.make("Mailboxes")
  .add(
    MailboxesListEndpoint,
    MailboxesCreateEndpoint,
    MailboxesGetEndpoint,
    MailboxesRemoveEndpoint,
    MailboxesUpdateEndpoint,
    MailboxesListActionsEndpoint,
    MailboxesGetActionEndpoint,
    MailboxesApproveActionEndpoint,
    MailboxesCancelActionEndpoint,
    MailboxesDenyActionEndpoint,
    MailboxesRetryActionEndpoint,
    MailboxesPreviewSendReviewEndpoint,
    MailboxesRequestSendReviewEndpoint,
    MailboxesDismissStoppedSendEndpoint,
    MailboxesEditStoppedSendEndpoint,
    MailboxesWithdrawSendReviewEndpoint,
    MailboxesListAddressesEndpoint,
    MailboxesGetAgentActivityEndpoint,
    MailboxesListAutomatedSendsEndpoint,
    MailboxesGetAutomatedSendEndpoint,
    MailboxesWriteDraftEndpoint,
    MailboxesListDraftsEndpoint,
    MailboxesCreateDraftEndpoint,
    MailboxesGetDraftEndpoint,
    MailboxesDeleteDraftEndpoint,
    MailboxesUpdateDraftEndpoint,
    MailboxesGetDraftDesignEndpoint,
    MailboxesUpdateDraftDesignEndpoint,
    MailboxesSuggestDraftFieldEndpoint,
    MailboxesApplyDraftTemplateEndpoint,
    MailboxesScheduleDraftEndpoint,
    MailboxesListDraftScheduledCopiesEndpoint,
    MailboxesSendDraftEndpoint,
    MailboxesChangeDraftSenderEndpoint,
    MailboxesCreateEndpointEndpoint,
    MailboxesRemoveEndpointEndpoint,
    MailboxesUpdateEndpointEndpoint,
    MailboxesListEventsEndpoint,
    MailboxesListFoldersEndpoint,
    MailboxesListGrantsEndpoint,
    MailboxesCreateGrantEndpoint,
    MailboxesRevokeGrantEndpoint,
    MailboxesUpdateGrantEndpoint,
    MailboxesListImportsEndpoint,
    MailboxesGetImportEndpoint,
    MailboxesDiscardImportEndpoint,
    MailboxesStartImportEndpoint,
    MailboxesDiscardImportUploadEndpoint,
    MailboxesCompleteImportUploadEndpoint,
    MailboxesSignImportUploadPartsEndpoint,
    MailboxesCreateImportUploadEndpoint,
    MailboxesListInvitesEndpoint,
    MailboxesListLabelsEndpoint,
    MailboxesCreateLabelEndpoint,
    MailboxesDeleteLabelEndpoint,
    MailboxesUpdateLabelEndpoint,
    MailboxesSendMessageEndpoint,
    MailboxesGetMessageEndpoint,
    MailboxesGetMessageAttachmentEndpoint,
    MailboxesCopyMessageAttachmentEndpoint,
    MailboxesForwardEndpoint,
    MailboxesGetMessageRawEndpoint,
    MailboxesReplyEndpoint,
    MailboxesReplyAllEndpoint,
    MailboxesRsvpEndpoint,
    MailboxesPauseEndpoint,
    MailboxesResumeEndpoint,
    MailboxesListScheduledSendsEndpoint,
    MailboxesUnscheduleSendEndpoint,
    MailboxesRescheduleSendEndpoint,
    MailboxesSendScheduledNowEndpoint,
    MailboxesGetSendingStatusEndpoint,
    MailboxesEmptySpamEndpoint,
    MailboxesListSpamHeldEndpoint,
    MailboxesDiscardSpamHeldEndpoint,
    MailboxesListThreadsEndpoint,
    MailboxesGetThreadEndpoint,
    MailboxesDeleteThreadEndpoint,
    MailboxesUpdateThreadEndpoint,
    MailboxesGetThreadContentEndpoint,
    MailboxesListThreadFilterApplicationsEndpoint,
    MailboxesAddThreadLabelsEndpoint,
    MailboxesRemoveThreadLabelsEndpoint,
    MailboxesListThreadMessagesEndpoint,
    MailboxesListThreadNotesEndpoint,
    MailboxesCreateNoteEndpoint,
    MailboxesDeleteNoteEndpoint,
    MailboxesUpdateNoteEndpoint,
    MailboxesGetThreadReaderEndpoint,
    MailboxesUnsubscribeThreadEndpoint,
    MailboxesEmptyTrashEndpoint,
    MailboxesListOrganizationDraftsEndpoint,
    MailboxesListFiltersEndpoint,
    MailboxesCreateFilterEndpoint,
    MailboxesUpdateFilterEndpoint,
    MailboxesDeleteFilterEndpoint,
    MailboxesApplyFilterEndpoint,
    MailboxesListFilterCatchesEndpoint,
    MailboxesCorrectFilterApplicationEndpoint,
    MailboxesUndoFilterCorrectionEndpoint,
    MailboxesPreviewSavedFilterEndpoint,
    MailboxesTurnOnFilterEndpoint,
    MailboxesListBundlesEndpoint,
    MailboxesOpenBundleEndpoint,
    MailboxesDraftFilterEndpoint,
    MailboxesImportGmailFiltersEndpoint,
    MailboxesPreviewGmailFilterImportEndpoint,
    MailboxesListFilterHealthEndpoint,
    MailboxesReorderFiltersEndpoint,
    MailboxesPreviewFilterEndpoint,
    MailboxesGetFilterRunEndpoint,
    MailboxesUndoFilterRunEndpoint,
    MailboxesListFilterSuggestionsEndpoint,
    MailboxesProposeFilterEndpoint,
    MailboxesAcceptFilterSuggestionEndpoint,
    MailboxesDismissFilterSuggestionEndpoint,
    MailboxesListFollowUpsEndpoint,
    MailboxesCreateFollowUpEndpoint,
    MailboxesGetFollowUpEndpoint,
    MailboxesUpdateFollowUpEndpoint,
    MailboxesListIdentitiesEndpoint,
    MailboxesGetNeedsYouEndpoint,
    MailboxesListSplitsEndpoint,
    MailboxesCreateSplitEndpoint,
    MailboxesUpdateSplitEndpoint,
    MailboxesDeleteSplitEndpoint,
    MailboxesCountSplitsEndpoint,
    MailboxesListOrganizationThreadsEndpoint,
    MailboxesBatchGetThreadsEndpoint,
    MailboxesListWaitingEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Mailboxes: endpoints, threads, messages, drafts, and governed sends",
  );
export class MailboxesGroup extends MailboxesGroupBase {}

const MediaGroupBase: HttpApiGroup.HttpApiGroup<
  "Media",
  | typeof MediaCreateEndpoint
  | typeof MediaGetByIdEndpoint
  | typeof MediaRemoveEndpoint
  | typeof MediaCompleteEndpoint
  | typeof MediaDownloadUrlEndpoint
> = HttpApiGroup.make("Media")
  .add(
    MediaCreateEndpoint,
    MediaGetByIdEndpoint,
    MediaRemoveEndpoint,
    MediaCompleteEndpoint,
    MediaDownloadUrlEndpoint,
  )
  .annotate(OpenApi.Description, "Media objects and the presigned uploads that fill them");
export class MediaGroup extends MediaGroupBase {}

const MessagesGroupBase: HttpApiGroup.HttpApiGroup<
  "Messages",
  | typeof MessagesListEndpoint
  | typeof MessagesSendEndpoint
  | typeof MessagesGetEndpoint
  | typeof MessagesRemoveEndpoint
  | typeof MessagesGetContentEndpoint
  | typeof MessagesListDeliveriesEndpoint
  | typeof MessagesGetEmailEndpoint
  | typeof MessagesGetEventsEndpoint
  | typeof MessagesGetStatusEndpoint
  | typeof MessagesValidateEmailEndpoint
> = HttpApiGroup.make("Messages")
  .add(
    MessagesListEndpoint,
    MessagesSendEndpoint,
    MessagesGetEndpoint,
    MessagesRemoveEndpoint,
    MessagesGetContentEndpoint,
    MessagesListDeliveriesEndpoint,
    MessagesGetEmailEndpoint,
    MessagesGetEventsEndpoint,
    MessagesGetStatusEndpoint,
    MessagesValidateEmailEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Send messages and read their delivery state and timeline. Choose one channel or order WhatsApp then email for a single contact.",
  );
export class MessagesGroup extends MessagesGroupBase {}

const ScheduledMessagesGroupBase: HttpApiGroup.HttpApiGroup<
  "Scheduled Messages",
  | typeof ScheduledMessagesListEndpoint
  | typeof ScheduledMessagesCreateEndpoint
  | typeof ScheduledMessagesGetEndpoint
  | typeof ScheduledMessagesCancelEndpoint
  | typeof ScheduledMessagesResumeEndpoint
> = HttpApiGroup.make("Scheduled Messages")
  .add(
    ScheduledMessagesListEndpoint,
    ScheduledMessagesCreateEndpoint,
    ScheduledMessagesGetEndpoint,
    ScheduledMessagesCancelEndpoint,
    ScheduledMessagesResumeEndpoint,
  )
  .annotate(OpenApi.Description, "One-off scheduled message timers");
export class ScheduledMessagesGroup extends ScheduledMessagesGroupBase {}

const NamespacesGroupBase: HttpApiGroup.HttpApiGroup<
  "Namespaces",
  | typeof NamespacesListEndpoint
  | typeof NamespacesCreateEndpoint
  | typeof NamespacesGetEndpoint
  | typeof NamespacesRemoveEndpoint
  | typeof NamespacesUpdateEndpoint
  | typeof NamespacesListPortalLinksEndpoint
  | typeof NamespacesCreatePortalLinkEndpoint
  | typeof NamespacesRevokePortalLinkEndpoint
  | typeof NamespacesAssignResourceEndpoint
  | typeof NamespacesRemoveResourceEndpoint
  | typeof NamespacesGetUsageEndpoint
> = HttpApiGroup.make("Namespaces")
  .add(
    NamespacesListEndpoint,
    NamespacesCreateEndpoint,
    NamespacesGetEndpoint,
    NamespacesRemoveEndpoint,
    NamespacesUpdateEndpoint,
    NamespacesListPortalLinksEndpoint,
    NamespacesCreatePortalLinkEndpoint,
    NamespacesRevokePortalLinkEndpoint,
    NamespacesAssignResourceEndpoint,
    NamespacesRemoveResourceEndpoint,
    NamespacesGetUsageEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Sub-tenants that confine domains, senders, mailboxes, contacts, templates, and API keys inside an organization",
  );
export class NamespacesGroup extends NamespacesGroupBase {}

const NewslettersGroupBase: HttpApiGroup.HttpApiGroup<
  "Newsletters",
  | typeof NewslettersListEndpoint
  | typeof NewslettersCreateEndpoint
  | typeof NewslettersGetEndpoint
  | typeof NewslettersRemoveEndpoint
  | typeof NewslettersUpdateEndpoint
> = HttpApiGroup.make("Newsletters")
  .add(
    NewslettersListEndpoint,
    NewslettersCreateEndpoint,
    NewslettersGetEndpoint,
    NewslettersRemoveEndpoint,
    NewslettersUpdateEndpoint,
  )
  .annotate(OpenApi.Description, "Newsletters, their consent topics, and publishing settings");
export class NewslettersGroup extends NewslettersGroupBase {}

const NewsletterDomainsGroupBase: HttpApiGroup.HttpApiGroup<
  "Newsletter domains",
  | typeof NewsletterDomainsListEndpoint
  | typeof NewsletterDomainsAddEndpoint
  | typeof NewsletterDomainsGetEndpoint
  | typeof NewsletterDomainsRemoveEndpoint
> = HttpApiGroup.make("Newsletter domains")
  .add(
    NewsletterDomainsListEndpoint,
    NewsletterDomainsAddEndpoint,
    NewsletterDomainsGetEndpoint,
    NewsletterDomainsRemoveEndpoint,
  )
  .annotate(OpenApi.Description, "Custom domains for newsletter archives");
export class NewsletterDomainsGroup extends NewsletterDomainsGroupBase {}

const NewsletterIssuesGroupBase: HttpApiGroup.HttpApiGroup<
  "Newsletter issues",
  | typeof NewsletterIssuesListEndpoint
  | typeof NewsletterIssuesCreateEndpoint
  | typeof NewsletterIssuesUpdateEndpoint
  | typeof NewsletterIssuesCheckEndpoint
  | typeof NewsletterIssuesGetEndpoint
  | typeof NewsletterIssuesHeadEndpoint
  | typeof NewsletterIssuesHistoryEndpoint
  | typeof NewsletterIssuesRemoveEndpoint
  | typeof NewsletterIssuesRenderEndpoint
  | typeof NewsletterIssuesRestoreEndpoint
  | typeof NewsletterIssuesSaveEndpoint
  | typeof NewsletterIssuesVersionEndpoint
  | typeof NewsletterIssuesVersionsEndpoint
  | typeof NewsletterIssuesRenderVersionEndpoint
  | typeof NewsletterIssuesOpenEndpoint
> = HttpApiGroup.make("Newsletter issues")
  .add(
    NewsletterIssuesListEndpoint,
    NewsletterIssuesCreateEndpoint,
    NewsletterIssuesUpdateEndpoint,
    NewsletterIssuesCheckEndpoint,
    NewsletterIssuesGetEndpoint,
    NewsletterIssuesHeadEndpoint,
    NewsletterIssuesHistoryEndpoint,
    NewsletterIssuesRemoveEndpoint,
    NewsletterIssuesRenderEndpoint,
    NewsletterIssuesRestoreEndpoint,
    NewsletterIssuesSaveEndpoint,
    NewsletterIssuesVersionEndpoint,
    NewsletterIssuesVersionsEndpoint,
    NewsletterIssuesRenderVersionEndpoint,
    NewsletterIssuesOpenEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Newsletter-owned newsletter Markdown files and their Git workspace",
  );
export class NewsletterIssuesGroup extends NewsletterIssuesGroupBase {}

const OperationsGroupBase: HttpApiGroup.HttpApiGroup<
  "Operations",
  typeof OperationsListEndpoint | typeof OperationsGetEndpoint | typeof OperationsRetryEndpoint
> = HttpApiGroup.make("Operations")
  .add(OperationsListEndpoint, OperationsGetEndpoint, OperationsRetryEndpoint)
  .annotate(OpenApi.Description, "Status of accepted asynchronous mutations");
export class OperationsGroup extends OperationsGroupBase {}

const OrganizationsGroupBase: HttpApiGroup.HttpApiGroup<
  "Organizations",
  | typeof OrganizationsCreateEndpoint
  | typeof OrganizationsGetEndpoint
  | typeof OrganizationsUpdateEndpoint
  | typeof OrganizationsCreateAvatarUploadEndpoint
  | typeof OrganizationsGetProfileEndpoint
  | typeof OrganizationsDeleteEndpoint
  | typeof OrganizationsAssignPersonalMailboxEndpoint
  | typeof OrganizationsInviteMemberEndpoint
  | typeof OrganizationsGetPersonalMailboxAddressOptionsEndpoint
  | typeof OrganizationsListPersonalMailboxAssignmentsEndpoint
  | typeof OrganizationsGetTrustTierEndpoint
  | typeof OrganizationsGetUsageEndpoint
> = HttpApiGroup.make("Organizations")
  .add(
    OrganizationsCreateEndpoint,
    OrganizationsGetEndpoint,
    OrganizationsUpdateEndpoint,
    OrganizationsCreateAvatarUploadEndpoint,
    OrganizationsGetProfileEndpoint,
    OrganizationsDeleteEndpoint,
    OrganizationsAssignPersonalMailboxEndpoint,
    OrganizationsInviteMemberEndpoint,
    OrganizationsGetPersonalMailboxAddressOptionsEndpoint,
    OrganizationsListPersonalMailboxAssignmentsEndpoint,
    OrganizationsGetTrustTierEndpoint,
    OrganizationsGetUsageEndpoint,
  )
  .annotate(OpenApi.Description, "Organization management and usage statistics");
export class OrganizationsGroup extends OrganizationsGroupBase {}

const PhoneNumbersGroupBase: HttpApiGroup.HttpApiGroup<
  "Phone numbers",
  | typeof PhoneNumbersListPhoneNumbersEndpoint
  | typeof PhoneNumbersPurchaseNumberEndpoint
  | typeof PhoneNumbersGetPhoneNumberEndpoint
  | typeof PhoneNumbersReleasePhoneNumberEndpoint
  | typeof PhoneNumbersGetPhoneNumberAnsweringEndpoint
  | typeof PhoneNumbersSetPhoneNumberVoiceEndpoint
  | typeof PhoneNumbersSearchAvailableNumbersEndpoint
> = HttpApiGroup.make("Phone numbers")
  .add(
    PhoneNumbersListPhoneNumbersEndpoint,
    PhoneNumbersPurchaseNumberEndpoint,
    PhoneNumbersGetPhoneNumberEndpoint,
    PhoneNumbersReleasePhoneNumberEndpoint,
    PhoneNumbersGetPhoneNumberAnsweringEndpoint,
    PhoneNumbersSetPhoneNumberVoiceEndpoint,
    PhoneNumbersSearchAvailableNumbersEndpoint,
  )
  .annotate(OpenApi.Description, "Search, order, and manage phone number inventory.");
export class PhoneNumbersGroup extends PhoneNumbersGroupBase {}

const PoliciesGroupBase: HttpApiGroup.HttpApiGroup<
  "Policies",
  | typeof PoliciesGetPolicyEndpoint
  | typeof PoliciesSetPolicyEndpoint
  | typeof PoliciesDeletePolicyEndpoint
> = HttpApiGroup.make("Policies")
  .add(PoliciesGetPolicyEndpoint, PoliciesSetPolicyEndpoint, PoliciesDeletePolicyEndpoint)
  .annotate(OpenApi.Description, "Rules governing who decides each gated action.");
export class PoliciesGroup extends PoliciesGroupBase {}

const SubscriptionsGroupBase: HttpApiGroup.HttpApiGroup<
  "Subscriptions",
  typeof SubscriptionsSubscribeEndpoint
> = HttpApiGroup.make("Subscriptions")
  .add(SubscriptionsSubscribeEndpoint)
  .annotate(OpenApi.Description, "Recipient-confirmed topic subscriptions");
export class SubscriptionsGroup extends SubscriptionsGroupBase {}

const TemplateShareLinksGroupBase: HttpApiGroup.HttpApiGroup<
  "Template share links",
  | typeof TemplateShareLinksGetEndpoint
  | typeof TemplateShareLinksCreateEndpoint
  | typeof TemplateShareLinksDeleteEndpoint
  | typeof TemplateShareLinksRenameEndpoint
  | typeof TemplateShareLinksUpdateEndpoint
> = HttpApiGroup.make("Template share links")
  .add(
    TemplateShareLinksGetEndpoint,
    TemplateShareLinksCreateEndpoint,
    TemplateShareLinksDeleteEndpoint,
    TemplateShareLinksRenameEndpoint,
    TemplateShareLinksUpdateEndpoint,
  )
  .annotate(OpenApi.Description, "Create and maintain share link snapshots.");
export class TemplateShareLinksGroup extends TemplateShareLinksGroupBase {}

const TemplateSectionsGroupBase: HttpApiGroup.HttpApiGroup<
  "Template sections",
  | typeof TemplateSectionsListEndpoint
  | typeof TemplateSectionsCreateEndpoint
  | typeof TemplateSectionsDeleteEndpoint
  | typeof TemplateSectionsRenameEndpoint
  | typeof TemplateSectionsInsertEndpoint
> = HttpApiGroup.make("Template sections")
  .add(
    TemplateSectionsListEndpoint,
    TemplateSectionsCreateEndpoint,
    TemplateSectionsDeleteEndpoint,
    TemplateSectionsRenameEndpoint,
    TemplateSectionsInsertEndpoint,
  )
  .annotate(OpenApi.Description, "Save parts of a template and insert them into other templates.");
export class TemplateSectionsGroup extends TemplateSectionsGroupBase {}

const TemplatesGroupBase: HttpApiGroup.HttpApiGroup<
  "Templates",
  | typeof TemplatesListEndpoint
  | typeof TemplatesCreateEndpoint
  | typeof TemplatesGetByIdEndpoint
  | typeof TemplatesDeleteEndpoint
  | typeof TemplatesUpdateEndpoint
  | typeof TemplatesDuplicateEndpoint
  | typeof TemplatesListInputContractsEndpoint
  | typeof TemplatesGetInputContractEndpoint
  | typeof TemplatesListPublicationsEndpoint
  | typeof TemplatesPublishEndpoint
  | typeof TemplatesGetPublicationEndpoint
  | typeof TemplatesRenderPublicationEndpoint
  | typeof TemplatesGetGitRepositoryEndpoint
  | typeof TemplatesIssueGitCredentialEndpoint
  | typeof TemplatesGetTransferEndpoint
  | typeof TemplatesTransferEndpoint
  | typeof TemplatesPreviewTransferEndpoint
  | typeof TemplatesResumeTransferEndpoint
  | typeof TemplatesOpenWorkspaceEndpoint
  | typeof TemplatesPatchWorkspaceEndpoint
  | typeof TemplatesPutWorkspaceAssetEndpoint
  | typeof TemplatesCheckWorkspaceEndpoint
  | typeof TemplatesResolveWorkspaceConflictEndpoint
  | typeof TemplatesDiffWorkspaceEndpoint
  | typeof TemplatesRenderWorkspaceFixtureEndpoint
  | typeof TemplatesWorkspaceHistoryEndpoint
  | typeof TemplatesAttachWorkspaceResourceEndpoint
  | typeof TemplatesRemoveWorkspaceResourceEndpoint
  | typeof TemplatesRestoreWorkspaceEndpoint
  | typeof TemplatesSaveWorkspaceEndpoint
  | typeof TemplatesListFamiliesEndpoint
  | typeof TemplatesCreateFamilyEndpoint
  | typeof TemplatesGetFamilyEndpoint
  | typeof TemplatesDeleteFamilyEndpoint
  | typeof TemplatesRenameFamilyEndpoint
  | typeof TemplatesAttachFamilyMemberEndpoint
  | typeof TemplatesDetachFamilyMemberEndpoint
  | typeof TemplatesCreateFamilyFromTemplateEndpoint
  | typeof TemplatesCreateFromBriefEndpoint
  | typeof TemplatesCreateFromWebsiteEndpoint
  | typeof TemplatesListProjectsEndpoint
  | typeof TemplatesGetProjectEndpoint
  | typeof TemplatesDeleteProjectEndpoint
  | typeof TemplatesPreviewProjectArchiveEndpoint
  | typeof TemplatesArchiveProjectEndpoint
  | typeof TemplatesAddEntryEndpoint
  | typeof TemplatesProjectHistoryEndpoint
  | typeof TemplatesRestoreProjectEndpoint
  | typeof TemplatesSuggestStartersEndpoint
> = HttpApiGroup.make("Templates")
  .add(
    TemplatesListEndpoint,
    TemplatesCreateEndpoint,
    TemplatesGetByIdEndpoint,
    TemplatesDeleteEndpoint,
    TemplatesUpdateEndpoint,
    TemplatesDuplicateEndpoint,
    TemplatesListInputContractsEndpoint,
    TemplatesGetInputContractEndpoint,
    TemplatesListPublicationsEndpoint,
    TemplatesPublishEndpoint,
    TemplatesGetPublicationEndpoint,
    TemplatesRenderPublicationEndpoint,
    TemplatesGetGitRepositoryEndpoint,
    TemplatesIssueGitCredentialEndpoint,
    TemplatesGetTransferEndpoint,
    TemplatesTransferEndpoint,
    TemplatesPreviewTransferEndpoint,
    TemplatesResumeTransferEndpoint,
    TemplatesOpenWorkspaceEndpoint,
    TemplatesPatchWorkspaceEndpoint,
    TemplatesPutWorkspaceAssetEndpoint,
    TemplatesCheckWorkspaceEndpoint,
    TemplatesResolveWorkspaceConflictEndpoint,
    TemplatesDiffWorkspaceEndpoint,
    TemplatesRenderWorkspaceFixtureEndpoint,
    TemplatesWorkspaceHistoryEndpoint,
    TemplatesAttachWorkspaceResourceEndpoint,
    TemplatesRemoveWorkspaceResourceEndpoint,
    TemplatesRestoreWorkspaceEndpoint,
    TemplatesSaveWorkspaceEndpoint,
    TemplatesListFamiliesEndpoint,
    TemplatesCreateFamilyEndpoint,
    TemplatesGetFamilyEndpoint,
    TemplatesDeleteFamilyEndpoint,
    TemplatesRenameFamilyEndpoint,
    TemplatesAttachFamilyMemberEndpoint,
    TemplatesDetachFamilyMemberEndpoint,
    TemplatesCreateFamilyFromTemplateEndpoint,
    TemplatesCreateFromBriefEndpoint,
    TemplatesCreateFromWebsiteEndpoint,
    TemplatesListProjectsEndpoint,
    TemplatesGetProjectEndpoint,
    TemplatesDeleteProjectEndpoint,
    TemplatesPreviewProjectArchiveEndpoint,
    TemplatesArchiveProjectEndpoint,
    TemplatesAddEntryEndpoint,
    TemplatesProjectHistoryEndpoint,
    TemplatesRestoreProjectEndpoint,
    TemplatesSuggestStartersEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Git-backed email template projects, workspace editing, immutable publications, and delivery defaults",
  );
export class TemplatesGroup extends TemplatesGroupBase {}

const TemplateRegistrationsGroupBase: HttpApiGroup.HttpApiGroup<
  "Template registrations",
  | typeof TemplateRegistrationsListEndpoint
  | typeof TemplateRegistrationsSubmitEndpoint
  | typeof TemplateRegistrationsGetEndpoint
> = HttpApiGroup.make("Template registrations")
  .add(
    TemplateRegistrationsListEndpoint,
    TemplateRegistrationsSubmitEndpoint,
    TemplateRegistrationsGetEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Provider review of template content: submission, status, and category.",
  );
export class TemplateRegistrationsGroup extends TemplateRegistrationsGroupBase {}

const TopicsGroupBase: HttpApiGroup.HttpApiGroup<
  "Topics",
  | typeof TopicsListEndpoint
  | typeof TopicsCreateEndpoint
  | typeof TopicsGetEndpoint
  | typeof TopicsRemoveEndpoint
  | typeof TopicsUpdateEndpoint
  | typeof TopicsSetDefaultEndpoint
  | typeof TopicsListSubscriptionsEndpoint
  | typeof TopicsSetSubscriptionsEndpoint
  | typeof TopicsCheckSubscriptionEndpoint
> = HttpApiGroup.make("Topics")
  .add(
    TopicsListEndpoint,
    TopicsCreateEndpoint,
    TopicsGetEndpoint,
    TopicsRemoveEndpoint,
    TopicsUpdateEndpoint,
    TopicsSetDefaultEndpoint,
    TopicsListSubscriptionsEndpoint,
    TopicsSetSubscriptionsEndpoint,
    TopicsCheckSubscriptionEndpoint,
  )
  .annotate(OpenApi.Description, "Topics and per-channel contact subscriptions");
export class TopicsGroup extends TopicsGroupBase {}

const TopicFormsGroupBase: HttpApiGroup.HttpApiGroup<
  "Topic forms",
  | typeof TopicFormsListEndpoint
  | typeof TopicFormsCreateEndpoint
  | typeof TopicFormsGetEndpoint
  | typeof TopicFormsRemoveEndpoint
  | typeof TopicFormsUpdateEndpoint
> = HttpApiGroup.make("Topic forms")
  .add(
    TopicFormsListEndpoint,
    TopicFormsCreateEndpoint,
    TopicFormsGetEndpoint,
    TopicFormsRemoveEndpoint,
    TopicFormsUpdateEndpoint,
  )
  .annotate(OpenApi.Description, "Hosted and embedded double opt-in signup forms for topics");
export class TopicFormsGroup extends TopicFormsGroupBase {}

const WebhooksGroupBase: HttpApiGroup.HttpApiGroup<
  "Webhooks",
  | typeof WebhooksListEndpoint
  | typeof WebhooksCreateEndpoint
  | typeof WebhooksGetEndpoint
  | typeof WebhooksRemoveEndpoint
  | typeof WebhooksUpdateEndpoint
  | typeof WebhooksRetryDeliveryEndpoint
  | typeof WebhooksGetLogsEndpoint
  | typeof WebhooksRegenerateSecretEndpoint
  | typeof WebhooksGetSecretEndpoint
  | typeof WebhooksGetStatsEndpoint
  | typeof WebhooksTestEndpoint
> = HttpApiGroup.make("Webhooks")
  .add(
    WebhooksListEndpoint,
    WebhooksCreateEndpoint,
    WebhooksGetEndpoint,
    WebhooksRemoveEndpoint,
    WebhooksUpdateEndpoint,
    WebhooksRetryDeliveryEndpoint,
    WebhooksGetLogsEndpoint,
    WebhooksRegenerateSecretEndpoint,
    WebhooksGetSecretEndpoint,
    WebhooksGetStatsEndpoint,
    WebhooksTestEndpoint,
  )
  .annotate(OpenApi.Description, "Customer event webhook management, testing, and delivery logs");
export class WebhooksGroup extends WebhooksGroupBase {}

const WhatsAppGroupBase: HttpApiGroup.HttpApiGroup<
  "WhatsApp",
  | typeof WhatsappListAccountsEndpoint
  | typeof WhatsappGetAccountEndpoint
  | typeof WhatsappGetMarketingLimitEndpoint
  | typeof WhatsappUpdateMarketingLimitEndpoint
  | typeof WhatsappGetMediaDownloadUrlEndpoint
  | typeof WhatsappListNumbersEndpoint
  | typeof WhatsappGetNumberEndpoint
  | typeof WhatsappDisconnectNumberEndpoint
  | typeof WhatsappUpdateNumberEndpoint
  | typeof WhatsappGetNumberAnsweringEndpoint
  | typeof WhatsappReleaseNumberEndpoint
  | typeof WhatsappSetDefaultNumberEndpoint
  | typeof WhatsappSyncNumberStatusEndpoint
  | typeof WhatsappGetServiceWindowBillingEndpoint
  | typeof WhatsappGetServiceWindowStatusEndpoint
  | typeof WhatsappCreateSignupSessionEndpoint
  | typeof WhatsappGetSignupSessionStatusEndpoint
  | typeof WhatsappCompleteSignupSessionEndpoint
  | typeof WhatsappGetStatsEndpoint
  | typeof WhatsappGetTemplateStatsEndpoint
> = HttpApiGroup.make("WhatsApp")
  .add(
    WhatsappListAccountsEndpoint,
    WhatsappGetAccountEndpoint,
    WhatsappGetMarketingLimitEndpoint,
    WhatsappUpdateMarketingLimitEndpoint,
    WhatsappGetMediaDownloadUrlEndpoint,
    WhatsappListNumbersEndpoint,
    WhatsappGetNumberEndpoint,
    WhatsappDisconnectNumberEndpoint,
    WhatsappUpdateNumberEndpoint,
    WhatsappGetNumberAnsweringEndpoint,
    WhatsappReleaseNumberEndpoint,
    WhatsappSetDefaultNumberEndpoint,
    WhatsappSyncNumberStatusEndpoint,
    WhatsappGetServiceWindowBillingEndpoint,
    WhatsappGetServiceWindowStatusEndpoint,
    WhatsappCreateSignupSessionEndpoint,
    WhatsappGetSignupSessionStatusEndpoint,
    WhatsappCompleteSignupSessionEndpoint,
    WhatsappGetStatsEndpoint,
    WhatsappGetTemplateStatsEndpoint,
  )
  .annotate(OpenApi.Description, "WhatsApp messaging, service windows, accounts, and numbers");
export class WhatsAppGroup extends WhatsAppGroupBase {}

const WhatsAppFlowsGroupBase: HttpApiGroup.HttpApiGroup<
  "WhatsApp flows",
  | typeof WhatsappFlowsListEndpoint
  | typeof WhatsappFlowsCreateEndpoint
  | typeof WhatsappFlowsGetEndpoint
  | typeof WhatsappFlowsSetEndpointEndpoint
  | typeof WhatsappFlowsRotateEndpointSecretEndpoint
  | typeof WhatsappFlowsListRegistrationsEndpoint
  | typeof WhatsappFlowsRegisterEndpoint
  | typeof WhatsappFlowsListVersionsEndpoint
  | typeof WhatsappFlowsRecordVersionEndpoint
  | typeof WhatsappFlowsRotateEncryptionKeyEndpoint
> = HttpApiGroup.make("WhatsApp flows")
  .add(
    WhatsappFlowsListEndpoint,
    WhatsappFlowsCreateEndpoint,
    WhatsappFlowsGetEndpoint,
    WhatsappFlowsSetEndpointEndpoint,
    WhatsappFlowsRotateEndpointSecretEndpoint,
    WhatsappFlowsListRegistrationsEndpoint,
    WhatsappFlowsRegisterEndpoint,
    WhatsappFlowsListVersionsEndpoint,
    WhatsappFlowsRecordVersionEndpoint,
    WhatsappFlowsRotateEncryptionKeyEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Flows authored in template projects, their versions, and their WhatsApp registrations.",
  );
export class WhatsAppFlowsGroup extends WhatsAppFlowsGroupBase {}

const WhatsAppSetupLinksGroupBase: HttpApiGroup.HttpApiGroup<
  "WhatsApp setup links",
  | typeof WhatsappSetupLinksListEndpoint
  | typeof WhatsappSetupLinksCreateEndpoint
  | typeof WhatsappSetupLinksGetEndpoint
  | typeof WhatsappSetupLinksRevokeEndpoint
> = HttpApiGroup.make("WhatsApp setup links")
  .add(
    WhatsappSetupLinksListEndpoint,
    WhatsappSetupLinksCreateEndpoint,
    WhatsappSetupLinksGetEndpoint,
    WhatsappSetupLinksRevokeEndpoint,
  )
  .annotate(
    OpenApi.Description,
    "Hosted links that connect a customer's WhatsApp number into a namespace.",
  );
export class WhatsAppSetupLinksGroup extends WhatsAppSetupLinksGroupBase {}

const WhoamiGroupBase: HttpApiGroup.HttpApiGroup<"Whoami", typeof WhoamiGetEndpoint> =
  HttpApiGroup.make("Whoami")
    .add(WhoamiGetEndpoint)
    .annotate(OpenApi.Description, "The organization and credential behind the request.");
export class WhoamiGroup extends WhoamiGroupBase {}

export class SamvaApi extends HttpApi.make("SamvaApi")
  .annotate(OpenApi.Title, "Samva API")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(
    OpenApi.Description,
    "Samva is the email and WhatsApp API for your app and your agents. Send in one typed call. Delivery events and customer replies come back as signed webhooks, and replies thread to the conversation they answer.",
  )
  .annotate(OpenApi.Servers, [{ url: "https://api.samva.dev" }])
  .add(
    AccountsGroup,
    AgentsGroup,
    AnalyticsGroup,
    AnsweringGroup,
    APIKeysGroup,
    AttachmentsGroup,
    BrandsGroup,
    CallsGroup,
    CampaignDraftsGroup,
    CampaignsGroup,
    ContactGroupsGroup,
    ContactsGroup,
    ContactEventsGroup,
    ConversationsGroup,
    CustomFieldsGroup,
    EmailGroup,
    EventsGroup,
    FeedbackGroup,
    IntegrationsGroup,
    IntegrationsCatalogGroup,
    JourneysGroup,
    LogsGroup,
    MailboxesGroup,
    MediaGroup,
    MessagesGroup,
    ScheduledMessagesGroup,
    NamespacesGroup,
    NewslettersGroup,
    NewsletterDomainsGroup,
    NewsletterIssuesGroup,
    OperationsGroup,
    OrganizationsGroup,
    PhoneNumbersGroup,
    PoliciesGroup,
    SubscriptionsGroup,
    TemplateShareLinksGroup,
    TemplateSectionsGroup,
    TemplatesGroup,
    TemplateRegistrationsGroup,
    TopicsGroup,
    TopicFormsGroup,
    WebhooksGroup,
    WhatsAppGroup,
    WhatsAppFlowsGroup,
    WhatsAppSetupLinksGroup,
    WhoamiGroup,
  ) {}
