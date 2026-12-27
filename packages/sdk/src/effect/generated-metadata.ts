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
  group: "Approval requests",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata21 = {
  group: "Approval requests",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata22 = {
  group: "Attachments",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata23 = {
  group: "Attachments",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata24 = {
  group: "Brands",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata25 = {
  group: "Brands",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata26 = {
  group: "Brands",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata27 = {
  group: "Brands",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata28 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata29 = {
  group: "Calls",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata30 = {
  group: "Calls",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata31 = {
  group: "Calls",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata32 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata33 = {
  group: "Campaigns",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata34 = {
  group: "Campaigns",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata35 = {
  group: "Campaigns",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata36 = {
  group: "Campaigns",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata37 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata38 = {
  group: "Contact Groups",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata39 = {
  group: "Contact Groups",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata40 = {
  group: "Contact Groups",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata41 = {
  group: "Contact Groups",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata42 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata43 = {
  group: "Contacts",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata44 = {
  group: "Contacts",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata45 = {
  group: "Contacts",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata46 = {
  group: "Contacts",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata47 = {
  group: "Contact events",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata48 = {
  group: "Contacts",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata49 = {
  group: "Contacts",
  method: "POST",
  idempotent: true,
  idempotentWhen: { field: "mode", equals: "new" },
  paginated: false,
} as const;

const operationMetadata50 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata51 = {
  group: "Conversations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata52 = {
  group: "Conversations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata53 = {
  group: "Conversations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata54 = {
  group: "Conversations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata55 = {
  group: "Custom Fields",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata56 = {
  group: "Custom Fields",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata57 = {
  group: "Custom Fields",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata58 = {
  group: "Custom Fields",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata59 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata60 = {
  group: "Email",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata61 = {
  group: "Email",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata62 = {
  group: "Email",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata63 = {
  group: "Email",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata64 = {
  group: "Email",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata65 = {
  group: "Events",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata66 = {
  group: "Feedback",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata67 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata68 = {
  group: "Integrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata69 = {
  group: "Integrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata70 = {
  group: "Integrations",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata71 = {
  group: "Integrations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata72 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata73 = {
  group: "Integrations catalog",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata74 = {
  group: "Integrations catalog",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata75 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata76 = {
  group: "Journeys",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata77 = {
  group: "Journeys",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata78 = {
  group: "Journeys",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata79 = {
  group: "Journeys",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata80 = {
  group: "Journeys",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata81 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata82 = {
  group: "Logs",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata83 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata84 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata85 = {
  group: "Mailboxes",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata86 = {
  group: "Mailboxes",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata87 = {
  group: "Mailboxes",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata88 = {
  group: "Mailboxes",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata89 = {
  group: "Mailboxes",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata90 = {
  group: "Media",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata91 = {
  group: "Media",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata92 = {
  group: "Media",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata93 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata94 = {
  group: "Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata95 = {
  group: "Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata96 = {
  group: "Messages",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata97 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata98 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata99 = {
  group: "Scheduled Messages",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata100 = {
  group: "Scheduled Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata101 = {
  group: "Messages",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata102 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata103 = {
  group: "Namespaces",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata104 = {
  group: "Namespaces",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata105 = {
  group: "Namespaces",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata106 = {
  group: "Namespaces",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata107 = {
  group: "Newsletters",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata108 = {
  group: "Newsletters",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata109 = {
  group: "Newsletters",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata110 = {
  group: "Newsletters",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata111 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata112 = {
  group: "Newsletter domains",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata113 = {
  group: "Newsletter domains",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata114 = {
  group: "Newsletter domains",
  method: "DELETE",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata115 = {
  group: "Newsletter issues",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata116 = {
  group: "Newsletter issues",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata117 = {
  group: "Newsletter issues",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata118 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata119 = {
  group: "Operations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata120 = {
  group: "Operations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata121 = {
  group: "Organizations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata122 = {
  group: "Organizations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata123 = {
  group: "Organizations",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata124 = {
  group: "Organizations",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata125 = {
  group: "Phone numbers",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata126 = {
  group: "Phone numbers",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata127 = {
  group: "Phone numbers",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata128 = {
  group: "Phone numbers",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata129 = {
  group: "Policies",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata130 = {
  group: "Policies",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata131 = {
  group: "Policies",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata132 = {
  group: "Subscriptions",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata133 = {
  group: "Template share links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata134 = {
  group: "Template share links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata135 = {
  group: "Template share links",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata136 = {
  group: "Template share links",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata137 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata138 = {
  group: "Templates",
  method: "POST",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata139 = {
  group: "Templates",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata140 = {
  group: "Templates",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata141 = {
  group: "Templates",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata142 = {
  group: "Templates",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata143 = {
  group: "Template registrations",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata144 = {
  group: "Template registrations",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata145 = {
  group: "Templates",
  method: "PATCH",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata146 = {
  group: "Templates",
  method: "PUT",
  idempotent: true,
  paginated: false,
} as const;

const operationMetadata147 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata148 = {
  group: "Topics",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata149 = {
  group: "Topics",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata150 = {
  group: "Topics",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata151 = {
  group: "Topics",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata152 = {
  group: "Topic forms",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata153 = {
  group: "Topic forms",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata154 = {
  group: "Topic forms",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata155 = {
  group: "Topic forms",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata156 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata157 = {
  group: "Webhooks",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata158 = {
  group: "Webhooks",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata159 = {
  group: "Webhooks",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata160 = {
  group: "Webhooks",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata161 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata162 = {
  group: "WhatsApp",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata163 = {
  group: "WhatsApp flows",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata164 = {
  group: "WhatsApp flows",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata165 = {
  group: "WhatsApp flows",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata166 = {
  group: "WhatsApp",
  method: "PUT",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata167 = {
  group: "WhatsApp",
  method: "DELETE",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata168 = {
  group: "WhatsApp",
  method: "PATCH",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata169 = {
  group: "WhatsApp",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata170 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: true,
} as const;

const operationMetadata171 = {
  group: "WhatsApp setup links",
  method: "POST",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata172 = {
  group: "WhatsApp setup links",
  method: "GET",
  idempotent: false,
  paginated: false,
} as const;

const operationMetadata173 = {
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
  approvalRequestsCreate: operationMetadata20,
  approvalRequestsGet: operationMetadata21,
  approvalRequestsApprove: operationMetadata20,
  approvalRequestsReject: operationMetadata20,
  approvalRequestsReview: operationMetadata21,
  approvalRequestsApproveAll: operationMetadata20,
  approvalRequestsPropose: operationMetadata20,
  attachmentsList: operationMetadata22,
  attachmentsGetById: operationMetadata22,
  attachmentsRemove: operationMetadata23,
  attachmentsDownloadUrl: operationMetadata22,
  brandsList: operationMetadata24,
  brandsCreate: operationMetadata25,
  brandsGet: operationMetadata24,
  brandsRemove: operationMetadata26,
  brandsUpdate: operationMetadata27,
  brandsSetDefault: operationMetadata25,
  callsList: operationMetadata28,
  callsPlace: operationMetadata29,
  callsGet: operationMetadata30,
  callsCancel: operationMetadata31,
  callsGetRecording: operationMetadata30,
  callsListHistory: operationMetadata28,
  callsGetHistory: operationMetadata30,
  campaignsList: operationMetadata32,
  campaignsCreate: operationMetadata33,
  campaignsGet: operationMetadata34,
  campaignsUpdate: operationMetadata35,
  campaignsArchive: operationMetadata33,
  campaignsExcludeRecipients: operationMetadata33,
  campaignsListRuns: operationMetadata32,
  campaignsScheduleRun: operationMetadata36,
  campaignsGetRun: operationMetadata34,
  campaignsCancelRun: operationMetadata33,
  campaignsPauseRun: operationMetadata33,
  campaignsListRecipients: operationMetadata32,
  campaignsGetRunReport: operationMetadata34,
  campaignsResumeRun: operationMetadata33,
  campaignsEstimateAudience: operationMetadata33,
  campaignsPreview: operationMetadata33,
  campaignsSendTest: operationMetadata33,
  contactGroupsList: operationMetadata37,
  contactGroupsCreate: operationMetadata38,
  contactGroupsGetById: operationMetadata39,
  contactGroupsRemove: operationMetadata40,
  contactGroupsUpdate: operationMetadata41,
  contactGroupsEvaluateDynamic: operationMetadata38,
  contactGroupsGetMembers: operationMetadata37,
  contactGroupsAddMembers: operationMetadata38,
  contactGroupsRemoveMembers: operationMetadata40,
  contactGroupsPreview: operationMetadata38,
  contactsList: operationMetadata42,
  contactsCreate: operationMetadata43,
  contactsGet: operationMetadata44,
  contactsRemove: operationMetadata45,
  contactsUpdate: operationMetadata46,
  contactsGetActivityTimeline: operationMetadata42,
  contactsGetEngagement: operationMetadata44,
  contactEventsListEvents: operationMetadata47,
  contactsGetGroupMemberships: operationMetadata42,
  contactsAddIdentity: operationMetadata43,
  contactsRemoveIdentity: operationMetadata45,
  contactsSetConsent: operationMetadata48,
  contactsMerge: operationMetadata43,
  contactsMergeByConnection: operationMetadata43,
  contactsAddTags: operationMetadata43,
  contactsRemoveTags: operationMetadata45,
  contactsBulkDelete: operationMetadata43,
  contactsBulkUpdateStatus: operationMetadata43,
  contactsBulkUpdateTags: operationMetadata43,
  contactsExport: operationMetadata43,
  contactsFind: operationMetadata43,
  contactsFindOrCreate: operationMetadata43,
  contactsStartImport: operationMetadata49,
  contactsGetImportJob: operationMetadata44,
  contactsPlanImport: operationMetadata43,
  conversationsList: operationMetadata50,
  conversationsCreate: operationMetadata51,
  conversationsGetById: operationMetadata52,
  conversationsUpdate: operationMetadata53,
  conversationsAddCategories: operationMetadata51,
  conversationsRemoveCategories: operationMetadata54,
  conversationsAddChannels: operationMetadata51,
  conversationsRemoveChannels: operationMetadata54,
  conversationsAddContacts: operationMetadata51,
  conversationsRemoveContacts: operationMetadata54,
  conversationsListMessages: operationMetadata50,
  conversationsAddTags: operationMetadata51,
  conversationsRemoveTags: operationMetadata54,
  customFieldsList: operationMetadata55,
  customFieldsCreate: operationMetadata56,
  customFieldsRemove: operationMetadata57,
  customFieldsUpdate: operationMetadata58,
  emailListBlocks: operationMetadata59,
  emailAddBlock: operationMetadata60,
  emailRemoveBlock: operationMetadata61,
  emailUpdateBlock: operationMetadata62,
  emailCheckBlocked: operationMetadata60,
  emailGetBlockLogs: operationMetadata59,
  emailGetCatchAllConfig: operationMetadata63,
  emailUpdateCatchAllConfig: operationMetadata62,
  emailGetCatchAllStats: operationMetadata63,
  emailListDomains: operationMetadata59,
  emailAddDomain: operationMetadata60,
  emailGetDomainById: operationMetadata63,
  emailRemoveDomain: operationMetadata61,
  emailUpdateDomainConfig: operationMetadata62,
  emailGetCustomTracking: operationMetadata63,
  emailEnableCustomTracking: operationMetadata60,
  emailDisableCustomTracking: operationMetadata61,
  emailGetCustomTrackingDomainConnect: operationMetadata63,
  emailBuildCustomTrackingDomainConnectApplyUrl: operationMetadata60,
  emailCompleteCustomTrackingDomainConnect: operationMetadata60,
  emailRecheckCustomTracking: operationMetadata60,
  emailSetDefaultDomain: operationMetadata60,
  emailGetDeliverabilityInsights: operationMetadata63,
  emailDisableCatchAll: operationMetadata60,
  emailGetDomainConnect: operationMetadata63,
  emailBuildDomainConnectApplyUrl: operationMetadata60,
  emailCompleteDomainConnect: operationMetadata60,
  emailEnableCatchAll: operationMetadata60,
  emailEnableReceiving: operationMetadata60,
  emailGetReceivingStatus: operationMetadata63,
  emailDetectRegistrar: operationMetadata60,
  emailRotateDomainDkim: operationMetadata64,
  emailGetDomainVerification: operationMetadata63,
  emailAdvanceDomainVerification: operationMetadata60,
  emailGetDomainWarming: operationMetadata63,
  emailCreateDomainWarmingPlan: operationMetadata60,
  emailCancelDomainWarmingBatch: operationMetadata61,
  emailCompleteDomainWarming: operationMetadata60,
  emailPauseDomainWarming: operationMetadata60,
  emailUpdateDomainWarmingPolicy: operationMetadata62,
  emailResumeDomainWarming: operationMetadata60,
  emailListForwardingRules: operationMetadata63,
  emailCreateForwardingRule: operationMetadata60,
  emailDeleteForwardingRule: operationMetadata61,
  emailUpdateForwardingRule: operationMetadata62,
  emailGetForwardingLog: operationMetadata59,
  emailGetOnboardingReview: operationMetadata63,
  emailReapplyOnboardingReview: operationMetadata60,
  emailRespondToOnboardingInformationRequest: operationMetadata60,
  emailListSenders: operationMetadata59,
  emailAddSender: operationMetadata64,
  emailGetSender: operationMetadata63,
  emailRemoveSender: operationMetadata61,
  emailUpdateSender: operationMetadata62,
  emailSetDefaultSender: operationMetadata60,
  emailCheckSenderVerification: operationMetadata63,
  emailGetStats: operationMetadata63,
  emailListSuppressions: operationMetadata59,
  emailRemoveSuppression: operationMetadata61,
  emailCountSuppressions: operationMetadata63,
  emailGetTrackingDefaults: operationMetadata63,
  emailUpdateTrackingDefaults: operationMetadata62,
  emailGetRecipientTrackingPreference: operationMetadata63,
  emailUpdateRecipientTrackingPreference: operationMetadata62,
  eventsCreate: operationMetadata65,
  eventsBatch: operationMetadata65,
  feedbackSend: operationMetadata66,
  integrationsList: operationMetadata67,
  integrationsInstall: operationMetadata68,
  integrationsGet: operationMetadata69,
  integrationsRemove: operationMetadata70,
  integrationsUpdate: operationMetadata71,
  integrationsListCalendars: operationMetadata69,
  integrationsListTools: operationMetadata67,
  integrationsReadTool: operationMetadata69,
  integrationCatalogList: operationMetadata72,
  integrationCatalogPrepare: operationMetadata73,
  integrationCatalogSearch: operationMetadata74,
  journeysList: operationMetadata75,
  journeysCreate: operationMetadata76,
  journeysGet: operationMetadata77,
  journeysRemove: operationMetadata78,
  journeysUpdate: operationMetadata79,
  journeysArchive: operationMetadata76,
  journeysReplaceDraft: operationMetadata80,
  journeysPause: operationMetadata76,
  journeysPublish: operationMetadata76,
  journeysResume: operationMetadata76,
  journeysListRuns: operationMetadata75,
  journeysGetRun: operationMetadata77,
  journeysStats: operationMetadata77,
  journeysGetVersion: operationMetadata77,
  logsList: operationMetadata81,
  logsGet: operationMetadata82,
  mailboxesList: operationMetadata83,
  mailboxesCreate: operationMetadata84,
  mailboxesGet: operationMetadata85,
  mailboxesRemove: operationMetadata86,
  mailboxesUpdate: operationMetadata87,
  mailboxesListActions: operationMetadata83,
  mailboxesGetAction: operationMetadata85,
  mailboxesApproveAction: operationMetadata88,
  mailboxesCancelAction: operationMetadata88,
  mailboxesDenyAction: operationMetadata88,
  mailboxesRetryAction: operationMetadata88,
  mailboxesPreviewSendReview: operationMetadata85,
  mailboxesRequestSendReview: operationMetadata88,
  mailboxesDismissStoppedSend: operationMetadata88,
  mailboxesEditStoppedSend: operationMetadata88,
  mailboxesWithdrawSendReview: operationMetadata88,
  mailboxesListAddresses: operationMetadata85,
  mailboxesGetAgentActivity: operationMetadata85,
  mailboxesListAutomatedSends: operationMetadata83,
  mailboxesGetAutomatedSend: operationMetadata85,
  mailboxesListDrafts: operationMetadata83,
  mailboxesCreateDraft: operationMetadata88,
  mailboxesGetDraft: operationMetadata85,
  mailboxesDeleteDraft: operationMetadata86,
  mailboxesUpdateDraft: operationMetadata87,
  mailboxesScheduleDraft: operationMetadata88,
  mailboxesSendDraft: operationMetadata84,
  mailboxesChangeDraftSender: operationMetadata88,
  mailboxesCreateEndpoint: operationMetadata88,
  mailboxesRemoveEndpoint: operationMetadata86,
  mailboxesUpdateEndpoint: operationMetadata87,
  mailboxesListEvents: operationMetadata83,
  mailboxesListFolders: operationMetadata85,
  mailboxesListGrants: operationMetadata83,
  mailboxesCreateGrant: operationMetadata88,
  mailboxesRevokeGrant: operationMetadata86,
  mailboxesUpdateGrant: operationMetadata87,
  mailboxesListImports: operationMetadata85,
  mailboxesGetImport: operationMetadata85,
  mailboxesDiscardImport: operationMetadata86,
  mailboxesStartImport: operationMetadata88,
  mailboxesDiscardImportUpload: operationMetadata86,
  mailboxesCompleteImportUpload: operationMetadata88,
  mailboxesSignImportUploadParts: operationMetadata88,
  mailboxesCreateImportUpload: operationMetadata88,
  mailboxesListInvites: operationMetadata85,
  mailboxesListLabels: operationMetadata85,
  mailboxesCreateLabel: operationMetadata88,
  mailboxesDeleteLabel: operationMetadata86,
  mailboxesUpdateLabel: operationMetadata87,
  mailboxesSendMessage: operationMetadata84,
  mailboxesGetMessage: operationMetadata85,
  mailboxesGetMessageAttachment: operationMetadata85,
  mailboxesCopyMessageAttachment: operationMetadata88,
  mailboxesForward: operationMetadata84,
  mailboxesGetMessageRaw: operationMetadata85,
  mailboxesReply: operationMetadata84,
  mailboxesReplyAll: operationMetadata84,
  mailboxesRsvp: operationMetadata84,
  mailboxesPause: operationMetadata88,
  mailboxesResume: operationMetadata88,
  mailboxesListScheduledSends: operationMetadata83,
  mailboxesUnscheduleSend: operationMetadata86,
  mailboxesRescheduleSend: operationMetadata87,
  mailboxesSendScheduledNow: operationMetadata88,
  mailboxesGetSendingStatus: operationMetadata85,
  mailboxesEmptySpam: operationMetadata88,
  mailboxesListSpamHeld: operationMetadata83,
  mailboxesDiscardSpamHeld: operationMetadata88,
  mailboxesListThreads: operationMetadata83,
  mailboxesGetThread: operationMetadata85,
  mailboxesDeleteThread: operationMetadata86,
  mailboxesUpdateThread: operationMetadata87,
  mailboxesGetThreadContent: operationMetadata83,
  mailboxesListThreadFilterApplications: operationMetadata85,
  mailboxesAddThreadLabels: operationMetadata88,
  mailboxesRemoveThreadLabels: operationMetadata86,
  mailboxesListThreadMessages: operationMetadata83,
  mailboxesListThreadNotes: operationMetadata83,
  mailboxesCreateNote: operationMetadata88,
  mailboxesDeleteNote: operationMetadata86,
  mailboxesUpdateNote: operationMetadata87,
  mailboxesGetThreadReader: operationMetadata85,
  mailboxesUnsubscribeThread: operationMetadata88,
  mailboxesEmptyTrash: operationMetadata88,
  mailboxesListOrganizationDrafts: operationMetadata83,
  mailboxesListFilters: operationMetadata85,
  mailboxesCreateFilter: operationMetadata88,
  mailboxesUpdateFilter: operationMetadata89,
  mailboxesDeleteFilter: operationMetadata86,
  mailboxesApplyFilter: operationMetadata88,
  mailboxesListFilterCatches: operationMetadata85,
  mailboxesCorrectFilterApplication: operationMetadata88,
  mailboxesUndoFilterCorrection: operationMetadata88,
  mailboxesPreviewSavedFilter: operationMetadata88,
  mailboxesTurnOnFilter: operationMetadata88,
  mailboxesListBundles: operationMetadata85,
  mailboxesOpenBundle: operationMetadata88,
  mailboxesDraftFilter: operationMetadata88,
  mailboxesImportGmailFilters: operationMetadata88,
  mailboxesPreviewGmailFilterImport: operationMetadata88,
  mailboxesListFilterHealth: operationMetadata85,
  mailboxesReorderFilters: operationMetadata89,
  mailboxesPreviewFilter: operationMetadata88,
  mailboxesGetFilterRun: operationMetadata85,
  mailboxesUndoFilterRun: operationMetadata88,
  mailboxesListFilterSuggestions: operationMetadata85,
  mailboxesProposeFilter: operationMetadata88,
  mailboxesAcceptFilterSuggestion: operationMetadata88,
  mailboxesDismissFilterSuggestion: operationMetadata88,
  mailboxesGetNeedsYou: operationMetadata83,
  mailboxesListSplits: operationMetadata85,
  mailboxesCreateSplit: operationMetadata88,
  mailboxesUpdateSplit: operationMetadata89,
  mailboxesDeleteSplit: operationMetadata86,
  mailboxesCountSplits: operationMetadata85,
  mailboxesListOrganizationThreads: operationMetadata83,
  mediaCreate: operationMetadata90,
  mediaGetById: operationMetadata91,
  mediaRemove: operationMetadata92,
  mediaComplete: operationMetadata90,
  mediaDownloadUrl: operationMetadata91,
  messagesList: operationMetadata93,
  messagesSend: operationMetadata94,
  messagesGet: operationMetadata95,
  messagesRemove: operationMetadata96,
  messagesGetContent: operationMetadata95,
  messagesListDeliveries: operationMetadata95,
  messagesGetEmail: operationMetadata95,
  messagesGetEvents: operationMetadata93,
  messagesGetStatus: operationMetadata95,
  scheduledMessagesList: operationMetadata97,
  scheduledMessagesCreate: operationMetadata98,
  scheduledMessagesGet: operationMetadata99,
  scheduledMessagesCancel: operationMetadata100,
  scheduledMessagesResume: operationMetadata100,
  messagesValidateEmail: operationMetadata101,
  namespacesList: operationMetadata102,
  namespacesCreate: operationMetadata103,
  namespacesGet: operationMetadata104,
  namespacesRemove: operationMetadata105,
  namespacesUpdate: operationMetadata106,
  namespacesListPortalLinks: operationMetadata102,
  namespacesCreatePortalLink: operationMetadata103,
  namespacesRevokePortalLink: operationMetadata105,
  namespacesAssignResource: operationMetadata103,
  namespacesRemoveResource: operationMetadata105,
  namespacesGetUsage: operationMetadata104,
  newslettersList: operationMetadata107,
  newslettersCreate: operationMetadata108,
  newslettersGet: operationMetadata107,
  newslettersRemove: operationMetadata109,
  newslettersUpdate: operationMetadata110,
  newsletterDomainsList: operationMetadata111,
  newsletterDomainsAdd: operationMetadata112,
  newsletterDomainsGet: operationMetadata113,
  newsletterDomainsRemove: operationMetadata114,
  newsletterIssuesList: operationMetadata115,
  newsletterIssuesCreate: operationMetadata116,
  newsletterIssuesUpdate: operationMetadata117,
  newsletterIssuesCheck: operationMetadata116,
  newsletterIssuesGet: operationMetadata115,
  newsletterIssuesHead: operationMetadata115,
  newsletterIssuesHistory: operationMetadata115,
  newsletterIssuesRemove: operationMetadata116,
  newsletterIssuesRender: operationMetadata116,
  newsletterIssuesSave: operationMetadata116,
  newsletterIssuesOpen: operationMetadata115,
  operationsList: operationMetadata118,
  operationsGet: operationMetadata119,
  operationsRetry: operationMetadata120,
  organizationsCreate: operationMetadata121,
  organizationsGet: operationMetadata122,
  organizationsUpdate: operationMetadata123,
  organizationsCreateAvatarUpload: operationMetadata121,
  organizationsGetProfile: operationMetadata122,
  organizationsDelete: operationMetadata124,
  organizationsAssignPersonalMailbox: operationMetadata121,
  organizationsInviteMember: operationMetadata121,
  organizationsGetPersonalMailboxAddressOptions: operationMetadata122,
  organizationsListPersonalMailboxAssignments: operationMetadata122,
  organizationsGetTrustTier: operationMetadata122,
  organizationsGetUsage: operationMetadata122,
  phoneNumbersListPhoneNumbers: operationMetadata125,
  phoneNumbersPurchaseNumber: operationMetadata126,
  phoneNumbersGetPhoneNumber: operationMetadata125,
  phoneNumbersReleasePhoneNumber: operationMetadata127,
  phoneNumbersGetPhoneNumberAnswering: operationMetadata125,
  phoneNumbersSetPhoneNumberVoice: operationMetadata128,
  phoneNumbersSearchAvailableNumbers: operationMetadata125,
  policiesGetPolicy: operationMetadata129,
  policiesSetPolicy: operationMetadata130,
  policiesDeletePolicy: operationMetadata131,
  subscriptionsSubscribe: operationMetadata132,
  templateShareLinksGet: operationMetadata133,
  templateShareLinksCreate: operationMetadata134,
  templateShareLinksDelete: operationMetadata135,
  templateShareLinksRename: operationMetadata136,
  templateShareLinksUpdate: operationMetadata134,
  templatesList: operationMetadata137,
  templatesCreate: operationMetadata138,
  templatesGetById: operationMetadata139,
  templatesDelete: operationMetadata140,
  templatesUpdate: operationMetadata141,
  templatesListInputContracts: operationMetadata137,
  templatesGetInputContract: operationMetadata139,
  templatesPublish: operationMetadata138,
  templatesGetPublication: operationMetadata139,
  templatesRenderPublication: operationMetadata142,
  templateRegistrationsList: operationMetadata143,
  templateRegistrationsSubmit: operationMetadata144,
  templateRegistrationsGet: operationMetadata143,
  templatesGetGitRepository: operationMetadata139,
  templatesIssueGitCredential: operationMetadata142,
  templatesOpenWorkspace: operationMetadata142,
  templatesPatchWorkspace: operationMetadata145,
  templatesPutWorkspaceAsset: operationMetadata146,
  templatesCheckWorkspace: operationMetadata142,
  templatesResolveWorkspaceConflict: operationMetadata138,
  templatesDiffWorkspace: operationMetadata142,
  templatesRenderWorkspaceFixture: operationMetadata142,
  templatesWorkspaceHistory: operationMetadata139,
  templatesAttachWorkspaceResource: operationMetadata138,
  templatesRemoveWorkspaceResource: operationMetadata138,
  templatesRestoreWorkspace: operationMetadata138,
  templatesSaveWorkspace: operationMetadata138,
  templatesListFamilies: operationMetadata137,
  templatesCreateFamily: operationMetadata142,
  templatesGetFamily: operationMetadata139,
  templatesDeleteFamily: operationMetadata140,
  templatesRenameFamily: operationMetadata141,
  templatesAttachFamilyMember: operationMetadata142,
  templatesDetachFamilyMember: operationMetadata140,
  templatesCreateFamilyFromTemplate: operationMetadata142,
  templatesCreateFromBrief: operationMetadata138,
  templatesCreateFromWebsite: operationMetadata138,
  templatesDeleteProject: operationMetadata140,
  templatesAddEntry: operationMetadata142,
  templatesSuggestStarters: operationMetadata142,
  topicsList: operationMetadata147,
  topicsCreate: operationMetadata148,
  topicsGet: operationMetadata149,
  topicsRemove: operationMetadata150,
  topicsUpdate: operationMetadata151,
  topicsSetDefault: operationMetadata148,
  topicFormsList: operationMetadata152,
  topicFormsCreate: operationMetadata153,
  topicFormsGet: operationMetadata152,
  topicFormsRemove: operationMetadata154,
  topicFormsUpdate: operationMetadata155,
  topicsListSubscriptions: operationMetadata147,
  topicsSetSubscriptions: operationMetadata148,
  topicsCheckSubscription: operationMetadata149,
  webhooksList: operationMetadata156,
  webhooksCreate: operationMetadata157,
  webhooksGet: operationMetadata158,
  webhooksRemove: operationMetadata159,
  webhooksUpdate: operationMetadata160,
  webhooksRetryDelivery: operationMetadata157,
  webhooksGetLogs: operationMetadata156,
  webhooksRegenerateSecret: operationMetadata157,
  webhooksGetSecret: operationMetadata158,
  webhooksGetStats: operationMetadata158,
  webhooksTest: operationMetadata157,
  whatsappListAccounts: operationMetadata161,
  whatsappGetAccount: operationMetadata162,
  whatsappFlowsList: operationMetadata163,
  whatsappFlowsCreate: operationMetadata164,
  whatsappFlowsGet: operationMetadata163,
  whatsappFlowsSetEndpoint: operationMetadata165,
  whatsappFlowsRotateEndpointSecret: operationMetadata164,
  whatsappFlowsListRegistrations: operationMetadata163,
  whatsappFlowsRegister: operationMetadata164,
  whatsappFlowsListVersions: operationMetadata163,
  whatsappFlowsRecordVersion: operationMetadata164,
  whatsappFlowsRotateEncryptionKey: operationMetadata164,
  whatsappGetMarketingLimit: operationMetadata162,
  whatsappUpdateMarketingLimit: operationMetadata166,
  whatsappGetMediaDownloadUrl: operationMetadata162,
  whatsappListNumbers: operationMetadata161,
  whatsappGetNumber: operationMetadata162,
  whatsappDisconnectNumber: operationMetadata167,
  whatsappUpdateNumber: operationMetadata168,
  whatsappGetNumberAnswering: operationMetadata162,
  whatsappReleaseNumber: operationMetadata169,
  whatsappSetDefaultNumber: operationMetadata169,
  whatsappSyncNumberStatus: operationMetadata169,
  whatsappGetServiceWindowBilling: operationMetadata162,
  whatsappGetServiceWindowStatus: operationMetadata162,
  whatsappSetupLinksList: operationMetadata170,
  whatsappSetupLinksCreate: operationMetadata171,
  whatsappSetupLinksGet: operationMetadata172,
  whatsappSetupLinksRevoke: operationMetadata171,
  whatsappCreateSignupSession: operationMetadata169,
  whatsappGetSignupSessionStatus: operationMetadata162,
  whatsappCompleteSignupSession: operationMetadata169,
  whatsappGetStats: operationMetadata162,
  whatsappGetTemplateStats: operationMetadata162,
  whoamiGet: operationMetadata173,
} as const;
