export const SamvaErrorMetadata = {
  AgentPublishBlocked: {
    categories: [],
    retryable: false,
  },
  AnalyticsQueryError: {
    categories: [],
    retryable: false,
  },
  BillingProviderError: {
    categories: ["transient"],
    retryable: true,
  },
  BrandAddressRequiredError: {
    categories: [],
    retryable: false,
  },
  CampaignFooterRequiredError: {
    categories: [],
    retryable: false,
  },
  ConflictError: {
    categories: ["conflict"],
    retryable: false,
  },
  CredentialsError: {
    categories: [],
    retryable: false,
    rules: {
      field: "retryable",
      cases: {
        true: {
          categories: ["transient"],
          retryable: true,
        },
        false: {
          categories: [],
          retryable: false,
        },
      },
    },
  },
  DeliveryUnavailableError: {
    categories: ["transient"],
    retryable: true,
  },
  EmailChannelError: {
    categories: [],
    retryable: false,
    rules: {
      field: "reason",
      cases: {
        transport: {
          categories: ["transient"],
          retryable: true,
        },
        rejected: {
          categories: ["validation"],
          retryable: false,
        },
        rate_limited: {
          categories: ["throttling", "transient"],
          retryable: true,
        },
        auth: {
          categories: ["auth"],
          retryable: false,
        },
      },
    },
  },
  ExternalServiceError: {
    categories: ["transient"],
    retryable: true,
  },
  FlagDisabledError: {
    categories: [],
    retryable: false,
  },
  ForbiddenError: {
    categories: ["auth"],
    retryable: false,
  },
  FromAddressRequiredError: {
    categories: ["validation"],
    retryable: false,
  },
  GatewayTimeoutError: {
    categories: ["transient"],
    retryable: true,
  },
  InternalError: {
    categories: ["transient"],
    retryable: true,
  },
  MailboxSendConflictError: {
    categories: [],
    retryable: false,
  },
  MailboxSendRefusedError: {
    categories: [],
    retryable: false,
  },
  MalformedRequestError: {
    categories: ["validation"],
    retryable: false,
  },
  OnboardingReviewRequiredError: {
    categories: ["validation"],
    retryable: false,
  },
  PaymentRequiredError: {
    categories: ["billing"],
    retryable: false,
  },
  PhoneNumberProvisioningError: {
    categories: [],
    retryable: false,
  },
  RateLimitedError: {
    categories: ["throttling", "transient"],
    retryable: true,
  },
  ResourceNotFoundError: {
    categories: ["notFound"],
    retryable: false,
  },
  SenderNotReadyError: {
    categories: ["transient"],
    retryable: true,
  },
  ServiceUnavailableError: {
    categories: ["transient"],
    retryable: true,
  },
  ShareLinkUnavailable: {
    categories: [],
    retryable: false,
  },
  SlugTaken: {
    categories: [],
    retryable: false,
  },
  TemplateInUseError: {
    categories: ["conflict"],
    retryable: false,
  },
  TemplateSourceError: {
    categories: ["validation"],
    retryable: false,
  },
  UnauthorizedError: {
    categories: ["auth"],
    retryable: false,
  },
  UnsubscribeConfirmationRequiredError: {
    categories: [],
    retryable: false,
  },
  ValidationError: {
    categories: ["validation"],
    retryable: false,
  },
  WhatsAppChannelError: {
    categories: [],
    retryable: false,
    rules: {
      field: "reason",
      cases: {
        transport: {
          categories: ["transient"],
          retryable: true,
        },
        rejected: {
          categories: ["validation"],
          retryable: false,
        },
        rate_limited: {
          categories: ["throttling", "transient"],
          retryable: true,
        },
        auth: {
          categories: ["auth"],
          retryable: false,
        },
        unsupported: {
          categories: [],
          retryable: false,
        },
      },
    },
  },
  WhatsAppFlowRefusedError: {
    categories: [],
    retryable: false,
  },
  WhatsAppServiceWindowClosedError: {
    categories: [],
    retryable: false,
  },
  WhatsAppSetupLinkUnavailableError: {
    categories: [],
    retryable: false,
  },
} as const;

const operationMetadata0 = {
  group: "Accounts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata1 = {
  group: "Accounts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata2 = {
  group: "Accounts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata3 = {
  group: "Agents",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata4 = {
  group: "Agents",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata5 = {
  group: "Agents",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata6 = {
  group: "Agents",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata7 = {
  group: "Agents",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata8 = {
  group: "Agents",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata9 = {
  group: "Agents",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata10 = {
  group: "Analytics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata11 = {
  group: "Analytics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata12 = {
  group: "Answering",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata13 = {
  group: "Answering",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata14 = {
  group: "Answering",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata15 = {
  group: "Answering",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata16 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata17 = {
  group: "API Keys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata18 = {
  group: "API Keys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata19 = {
  group: "API Keys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata20 = {
  group: "Attachments",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata21 = {
  group: "Attachments",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata22 = {
  group: "Brands",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata23 = {
  group: "Brands",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata24 = {
  group: "Brands",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata25 = {
  group: "Brands",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata26 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata27 = {
  group: "Calls",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata28 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata29 = {
  group: "Calls",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata30 = {
  group: "Campaign drafts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata31 = {
  group: "Campaign drafts",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata32 = {
  group: "Campaign drafts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata33 = {
  group: "Campaign drafts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata34 = {
  group: "Campaign drafts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata35 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata36 = {
  group: "Campaigns",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata37 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata38 = {
  group: "Campaigns",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata39 = {
  group: "Campaigns",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata40 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata41 = {
  group: "Contact Groups",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata42 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata43 = {
  group: "Contact Groups",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata44 = {
  group: "Contact Groups",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata45 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata46 = {
  group: "Contacts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata47 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata48 = {
  group: "Contacts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata49 = {
  group: "Contacts",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata50 = {
  group: "Contact events",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata51 = {
  group: "Contacts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata52 = {
  group: "Contacts",
  method: "POST",
  idempotent: true,
  idempotentWhen: { field: "mode", equals: "new" },
  paginated: false,
} as const;

const operationMetadata53 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata54 = {
  group: "Conversations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata55 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata56 = {
  group: "Conversations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata57 = {
  group: "Conversations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata58 = {
  group: "Custom Fields",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata59 = {
  group: "Custom Fields",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata60 = {
  group: "Custom Fields",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata61 = {
  group: "Custom Fields",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata62 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata63 = {
  group: "Email",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata64 = {
  group: "Email",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata65 = {
  group: "Email",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata66 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata67 = {
  group: "Email",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata68 = {
  group: "Events",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Feedback",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata70 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata71 = {
  group: "Integrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata72 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata73 = {
  group: "Integrations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata74 = {
  group: "Integrations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata75 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata76 = {
  group: "Integrations catalog",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata77 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata78 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata79 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata80 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata82 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata84 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata85 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata86 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata87 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata89 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata90 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata93 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata94 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata95 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata97 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata98 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata99 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata101 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata103 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata104 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata106 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata107 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata108 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata110 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata111 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata112 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata114 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata115 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata119 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata122 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata128 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata129 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Phone numbers",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata133 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata134 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata138 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata139 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Template sections",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata141 = {
  group: "Template sections",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Template sections",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata143 = {
  group: "Template sections",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata144 = {
  group: "Template sections",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata146 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata147 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata148 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata152 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata153 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata156 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata157 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata158 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata160 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata161 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata162 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata163 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata164 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata165 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata166 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata167 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata168 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata169 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata170 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata171 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata172 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata173 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata174 = {
  group: "WhatsApp",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata175 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata176 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata177 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata178 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata179 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata180 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata181 = {
  group: "Whoami",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

export const SamvaOperations = {
  accountsList: operationMetadata0,
  accountsGet: operationMetadata0,
  accountsRemove: operationMetadata1,
  accountsCheck: operationMetadata2,
  accountsConnect: operationMetadata2,
  accountsListContactConnections: operationMetadata0,
  agentsList: operationMetadata3,
  agentsCreate: operationMetadata4,
  agentsGet: operationMetadata5,
  agentsRemove: operationMetadata6,
  agentsUpdate: operationMetadata7,
  agentsContinueOnAuto: operationMetadata4,
  agentsReplaceDraft: operationMetadata8,
  agentsGetProcedureRun: operationMetadata5,
  agentsListProcedures: operationMetadata5,
  agentsGetProcedure: operationMetadata5,
  agentsStartProcedureRun: operationMetadata9,
  agentsPublish: operationMetadata4,
  agentsPublishReview: operationMetadata5,
  agentsReadiness: operationMetadata5,
  agentsRerunTests: operationMetadata4,
  agentsListVersions: operationMetadata3,
  agentsPublishVersion: operationMetadata4,
  agentsGetVersion: operationMetadata5,
  agentsListModels: operationMetadata5,
  analyticsGetChannelStats: operationMetadata10,
  analyticsGetDeliveryMetrics: operationMetadata10,
  analyticsExportData: operationMetadata11,
  analyticsGetHourlyDistribution: operationMetadata10,
  analyticsGetStats: operationMetadata10,
  analyticsGetTopContacts: operationMetadata10,
  answeringGetHours: operationMetadata12,
  answeringReplaceHours: operationMetadata13,
  answeringPreview: operationMetadata14,
  answeringListRoutes: operationMetadata12,
  answeringGetRoute: operationMetadata12,
  answeringReplaceRoute: operationMetadata13,
  answeringReturnToSingle: operationMetadata15,
  apiKeysList: operationMetadata16,
  apiKeysCreate: operationMetadata17,
  apiKeysGet: operationMetadata18,
  apiKeysUpdate: operationMetadata19,
  apiKeysGetActivity: operationMetadata16,
  apiKeysRevoke: operationMetadata17,
  apiKeysRotate: operationMetadata17,
  apiKeysGetStats: operationMetadata18,
  attachmentsList: operationMetadata20,
  attachmentsGetById: operationMetadata20,
  attachmentsRemove: operationMetadata21,
  attachmentsDownloadUrl: operationMetadata20,
  brandsList: operationMetadata22,
  brandsCreate: operationMetadata23,
  brandsGet: operationMetadata22,
  brandsRemove: operationMetadata24,
  brandsUpdate: operationMetadata25,
  brandsSetDefault: operationMetadata23,
  callsList: operationMetadata26,
  callsPlace: operationMetadata27,
  callsGet: operationMetadata28,
  callsCancel: operationMetadata29,
  callsGetRecording: operationMetadata28,
  callsListHistory: operationMetadata26,
  callsGetHistory: operationMetadata28,
  campaignDraftsList: operationMetadata30,
  campaignDraftsCreate: operationMetadata31,
  campaignDraftsGet: operationMetadata32,
  campaignDraftsReplace: operationMetadata33,
  campaignDraftsDiscard: operationMetadata34,
  campaignDraftsPrepare: operationMetadata34,
  campaignsList: operationMetadata35,
  campaignsCreate: operationMetadata36,
  campaignsGet: operationMetadata37,
  campaignsUpdate: operationMetadata38,
  campaignsArchive: operationMetadata36,
  campaignsExcludeRecipients: operationMetadata36,
  campaignsReviewRun: operationMetadata36,
  campaignsListRuns: operationMetadata35,
  campaignsScheduleRun: operationMetadata39,
  campaignsGetRun: operationMetadata37,
  campaignsCancelRun: operationMetadata36,
  campaignsPauseRun: operationMetadata36,
  campaignsListRecipients: operationMetadata35,
  campaignsGetRunReport: operationMetadata37,
  campaignsResumeRun: operationMetadata36,
  campaignsEstimateAudience: operationMetadata36,
  campaignsPreview: operationMetadata36,
  campaignsSendTest: operationMetadata39,
  contactGroupsList: operationMetadata40,
  contactGroupsCreate: operationMetadata41,
  contactGroupsGetById: operationMetadata42,
  contactGroupsRemove: operationMetadata43,
  contactGroupsUpdate: operationMetadata44,
  contactGroupsEvaluateDynamic: operationMetadata41,
  contactGroupsGetMembers: operationMetadata40,
  contactGroupsAddMembers: operationMetadata41,
  contactGroupsRemoveMembers: operationMetadata43,
  contactGroupsPreview: operationMetadata41,
  contactsList: operationMetadata45,
  contactsCreate: operationMetadata46,
  contactsGet: operationMetadata47,
  contactsRemove: operationMetadata48,
  contactsUpdate: operationMetadata49,
  contactsGetActivityTimeline: operationMetadata45,
  contactsGetEngagement: operationMetadata47,
  contactEventsListEvents: operationMetadata50,
  contactsGetGroupMemberships: operationMetadata45,
  contactsAddIdentity: operationMetadata46,
  contactsRemoveIdentity: operationMetadata48,
  contactsSetConsent: operationMetadata51,
  contactsMerge: operationMetadata46,
  contactsMergeByConnection: operationMetadata46,
  contactsAddTags: operationMetadata46,
  contactsRemoveTags: operationMetadata48,
  contactsBulkDelete: operationMetadata46,
  contactsBulkUpdateStatus: operationMetadata46,
  contactsBulkUpdateTags: operationMetadata46,
  contactsExport: operationMetadata46,
  contactsFind: operationMetadata46,
  contactsFindOrCreate: operationMetadata46,
  contactsStartImport: operationMetadata52,
  contactsGetImportJob: operationMetadata47,
  contactsPlanImport: operationMetadata46,
  conversationsList: operationMetadata53,
  conversationsCreate: operationMetadata54,
  conversationsGetById: operationMetadata55,
  conversationsUpdate: operationMetadata56,
  conversationsAddCategories: operationMetadata54,
  conversationsRemoveCategories: operationMetadata57,
  conversationsAddChannels: operationMetadata54,
  conversationsRemoveChannels: operationMetadata57,
  conversationsAddContacts: operationMetadata54,
  conversationsRemoveContacts: operationMetadata57,
  conversationsListMessages: operationMetadata53,
  conversationsAddTags: operationMetadata54,
  conversationsRemoveTags: operationMetadata57,
  customFieldsList: operationMetadata58,
  customFieldsCreate: operationMetadata59,
  customFieldsRemove: operationMetadata60,
  customFieldsUpdate: operationMetadata61,
  emailListBlocks: operationMetadata62,
  emailAddBlock: operationMetadata63,
  emailRemoveBlock: operationMetadata64,
  emailUpdateBlock: operationMetadata65,
  emailCheckBlocked: operationMetadata63,
  emailGetBlockLogs: operationMetadata62,
  emailGetCatchAllConfig: operationMetadata66,
  emailUpdateCatchAllConfig: operationMetadata65,
  emailGetCatchAllStats: operationMetadata66,
  emailListDomains: operationMetadata62,
  emailAddDomain: operationMetadata63,
  emailGetDomainById: operationMetadata66,
  emailRemoveDomain: operationMetadata64,
  emailUpdateDomainConfig: operationMetadata65,
  emailGetCustomTracking: operationMetadata66,
  emailEnableCustomTracking: operationMetadata63,
  emailDisableCustomTracking: operationMetadata64,
  emailGetCustomTrackingDomainConnect: operationMetadata66,
  emailBuildCustomTrackingDomainConnectApplyUrl: operationMetadata63,
  emailCompleteCustomTrackingDomainConnect: operationMetadata63,
  emailRecheckCustomTracking: operationMetadata63,
  emailSetDefaultDomain: operationMetadata63,
  emailGetDeliverabilityInsights: operationMetadata66,
  emailDisableCatchAll: operationMetadata63,
  emailGetDomainConnect: operationMetadata66,
  emailBuildDomainConnectApplyUrl: operationMetadata63,
  emailCompleteDomainConnect: operationMetadata63,
  emailEnableCatchAll: operationMetadata63,
  emailEnableReceiving: operationMetadata63,
  emailGetReceivingStatus: operationMetadata66,
  emailDetectRegistrar: operationMetadata63,
  emailRotateDomainDkim: operationMetadata67,
  emailGetDomainVerification: operationMetadata66,
  emailAdvanceDomainVerification: operationMetadata63,
  emailGetDomainWarming: operationMetadata66,
  emailCreateDomainWarmingPlan: operationMetadata63,
  emailCancelDomainWarmingBatch: operationMetadata64,
  emailCompleteDomainWarming: operationMetadata63,
  emailPauseDomainWarming: operationMetadata63,
  emailUpdateDomainWarmingPolicy: operationMetadata65,
  emailResumeDomainWarming: operationMetadata63,
  emailListForwardingRules: operationMetadata66,
  emailCreateForwardingRule: operationMetadata63,
  emailDeleteForwardingRule: operationMetadata64,
  emailUpdateForwardingRule: operationMetadata65,
  emailGetForwardingLog: operationMetadata62,
  emailGetOnboardingReview: operationMetadata66,
  emailReapplyOnboardingReview: operationMetadata63,
  emailRespondToOnboardingInformationRequest: operationMetadata63,
  emailListSenders: operationMetadata62,
  emailAddSender: operationMetadata67,
  emailGetSender: operationMetadata66,
  emailRemoveSender: operationMetadata64,
  emailUpdateSender: operationMetadata65,
  emailSetDefaultSender: operationMetadata63,
  emailCheckSenderVerification: operationMetadata66,
  emailGetStats: operationMetadata66,
  emailListSuppressions: operationMetadata62,
  emailRemoveSuppression: operationMetadata64,
  emailCountSuppressions: operationMetadata66,
  emailGetTrackingDefaults: operationMetadata66,
  emailUpdateTrackingDefaults: operationMetadata65,
  emailGetRecipientTrackingPreference: operationMetadata66,
  emailUpdateRecipientTrackingPreference: operationMetadata65,
  eventsCreate: operationMetadata68,
  eventsBatch: operationMetadata68,
  feedbackSend: operationMetadata69,
  integrationsList: operationMetadata70,
  integrationsInstall: operationMetadata71,
  integrationsGet: operationMetadata72,
  integrationsRemove: operationMetadata73,
  integrationsUpdate: operationMetadata74,
  integrationsListCalendars: operationMetadata72,
  integrationsListTools: operationMetadata70,
  integrationsReadTool: operationMetadata72,
  integrationCatalogList: operationMetadata75,
  integrationCatalogPrepare: operationMetadata76,
  integrationCatalogSearch: operationMetadata77,
  journeysList: operationMetadata78,
  journeysCreate: operationMetadata79,
  journeysGet: operationMetadata80,
  journeysRemove: operationMetadata81,
  journeysUpdate: operationMetadata82,
  journeysArchive: operationMetadata79,
  journeysReplaceDraft: operationMetadata83,
  journeysPause: operationMetadata79,
  journeysPublish: operationMetadata79,
  journeysResume: operationMetadata79,
  journeysListRuns: operationMetadata78,
  journeysGetRun: operationMetadata80,
  journeysSimulate: operationMetadata79,
  journeysStats: operationMetadata80,
  journeysGetVersion: operationMetadata80,
  logsList: operationMetadata84,
  logsGet: operationMetadata85,
  mailboxesList: operationMetadata86,
  mailboxesCreate: operationMetadata87,
  mailboxesGet: operationMetadata88,
  mailboxesRemove: operationMetadata89,
  mailboxesUpdate: operationMetadata90,
  mailboxesListActions: operationMetadata86,
  mailboxesGetAction: operationMetadata88,
  mailboxesApproveAction: operationMetadata91,
  mailboxesCancelAction: operationMetadata91,
  mailboxesDenyAction: operationMetadata91,
  mailboxesRetryAction: operationMetadata91,
  mailboxesPreviewSendReview: operationMetadata88,
  mailboxesRequestSendReview: operationMetadata91,
  mailboxesDismissStoppedSend: operationMetadata91,
  mailboxesEditStoppedSend: operationMetadata91,
  mailboxesWithdrawSendReview: operationMetadata91,
  mailboxesListAddresses: operationMetadata88,
  mailboxesGetAgentActivity: operationMetadata88,
  mailboxesListAutomatedSends: operationMetadata86,
  mailboxesGetAutomatedSend: operationMetadata88,
  mailboxesWriteDraft: operationMetadata91,
  mailboxesListDrafts: operationMetadata86,
  mailboxesCreateDraft: operationMetadata91,
  mailboxesGetDraft: operationMetadata88,
  mailboxesDeleteDraft: operationMetadata89,
  mailboxesUpdateDraft: operationMetadata90,
  mailboxesGetDraftDesign: operationMetadata88,
  mailboxesUpdateDraftDesign: operationMetadata90,
  mailboxesSuggestDraftField: operationMetadata91,
  mailboxesApplyDraftTemplate: operationMetadata91,
  mailboxesScheduleDraft: operationMetadata91,
  mailboxesListDraftScheduledCopies: operationMetadata88,
  mailboxesSendDraft: operationMetadata87,
  mailboxesChangeDraftSender: operationMetadata91,
  mailboxesCreateEndpoint: operationMetadata91,
  mailboxesRemoveEndpoint: operationMetadata89,
  mailboxesUpdateEndpoint: operationMetadata90,
  mailboxesListEvents: operationMetadata86,
  mailboxesListFolders: operationMetadata88,
  mailboxesListGrants: operationMetadata86,
  mailboxesCreateGrant: operationMetadata91,
  mailboxesRevokeGrant: operationMetadata89,
  mailboxesUpdateGrant: operationMetadata90,
  mailboxesListImports: operationMetadata88,
  mailboxesGetImport: operationMetadata88,
  mailboxesDiscardImport: operationMetadata89,
  mailboxesStartImport: operationMetadata91,
  mailboxesDiscardImportUpload: operationMetadata89,
  mailboxesCompleteImportUpload: operationMetadata91,
  mailboxesSignImportUploadParts: operationMetadata91,
  mailboxesCreateImportUpload: operationMetadata91,
  mailboxesListInvites: operationMetadata88,
  mailboxesListLabels: operationMetadata88,
  mailboxesCreateLabel: operationMetadata91,
  mailboxesDeleteLabel: operationMetadata89,
  mailboxesUpdateLabel: operationMetadata90,
  mailboxesSendMessage: operationMetadata87,
  mailboxesGetMessage: operationMetadata88,
  mailboxesGetMessageAttachment: operationMetadata88,
  mailboxesCopyMessageAttachment: operationMetadata91,
  mailboxesForward: operationMetadata87,
  mailboxesGetMessageRaw: operationMetadata88,
  mailboxesReply: operationMetadata87,
  mailboxesReplyAll: operationMetadata87,
  mailboxesRsvp: operationMetadata87,
  mailboxesPause: operationMetadata91,
  mailboxesResume: operationMetadata91,
  mailboxesListScheduledSends: operationMetadata86,
  mailboxesUnscheduleSend: operationMetadata89,
  mailboxesRescheduleSend: operationMetadata90,
  mailboxesSendScheduledNow: operationMetadata91,
  mailboxesGetSendingStatus: operationMetadata88,
  mailboxesEmptySpam: operationMetadata91,
  mailboxesListSpamHeld: operationMetadata86,
  mailboxesDiscardSpamHeld: operationMetadata91,
  mailboxesListThreads: operationMetadata86,
  mailboxesGetThread: operationMetadata88,
  mailboxesDeleteThread: operationMetadata89,
  mailboxesUpdateThread: operationMetadata90,
  mailboxesGetThreadContent: operationMetadata86,
  mailboxesListThreadFilterApplications: operationMetadata88,
  mailboxesAddThreadLabels: operationMetadata91,
  mailboxesRemoveThreadLabels: operationMetadata89,
  mailboxesListThreadMessages: operationMetadata86,
  mailboxesListThreadNotes: operationMetadata86,
  mailboxesCreateNote: operationMetadata91,
  mailboxesDeleteNote: operationMetadata89,
  mailboxesUpdateNote: operationMetadata90,
  mailboxesGetThreadReader: operationMetadata88,
  mailboxesUnsubscribeThread: operationMetadata91,
  mailboxesEmptyTrash: operationMetadata91,
  mailboxesListOrganizationDrafts: operationMetadata86,
  mailboxesListFilters: operationMetadata88,
  mailboxesCreateFilter: operationMetadata91,
  mailboxesUpdateFilter: operationMetadata92,
  mailboxesDeleteFilter: operationMetadata89,
  mailboxesApplyFilter: operationMetadata91,
  mailboxesListFilterCatches: operationMetadata88,
  mailboxesCorrectFilterApplication: operationMetadata91,
  mailboxesUndoFilterCorrection: operationMetadata91,
  mailboxesPreviewSavedFilter: operationMetadata91,
  mailboxesTurnOnFilter: operationMetadata91,
  mailboxesListBundles: operationMetadata88,
  mailboxesOpenBundle: operationMetadata91,
  mailboxesDraftFilter: operationMetadata91,
  mailboxesImportGmailFilters: operationMetadata91,
  mailboxesPreviewGmailFilterImport: operationMetadata91,
  mailboxesListFilterHealth: operationMetadata88,
  mailboxesReorderFilters: operationMetadata92,
  mailboxesPreviewFilter: operationMetadata91,
  mailboxesGetFilterRun: operationMetadata88,
  mailboxesUndoFilterRun: operationMetadata91,
  mailboxesListFilterSuggestions: operationMetadata88,
  mailboxesProposeFilter: operationMetadata91,
  mailboxesAcceptFilterSuggestion: operationMetadata91,
  mailboxesDismissFilterSuggestion: operationMetadata91,
  mailboxesListFollowUps: operationMetadata86,
  mailboxesCreateFollowUp: operationMetadata87,
  mailboxesGetFollowUp: operationMetadata88,
  mailboxesUpdateFollowUp: operationMetadata90,
  mailboxesListIdentities: operationMetadata86,
  mailboxesGetNeedsYou: operationMetadata86,
  mailboxesListSplits: operationMetadata88,
  mailboxesCreateSplit: operationMetadata91,
  mailboxesUpdateSplit: operationMetadata92,
  mailboxesDeleteSplit: operationMetadata89,
  mailboxesCountSplits: operationMetadata88,
  mailboxesListOrganizationThreads: operationMetadata86,
  mailboxesBatchGetThreads: operationMetadata88,
  mailboxesListWaiting: operationMetadata86,
  mediaCreate: operationMetadata93,
  mediaGetById: operationMetadata94,
  mediaRemove: operationMetadata95,
  mediaComplete: operationMetadata93,
  mediaDownloadUrl: operationMetadata94,
  messagesList: operationMetadata96,
  messagesSend: operationMetadata97,
  messagesGet: operationMetadata98,
  messagesRemove: operationMetadata99,
  messagesGetContent: operationMetadata98,
  messagesListDeliveries: operationMetadata98,
  messagesGetEmail: operationMetadata98,
  messagesGetEvents: operationMetadata96,
  messagesGetStatus: operationMetadata98,
  scheduledMessagesList: operationMetadata100,
  scheduledMessagesCreate: operationMetadata101,
  scheduledMessagesGet: operationMetadata102,
  scheduledMessagesCancel: operationMetadata103,
  scheduledMessagesResume: operationMetadata103,
  messagesValidateEmail: operationMetadata104,
  namespacesList: operationMetadata105,
  namespacesCreate: operationMetadata106,
  namespacesGet: operationMetadata107,
  namespacesRemove: operationMetadata108,
  namespacesUpdate: operationMetadata109,
  namespacesListPortalLinks: operationMetadata105,
  namespacesCreatePortalLink: operationMetadata106,
  namespacesRevokePortalLink: operationMetadata108,
  namespacesAssignResource: operationMetadata106,
  namespacesRemoveResource: operationMetadata108,
  namespacesGetUsage: operationMetadata107,
  newslettersList: operationMetadata110,
  newslettersCreate: operationMetadata111,
  newslettersGet: operationMetadata110,
  newslettersRemove: operationMetadata112,
  newslettersUpdate: operationMetadata113,
  newsletterDomainsList: operationMetadata114,
  newsletterDomainsAdd: operationMetadata115,
  newsletterDomainsGet: operationMetadata116,
  newsletterDomainsRemove: operationMetadata117,
  newsletterIssuesList: operationMetadata118,
  newsletterIssuesCreate: operationMetadata119,
  newsletterIssuesUpdate: operationMetadata120,
  newsletterIssuesCheck: operationMetadata119,
  newsletterIssuesGet: operationMetadata118,
  newsletterIssuesHead: operationMetadata118,
  newsletterIssuesHistory: operationMetadata118,
  newsletterIssuesRemove: operationMetadata119,
  newsletterIssuesRender: operationMetadata119,
  newsletterIssuesRestore: operationMetadata119,
  newsletterIssuesSave: operationMetadata119,
  newsletterIssuesVersion: operationMetadata118,
  newsletterIssuesVersions: operationMetadata118,
  newsletterIssuesRenderVersion: operationMetadata119,
  newsletterIssuesOpen: operationMetadata118,
  operationsList: operationMetadata121,
  operationsGet: operationMetadata122,
  operationsRetry: operationMetadata123,
  organizationsCreate: operationMetadata124,
  organizationsGet: operationMetadata125,
  organizationsUpdate: operationMetadata126,
  organizationsCreateAvatarUpload: operationMetadata124,
  organizationsGetProfile: operationMetadata125,
  organizationsDelete: operationMetadata127,
  organizationsAssignPersonalMailbox: operationMetadata124,
  organizationsInviteMember: operationMetadata124,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata125,
  organizationsListPersonalMailboxAssignments: operationMetadata125,
  organizationsGetTrustTier: operationMetadata125,
  organizationsGetUsage: operationMetadata125,
  phoneNumbersListPhoneNumbers: operationMetadata128,
  phoneNumbersPurchaseNumber: operationMetadata129,
  phoneNumbersGetPhoneNumber: operationMetadata128,
  phoneNumbersReleasePhoneNumber: operationMetadata130,
  phoneNumbersGetPhoneNumberAnswering: operationMetadata128,
  phoneNumbersSetPhoneNumberVoice: operationMetadata131,
  phoneNumbersSearchAvailableNumbers: operationMetadata128,
  policiesGetPolicy: operationMetadata132,
  policiesSetPolicy: operationMetadata133,
  policiesDeletePolicy: operationMetadata134,
  subscriptionsSubscribe: operationMetadata135,
  templateShareLinksGet: operationMetadata136,
  templateShareLinksCreate: operationMetadata137,
  templateShareLinksDelete: operationMetadata138,
  templateShareLinksRename: operationMetadata139,
  templateShareLinksUpdate: operationMetadata137,
  templateSectionsList: operationMetadata140,
  templateSectionsCreate: operationMetadata141,
  templateSectionsDelete: operationMetadata142,
  templateSectionsRename: operationMetadata143,
  templateSectionsInsert: operationMetadata144,
  templatesList: operationMetadata145,
  templatesCreate: operationMetadata146,
  templatesGetById: operationMetadata147,
  templatesDelete: operationMetadata148,
  templatesUpdate: operationMetadata149,
  templatesDuplicate: operationMetadata146,
  templatesListInputContracts: operationMetadata145,
  templatesGetInputContract: operationMetadata147,
  templatesListPublications: operationMetadata145,
  templatesPublish: operationMetadata146,
  templatesGetPublication: operationMetadata147,
  templatesRenderPublication: operationMetadata150,
  templateRegistrationsList: operationMetadata151,
  templateRegistrationsSubmit: operationMetadata152,
  templateRegistrationsGet: operationMetadata151,
  templatesGetGitRepository: operationMetadata147,
  templatesIssueGitCredential: operationMetadata150,
  templatesGetTransfer: operationMetadata147,
  templatesTransfer: operationMetadata146,
  templatesPreviewTransfer: operationMetadata150,
  templatesResumeTransfer: operationMetadata150,
  templatesOpenWorkspace: operationMetadata150,
  templatesPatchWorkspace: operationMetadata153,
  templatesPutWorkspaceAsset: operationMetadata154,
  templatesCheckWorkspace: operationMetadata150,
  templatesResolveWorkspaceConflict: operationMetadata146,
  templatesDiffWorkspace: operationMetadata150,
  templatesRenderWorkspaceFixture: operationMetadata150,
  templatesWorkspaceHistory: operationMetadata147,
  templatesAttachWorkspaceResource: operationMetadata146,
  templatesRemoveWorkspaceResource: operationMetadata146,
  templatesRestoreWorkspace: operationMetadata146,
  templatesSaveWorkspace: operationMetadata146,
  templatesListFamilies: operationMetadata145,
  templatesCreateFamily: operationMetadata150,
  templatesGetFamily: operationMetadata147,
  templatesDeleteFamily: operationMetadata148,
  templatesRenameFamily: operationMetadata149,
  templatesAttachFamilyMember: operationMetadata150,
  templatesDetachFamilyMember: operationMetadata148,
  templatesCreateFamilyFromTemplate: operationMetadata150,
  templatesCreateFromBrief: operationMetadata146,
  templatesCreateFromWebsite: operationMetadata146,
  templatesListProjects: operationMetadata145,
  templatesGetProject: operationMetadata147,
  templatesDeleteProject: operationMetadata148,
  templatesPreviewProjectArchive: operationMetadata147,
  templatesArchiveProject: operationMetadata150,
  templatesAddEntry: operationMetadata150,
  templatesProjectHistory: operationMetadata147,
  templatesRestoreProject: operationMetadata150,
  templatesSuggestStarters: operationMetadata150,
  topicsList: operationMetadata155,
  topicsCreate: operationMetadata156,
  topicsGet: operationMetadata157,
  topicsRemove: operationMetadata158,
  topicsUpdate: operationMetadata159,
  topicsSetDefault: operationMetadata156,
  topicFormsList: operationMetadata160,
  topicFormsCreate: operationMetadata161,
  topicFormsGet: operationMetadata160,
  topicFormsRemove: operationMetadata162,
  topicFormsUpdate: operationMetadata163,
  topicsListSubscriptions: operationMetadata155,
  topicsSetSubscriptions: operationMetadata156,
  topicsCheckSubscription: operationMetadata157,
  webhooksList: operationMetadata164,
  webhooksCreate: operationMetadata165,
  webhooksGet: operationMetadata166,
  webhooksRemove: operationMetadata167,
  webhooksUpdate: operationMetadata168,
  webhooksRetryDelivery: operationMetadata165,
  webhooksGetLogs: operationMetadata164,
  webhooksRegenerateSecret: operationMetadata165,
  webhooksGetSecret: operationMetadata166,
  webhooksGetStats: operationMetadata166,
  webhooksTest: operationMetadata165,
  whatsappListAccounts: operationMetadata169,
  whatsappGetAccount: operationMetadata170,
  whatsappFlowsList: operationMetadata171,
  whatsappFlowsCreate: operationMetadata172,
  whatsappFlowsGet: operationMetadata171,
  whatsappFlowsSetEndpoint: operationMetadata173,
  whatsappFlowsRotateEndpointSecret: operationMetadata172,
  whatsappFlowsListRegistrations: operationMetadata171,
  whatsappFlowsRegister: operationMetadata172,
  whatsappFlowsListVersions: operationMetadata171,
  whatsappFlowsRecordVersion: operationMetadata172,
  whatsappFlowsRotateEncryptionKey: operationMetadata172,
  whatsappGetMarketingLimit: operationMetadata170,
  whatsappUpdateMarketingLimit: operationMetadata174,
  whatsappGetMediaDownloadUrl: operationMetadata170,
  whatsappListNumbers: operationMetadata169,
  whatsappGetNumber: operationMetadata170,
  whatsappDisconnectNumber: operationMetadata175,
  whatsappUpdateNumber: operationMetadata176,
  whatsappGetNumberAnswering: operationMetadata170,
  whatsappReleaseNumber: operationMetadata177,
  whatsappSetDefaultNumber: operationMetadata177,
  whatsappSyncNumberStatus: operationMetadata177,
  whatsappGetServiceWindowBilling: operationMetadata170,
  whatsappGetServiceWindowStatus: operationMetadata170,
  whatsappSetupLinksList: operationMetadata178,
  whatsappSetupLinksCreate: operationMetadata179,
  whatsappSetupLinksGet: operationMetadata180,
  whatsappSetupLinksRevoke: operationMetadata179,
  whatsappCreateSignupSession: operationMetadata177,
  whatsappGetSignupSessionStatus: operationMetadata170,
  whatsappCompleteSignupSession: operationMetadata177,
  whatsappGetStats: operationMetadata170,
  whatsappGetTemplateStats: operationMetadata170,
  whoamiGet: operationMetadata181,
} as const;
