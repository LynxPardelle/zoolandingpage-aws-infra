"use strict";

const { selectThnAdminRelease } = require("../tools/thn-admin-release");
const lynxMusicOfferHosts = require("./lynx-music-offer-hosts.json");

const expectedAccount = "765932874577";
const defaultRegion = "us-east-1";

const certificates = {
  zoolandingpageMx:
    "arn:aws:acm:us-east-1:765932874577:certificate/0412c449-7cbd-4d99-a565-25f26a1b6c17",
  zoositeAndSulanding:
    "arn:aws:acm:us-east-1:765932874577:certificate/3a075476-151a-4e5f-bd1d-94d954d5c213",
  lynxPardelleWildcard:
    "arn:aws:acm:us-east-1:765932874577:certificate/4b008cec-97a6-447e-bf2f-9165e435b363",
  erosBarajas:
    "arn:aws:acm:us-east-1:765932874577:certificate/4b190eff-7dde-435f-933b-da411d30ab50",
  grupoAstraLegal:
    "arn:aws:acm:us-east-1:765932874577:certificate/882ab0a9-c900-482d-ac9b-2f3baca96f40",
  zooberiahSystems:
    "arn:aws:acm:us-east-1:765932874577:certificate/a23103a6-8dfb-443e-bbcb-b3d924038fd5",
};

const hostedZones = {
  lynxPardelle: {
    hostedZoneName: "lynxpardelle.com",
    hostedZoneId: "Z05088763QG63CC5SE7PN",
  },
  sulandingpageCom: {
    hostedZoneName: "sulandingpage.com",
    hostedZoneId: "Z02344011W5VD7OPMM7SH",
  },
  sulandingpageComMx: {
    hostedZoneName: "sulandingpage.com.mx",
    hostedZoneId: "Z02346862HM1PQ6VRIBM2",
  },
  zoolandingpageCom: {
    hostedZoneName: "zoolandingpage.com",
    hostedZoneId: "Z08405073PYKRCIH5AK2R",
  },
  zoolandingpageComMx: {
    hostedZoneName: "zoolandingpage.com.mx",
    hostedZoneId: "Z0769334CXKBHR43ZZH6",
  },
  zoositiowebCom: {
    hostedZoneName: "zoositioweb.com",
    hostedZoneId: "Z0744909235BRQ55HV9XA",
  },
  zoositiowebComMx: {
    hostedZoneName: "zoositioweb.com.mx",
    hostedZoneId: "Z02338361297KZ2ZAC5WY",
  },
  erosBarajasCom: {
    hostedZoneName: "erosbarajas.com",
    hostedZoneId: "Z0572894Y6DV902JHMWS",
  },
  grupoAstraLegalCom: {
    hostedZoneName: "grupoastralegal.com",
    hostedZoneId: "Z05844193OR5CAJJCR2ZJ",
  },
  zooberiahSystemsCom: {
    hostedZoneName: "zooberiahsystems.com",
    hostedZoneId: "Z00733952JM7567FL6HXC",
  },
  theHairNarrativeCom: {
    hostedZoneName: "thehairnarrative.com",
    hostedZoneId: "Z08032292DKYZ4QGCIZDR",
  },
};

const environmentDefaults = {
  account: process.env.CDK_DEFAULT_ACCOUNT || expectedAccount,
  region: process.env.CDK_DEFAULT_REGION || defaultRegion,
  hostedZoneName: hostedZones.zoolandingpageComMx.hostedZoneName,
  hostedZoneId: hostedZones.zoolandingpageComMx.hostedZoneId,
  staticBucketName: "zoolandingpage-public-files",
  staticDistributionId: "E2DVKBRSVK4JQG",
  staticOriginDomainName: "assets.zoolandingpage.com.mx",
  apiBaseUrl: "https://api.zoolandingpage.com.mx",
};

const runtimeFallbackUrls = {
  test: "https://jaay9p8gv5.execute-api.us-east-1.amazonaws.com/Prod",
  production: "https://y84vk0v44l.execute-api.us-east-1.amazonaws.com/Prod",
};

const runtimeReadDeploymentTargets = {
  test: {
    stackName: "zoolanding-config-runtime-read-test",
    apiId: "jaay9p8gv5",
    functionName: "zoolanding-config-runtime-ConfigRuntimeReadFunctio-h2B86UU86X18",
    executionRoleName: "zoolanding-config-runtime-ConfigRuntimeReadFunction-zKufNNnTJX6V",
    samArtifactBucketName: "aws-sam-cli-managed-default-samclisourcebucket-obthkeitxden",
    samArtifactPrefix: "zoolanding-config-runtime-read-test",
    configTableName: "zoolanding-config-registry-test",
    configPayloadsBucketName: "zoolanding-config-payloads-test",
    contentHubMetadataTableNames: [
      "zoolanding-content-hub-test-ContentHubMetadataTable-ZV7P652CS11F",
      "zoolanding-content-hub-prod-ContentHubMetadataTable-IQ1WMU24XMPB",
    ],
    contentHubPackageBucketNames: [
      "zoolanding-content-hub-te-contenthubpackagesbucket-gdgtasj0yb0o",
      "zoolanding-content-hub-pr-contenthubpackagesbucket-ujejm7mr5unu",
    ],
  },
  production: {
    stackName: "zoolanding-config-runtime-read",
    apiId: "y84vk0v44l",
    functionName: "zoolanding-config-runtime-ConfigRuntimeReadFunctio-tyt19jOfQNXg",
    executionRoleName: "zoolanding-config-runtime-ConfigRuntimeReadFunction-qscTUaEzOR3C",
    samArtifactBucketName: "aws-sam-cli-managed-default-samclisourcebucket-obthkeitxden",
    samArtifactPrefix: "zoolanding-config-runtime-read",
    configTableName: "zoolanding-config-registry",
    configPayloadsBucketName: "zoolanding-config-payloads",
    contentHubMetadataTableNames: [
      "zoolanding-content-hub-test-ContentHubMetadataTable-ZV7P652CS11F",
      "zoolanding-content-hub-prod-ContentHubMetadataTable-IQ1WMU24XMPB",
    ],
    contentHubPackageBucketNames: [
      "zoolanding-content-hub-te-contenthubpackagesbucket-gdgtasj0yb0o",
      "zoolanding-content-hub-pr-contenthubpackagesbucket-ujejm7mr5unu",
    ],
  },
};

const serviceRepositoryBootstrap = {
  samArtifactBucketName: "aws-sam-cli-managed-default-samclisourcebucket-obthkeitxden",
};

const backendApiFrontDoors = {
  test: {
    authAdmin: { domainName: "tcuqltoeig.execute-api.us-east-1.amazonaws.com", originPath: "/test" },
    thnAuthAdmin: { domainName: "d6h2nzsn0i.execute-api.us-east-1.amazonaws.com", originPath: "/test" },
    comboCatalog: { domainName: "5g5e63f3g4.execute-api.us-east-1.amazonaws.com", originPath: "/test" },
    contentHub: { domainName: "z1pub0v0c7.execute-api.us-east-1.amazonaws.com", originPath: "/test" },
    apiProxy: { domainName: "11zpm6wug2.execute-api.us-east-1.amazonaws.com", originPath: "/Prod" },
    thnAuthRuntime: { domainName: "5paiwwz4zl.execute-api.us-east-1.amazonaws.com", originPath: "/Prod" },
  },
  production: {
    authAdmin: { domainName: "88fcmasim1.execute-api.us-east-1.amazonaws.com", originPath: "/prod" },
    comboCatalog: { domainName: "mtwne6uneh.execute-api.us-east-1.amazonaws.com", originPath: "/prod" },
    contentHub: { domainName: "1qyli2au8f.execute-api.us-east-1.amazonaws.com", originPath: "/prod" },
    apiProxy: { domainName: "yxp97qlog2.execute-api.us-east-1.amazonaws.com", originPath: "/Prod" },
  },
};

const thnAdminTestHost = "admin-test.thehairnarrative.com";
const thnAdminHostedZoneName = "thehairnarrative.com";
const thnPublicProductionHost = "thehairnarrative.com";

function buildThnPublicProductionFrontDoor(source = process.env) {
  const enabled = parseBooleanFlag(source.FRONTEND_PRODUCTION_THN_PUBLIC_ORIGIN_ENABLED);
  const recordsEnabled = parseBooleanFlag(source.FRONTEND_PRODUCTION_THN_PUBLIC_ROUTE53_RECORDS_ENABLED);
  if (!enabled) {
    if (recordsEnabled) throw new Error("THN production DNS requires the public origin to be enabled.");
    return null;
  }
  const certificateArn = String(source.FRONTEND_PRODUCTION_THN_PUBLIC_CERTIFICATE_ARN || "").trim();
  if (!/^arn:aws:acm:us-east-1:765932874577:certificate\/[0-9a-f-]{36}$/.test(certificateArn)) {
    throw new Error("THN production requires an ACM certificate in the expected account and region.");
  }
  return {
    id: "thehairnarrative-public",
    domainName: thnPublicProductionHost,
    alternateDomainNames: [],
    customDomainNamesEnabled: true,
    // The public zone is hosted externally. Legacy flags must never restore a writer.
    route53RecordsEnabled: false,
    route53RecordManagement: "create-only",
    certificateArn,
    aliasRecordGroups: [{
      ...hostedZones.theHairNarrativeCom,
      domainNames: [thnPublicProductionHost],
    }],
  };
}

function buildZooberiahProductionFrontDoor(source = process.env) {
  if (parseBooleanFlag(source.FRONTEND_PRODUCTION_ZOOBERIAH_ROUTE53_RECORDS_ENABLED)) {
    throw new Error("Zooberiah production front door does not manage Route53 during generated or alias phases.");
  }
  const phase = String(source.FRONTEND_PRODUCTION_ZOOBERIAH_PHASE || "generated").trim();
  if (!["generated", "aliases"].includes(phase)) {
    throw new Error("Zooberiah production phase must be generated or aliases.");
  }
  const aliasesEnabled = phase === "aliases";
  return {
    id: "zooberiahsystems",
    domainName: "zooberiahsystems.com",
    alternateDomainNames: ["www.zooberiahsystems.com"],
    customDomainNamesEnabled: aliasesEnabled,
    route53RecordsEnabled: false,
    auditHostHint: aliasesEnabled ? undefined : "zooberiahsystems.com",
    redirectAlternateDomainNamesToPrimary: true,
    certificateArn: certificates.zooberiahSystems,
    aliasRecordGroups: [
      {
        ...hostedZones.zooberiahSystemsCom,
        domainNames: ["zooberiahsystems.com", "www.zooberiahsystems.com"],
      },
    ],
  };
}

function buildLynxMusicOffersProductionFrontDoor(source = process.env) {
  const phase = String(source.FRONTEND_PRODUCTION_LYNX_MUSIC_OFFERS_PHASE || "").trim();
  if (!phase) return null;
  if (!["generated", "aliases"].includes(phase)) {
    throw new Error("The Lynx music offers phase must be generated or aliases.");
  }
  const [domainName, ...alternateDomainNames] = lynxMusicOfferHosts;
  const hostPattern = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.music\.lynxpardelle\.com$/;
  if (
    lynxMusicOfferHosts.length !== 47
    || new Set(lynxMusicOfferHosts).size !== lynxMusicOfferHosts.length
    || lynxMusicOfferHosts.some((host) => !hostPattern.test(host))
  ) {
    throw new Error("The Lynx music offers manifest must contain 47 distinct exact offer hosts.");
  }
  const aliasesEnabled = phase === "aliases";
  const certificateArn = aliasesEnabled ? String(source.FRONTEND_PRODUCTION_LYNX_MUSIC_OFFERS_CERTIFICATE_ARN || "").trim() : undefined;
  const certificatePattern = new RegExp(`^arn:aws:acm:${defaultRegion}:${expectedAccount}:certificate/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$`);
  if (aliasesEnabled && !certificatePattern.test(certificateArn)) {
    throw new Error("The Lynx music offers aliases phase requires an ACM certificate in the expected account and region.");
  }

  return {
    id: "lynx-music-offers",
    domainName,
    alternateDomainNames,
    customDomainNamesEnabled: aliasesEnabled,
    route53RecordsEnabled: false,
    auditHostHint: aliasesEnabled ? undefined : domainName,
    certificateArn,
  };
}

const productionCustomDomainNamesEnabled = parseBooleanFlag(
  process.env.FRONTEND_PRODUCTION_CUSTOM_DOMAIN_NAMES_ENABLED ||
    process.env.FRONTEND_CUSTOM_DOMAIN_NAMES_ENABLED
);

const retiredZoolandingpageComMxAliases = [
  "crearpaginaweb.zoolandingpage.com.mx",
  "erosbarajas.zoolandingpage.com.mx",
  "quierounsitioweb.zoolandingpage.com.mx",
  "robertorodriguezrodriguez.zoolandingpage.com.mx",
  "sitiosweb.zoolandingpage.com.mx",
  "alecfest-voliii.zoolandingpage.com.mx",
  "despacholegalastralex.zoolandingpage.com.mx",
  "pokeapi-demo.zoolandingpage.com.mx",
];

const zoolandingpageMxProductionAliases = [
  "agentlab.zoolandingpage.com.mx",
  "chatgpt.zoolandingpage.com.mx",
  "codex.zoolandingpage.com.mx",
  "chatgptdesktop.zoolandingpage.com.mx",
  "ia-aprendizaje.zoolandingpage.com.mx",
];

const unresolvedEc2Aliases = [
  {
    domainName: "crearpaginaweb.zoolandingpage.com.mx",
    reason: "Serverless browser QA on 2026-07-09 rendered an empty app shell; the production runtime API resolved it to zoolandingpage.com.mx/not-found instead of a published draft.",
  },
  {
    domainName: "erosbarajas.zoolandingpage.com.mx",
    reason: "Retired alias. EC2 returned HTTP 404 during 2026-07-09 audit; the production runtime API resolved it to zoolandingpage.com.mx/not-found.",
  },
  {
    domainName: "quierounsitioweb.zoolandingpage.com.mx",
    reason: "Serverless browser QA on 2026-07-09 rendered an empty app shell; the production runtime API resolved it to zoolandingpage.com.mx/not-found instead of a published draft.",
  },
  {
    domainName: "robertorodriguezrodriguez.zoolandingpage.com.mx",
    reason: "Serverless browser QA on 2026-07-09 rendered an empty app shell; the production runtime API resolved it to zoolandingpage.com.mx/not-found instead of a published draft.",
  },
  {
    domainName: "sitiosweb.zoolandingpage.com.mx",
    reason: "Serverless browser QA on 2026-07-09 rendered an empty app shell; the production runtime API resolved it to zoolandingpage.com.mx/not-found instead of a published draft.",
  },
  {
    domainName: "test.despacholegalastralex.zoolandingpage.com.mx",
    reason: "Two-level test alias is not covered by *.zoolandingpage.com.mx and no exact ACM certificate was found.",
  },
  {
    domainName: "alecfest-voliii.com",
    reason: "Draft registry lists the domain, but Route53/ACM ownership was not verified in this account.",
  },
  {
    domainName: "robertorodriguezrodriguez.com.mx",
    reason: "Draft registry lists the domain, but Route53/ACM ownership was not verified in this account.",
  },
];

function buildFrontendHostingConfig(environmentName) {
  const artifactBasePrefix = `frontend/angular-ssr/${environmentName}`;
  const releaseEnvName = environmentName.toUpperCase().replace(/[^A-Z0-9]/g, "_");
  const releaseId =
    process.env[`FRONTEND_${releaseEnvName}_RELEASE_ID`] ||
    process.env.FRONTEND_RELEASE_ID ||
    "";
  return {
    architecture: "cloudfront-s3-lambda-ssr",
    apiBaseUrl: environmentDefaults.apiBaseUrl,
    configApiServerFallbackUrl: runtimeFallbackUrls[environmentName] || runtimeFallbackUrls.production,
    artifactBucketName: `zoolandingpage-${environmentName}-frontend-artifacts-${environmentDefaults.account}`,
    staticBucketName: environmentDefaults.staticBucketName,
    staticOriginDomainName: environmentDefaults.staticOriginDomainName,
    artifactBasePrefix,
    publisherRepository: "LynxPardelle/zoolandingpage",
    githubEnvironment: environmentName,
    releaseId,
    manifestKeyPattern: `${artifactBasePrefix}/releases/{releaseId}/manifest.json`,
    staticPrefixPattern: `${artifactBasePrefix}/releases/{releaseId}/browser`,
    serverBundlePrefixPattern: `${artifactBasePrefix}/releases/{releaseId}/server`,
    manifestKey: releaseId ? `${artifactBasePrefix}/releases/${releaseId}/manifest.json` : "",
    staticPrefix: releaseId ? `${artifactBasePrefix}/releases/${releaseId}/browser` : "",
    serverBundleKey: releaseId ? `${artifactBasePrefix}/releases/${releaseId}/server/ssr-handler.zip` : "",
    ssrRuntime: "nodejs22.x",
    ssrMemorySizeMb: 512,
    ssrTimeoutSeconds: 15,
    cachePriceClass: "PRICE_CLASS_100",
    runtimeEnvironment: environmentName === "production" ? "production" : "test",
    route53RecordsEnabled: false,
    route53RecordManagement: "upsert",
    backendRoutes: buildBackendRoutes(environmentName),
  };
}

function buildBackendRoutes(environmentName) {
  const apiFrontDoors = backendApiFrontDoors[environmentName] || backendApiFrontDoors.production;
  return [
    {
      id: "auth-admin",
      domainName: apiFrontDoors.authAdmin.domainName,
      originPath: apiFrontDoors.authAdmin.originPath,
      pathPatterns: ["auth/session", "auth/session/*", "auth/admin", "auth/admin/*"],
    },
    {
      id: "combo-catalog",
      domainName: apiFrontDoors.comboCatalog.domainName,
      originPath: apiFrontDoors.comboCatalog.originPath,
      pathPatterns: ["features/combo-catalog/*"],
    },
    {
      id: "content-hub",
      domainName: apiFrontDoors.contentHub.domainName,
      originPath: apiFrontDoors.contentHub.originPath,
      pathPatterns: ["features/content-hub/*"],
    },
    {
      id: "api-proxy",
      domainName: apiFrontDoors.apiProxy.domainName,
      originPath: apiFrontDoors.apiProxy.originPath,
      pathPatterns: ["auth/runtime-config", "api-proxy/*"],
    },
  ];
}

function buildThnAdminTestFrontDoor(
  source = process.env,
  account = environmentDefaults.account,
  trustedApiFrontDoors = backendApiFrontDoors.test,
  profileEnvironment = "test"
) {
  if (!parseBooleanFlag(source[`FRONTEND_${profileEnvironment.toUpperCase()}_THN_ADMIN_ORIGIN_ENABLED`])) {
    return null;
  }

  const certificateArn = requiredInput(source, `FRONTEND_${profileEnvironment.toUpperCase()}_THN_ADMIN_CERTIFICATE_ARN`);
  const certificatePrefix = `arn:aws:acm:us-east-1:${account}:certificate/`;
  const certificateId = certificateArn.slice(certificatePrefix.length);
  if (!certificateArn.startsWith(certificatePrefix) || !/^[a-zA-Z0-9-]+$/.test(certificateId)) {
    throw new Error(
      `FRONTEND_${profileEnvironment.toUpperCase()}_THN_ADMIN_CERTIFICATE_ARN must be an ACM certificate in us-east-1 for AWS account ${account}.`
    );
  }

  const hostedZoneId = requiredInput(source, `FRONTEND_${profileEnvironment.toUpperCase()}_THN_ADMIN_HOSTED_ZONE_ID`);
  if (!/^Z[A-Z0-9]+$/.test(hostedZoneId)) {
    throw new Error("FRONTEND_${profileEnvironment.toUpperCase()}_THN_ADMIN_HOSTED_ZONE_ID must be an exact public Route 53 hosted zone ID.");
  }

  const authRuntimeOrigin = requiredOwnedApiOrigin(trustedApiFrontDoors, "thnAuthRuntime");
  const authOrigin = requiredOwnedApiOrigin(trustedApiFrontDoors, "thnAuthAdmin");
  const contentHubOrigin = requiredOwnedApiOrigin(trustedApiFrontDoors, "contentHub");
  const staticRelease = selectThnAdminRelease(source, profileEnvironment);
  const adminHost = profileEnvironment === "test" ? thnAdminTestHost : "admin.thehairnarrative.com";

  return {
    id: `thehairnarrative-admin-${profileEnvironment}`,
    securityProfile: `thn-admin-${profileEnvironment}`,
    domainName: adminHost,
    alternateDomainNames: [],
    customDomainNamesEnabled: true,
    certificateArn,
    certificateDomainName: adminHost,
    certificateVerification: "exact-cn-san-preflight-required",
    minimumProtocolVersion: "TLSv1.2_2021",
    // Keep the original zone metadata for ACM identity checks only.
    route53RecordsEnabled: false,
    route53RecordManagement: "create-only",
    aliasRecordGroups: [
      {
        hostedZoneName: thnAdminHostedZoneName,
        hostedZoneId,
        domainNames: [adminHost],
      },
    ],
    hsts: {
      maxAgeSeconds: 2_592_000,
      includeSubdomains: false,
      preload: false,
    },
    pageRoutes: [
      { path: "/admin/journal/access", methods: ["GET"] },
      { path: "/admin/journal/mfa", methods: ["GET"] },
      { path: "/admin/journal", methods: ["GET"] },
      { path: "/admin/journal/new", methods: ["GET"] },
      { path: "/admin/journal/:articleId/edit", methods: ["GET"] },
      { path: "/admin/journal/:articleId/preview", methods: ["GET"] },
    ],
    staticAssetPaths: [...staticRelease.manifest.staticAssetPaths],
    staticOriginPrefix: staticRelease.originPrefix,
    staticRelease,
    backendRoutes: [
      {
        id: "thn-admin-auth-runtime-v2",
        domainName: authRuntimeOrigin.domainName,
        originPath: authRuntimeOrigin.originPath,
        routes: [
          { path: "/auth-v2/runtime-config", methods: ["GET", "POST"] },
        ],
      },
      {
        id: "thn-admin-auth-v2",
        domainName: authOrigin.domainName,
        originPath: authOrigin.originPath,
        routes: [
          { path: "/auth-v2/session/signin", methods: ["POST"] },
          { path: "/auth-v2/session/challenge/respond", methods: ["POST"] },
          { path: "/auth-v2/session/mfa/setup", methods: ["POST"] },
          { path: "/auth-v2/session/mfa/verify", methods: ["POST"] },
          { path: "/auth-v2/session/me", methods: ["GET"] },
          { path: "/auth-v2/session/logout", methods: ["POST"] },
        ],
      },
      {
        id: "thn-admin-content-hub-v2",
        domainName: contentHubOrigin.domainName,
        originPath: contentHubOrigin.originPath,
        routes: [
          { path: "/features/content-hub-v2/read", methods: ["POST"] },
          { path: "/features/content-hub-v2/action", methods: ["POST"] },
        ],
      },
    ],
  };
}

// Production activation is deliberately unavailable until retained service
// resources are provisioned and their native API identities are independently
// captured. No operator-provided domain or TEST endpoint is a substitute.
function buildThnAdminProductionFrontDoor(source = process.env) {
  const enabled = source.FRONTEND_PRODUCTION_THN_ADMIN_ORIGIN_ENABLED;
  if (enabled === undefined || enabled === "" || enabled === "false") return null;
  if (enabled !== "true") throw new Error("THN production admin enable flag is invalid.");
  if (!source.FRONTEND_PRODUCTION_THN_ADMIN_OWNER_SNAPSHOT_JSON) throw new Error("THN production backend coordinates are unavailable; provision and review exact owner identities before activation.");
  const snapshot = JSON.parse(source.FRONTEND_PRODUCTION_THN_ADMIN_OWNER_SNAPSHOT_JSON);
  const trusted = require("../tools/thn-production-origins").validateProductionOrigins(snapshot);
  const door = buildThnAdminTestFrontDoor(source, expectedAccount, trusted, "production");
  if (door.aliasRecordGroups[0].hostedZoneId !== hostedZones.theHairNarrativeCom.hostedZoneId) throw new Error("production_owner_snapshot_invalid");
  return { ...door, productionOwnerSnapshot: snapshot };
}

function buildThnAdminProductionCertificate(source = process.env) {
  const certificateArn = source.FRONTEND_PRODUCTION_THN_ADMIN_CERTIFICATE_ARN;
  if (!certificateArn) return null;
  if (!/^arn:aws:acm:us-east-1:765932874577:certificate\/[a-f0-9-]{36}$/.test(certificateArn) || source.FRONTEND_PRODUCTION_THN_ADMIN_HOSTED_ZONE_ID !== hostedZones.theHairNarrativeCom.hostedZoneId) throw new Error("production_certificate_input_invalid");
  return { certificateArn, hostedZoneId: hostedZones.theHairNarrativeCom.hostedZoneId };
}
function buildThnAdminTestCertificate(source = process.env, account = environmentDefaults.account) {
  const certificateArn = String(source.FRONTEND_TEST_THN_ADMIN_CERTIFICATE_ARN || "").trim();
  if (!certificateArn) return null;
  const hostedZoneId = String(source.FRONTEND_TEST_THN_ADMIN_HOSTED_ZONE_ID || "").trim();
  if (!new RegExp(`^arn:aws:acm:us-east-1:${account}:certificate/[A-Za-z0-9-]+$`).test(certificateArn) || !/^Z[A-Z0-9]+$/.test(hostedZoneId)) {
    throw new Error("THN TEST certificate preservation requires its exact ARN and hosted zone inputs.");
  }
  return { certificateArn, hostedZoneId };
}

function requiredInput(source, name) {
  const value = String(source[name] || "").trim();
  if (!value) {
    throw new Error(`${name} is required when FRONTEND_TEST_THN_ADMIN_ORIGIN_ENABLED=true.`);
  }
  return value;
}

function requiredOwnedApiOrigin(trustedApiFrontDoors, ownerKey) {
  const owner = trustedApiFrontDoors && trustedApiFrontDoors[ownerKey];
  if (!owner) {
    throw new Error(`Missing verified TEST API owner coordinates for ${ownerKey}.`);
  }
  return {
    domainName: requiredOriginDomain(owner.domainName, `${ownerKey}.domainName`),
    originPath: requiredOriginPath(owner.originPath, `${ownerKey}.originPath`),
  };
}

function requiredOriginDomain(value, name) {
  const domainName = String(value || "").trim().toLowerCase();
  const labels = domainName.split(".");
  if (
    domainName.length > 253
    || labels.length < 2
    || labels.some((label) => (
      !label
      || label.length > 63
      || !/^[a-z0-9-]+$/.test(label)
      || label.startsWith("-")
      || label.endsWith("-")
    ))
  ) {
    throw new Error(`${name} must be a bare HTTPS origin domain name.`);
  }
  const apiGatewaySuffix = `.execute-api.${defaultRegion}.amazonaws.com`;
  const apiId = domainName.slice(0, -apiGatewaySuffix.length);
  if (!domainName.endsWith(apiGatewaySuffix) || !/^[a-z0-9]+$/.test(apiId)) {
    throw new Error(`${name} must be an exact regional API Gateway origin in ${defaultRegion}.`);
  }
  return domainName;
}

function requiredOriginPath(value, name) {
  const originPath = String(value || "").trim();
  const segments = originPath.split("/").slice(1);
  if (
    !originPath.startsWith("/")
    || originPath.includes("//")
    || originPath.includes("\\")
    || originPath.includes("%")
    || originPath.includes("?")
    || originPath.includes("#")
    || segments.some((segment) => (
      !segment
      || segment === "."
      || segment === ".."
      || !/^[a-zA-Z0-9._~-]+$/.test(segment)
    ))
  ) {
    throw new Error(`${name} must be an absolute path without a query or fragment.`);
  }
  return originPath.replace(/\/+$/, "") || "/";
}

const thnAdminTestFrontDoor = buildThnAdminTestFrontDoor();
const thnPublicProductionFrontDoor = buildThnPublicProductionFrontDoor();
const thnAdminProductionFrontDoor = buildThnAdminProductionFrontDoor();
const zooberiahProductionFrontDoor = buildZooberiahProductionFrontDoor();
const lynxMusicOffersProductionFrontDoor = buildLynxMusicOffersProductionFrontDoor();

const environments = [
  {
    ...environmentDefaults,
    name: "test",
    stageId: "ZoolandingTest",
    branch: "test",
    runtimeReadDeployment: runtimeReadDeploymentTargets.test,
    serviceRepositoryBootstrap,
    frontendHosting: {
      ...buildFrontendHostingConfig("test"),
      thnAdminCertificate: buildThnAdminTestCertificate(),
      frontDoors: [
        {
          id: "test",
          domainName: "test.zoolandingpage.com.mx",
          certificateArn: certificates.zoolandingpageMx,
          route53RecordsEnabled: true,
          aliasRecordGroups: [
            {
              ...hostedZones.zoolandingpageComMx,
              domainNames: ["test.zoolandingpage.com.mx"],
            },
          ],
        },
        ...(thnAdminTestFrontDoor ? [thnAdminTestFrontDoor] : []),
      ],
    },
    removalPolicy: "destroy",
  },
  {
    ...environmentDefaults,
    name: "production",
    stageId: "ZoolandingProduction",
    branch: "main",
    runtimeReadDeployment: runtimeReadDeploymentTargets.production,
    serviceRepositoryBootstrap,
    frontendHosting: {
      ...buildFrontendHostingConfig("production"),
      thnAdminCertificate: buildThnAdminProductionCertificate(),
      route53RecordsEnabled: true,
      frontDoors: [
        {
          id: "zoolandingpage-mx",
          domainName: "zoolandingpage.com.mx",
          alternateDomainNames: zoolandingpageMxProductionAliases,
          customDomainNamesEnabled: productionCustomDomainNamesEnabled,
          auditHostHint: productionCustomDomainNamesEnabled ? undefined : "zoolandingpage.com.mx",
          certificateArn: certificates.zoolandingpageMx,
          aliasRecordGroups: [
            {
              ...hostedZones.zoolandingpageComMx,
              domainNames: ["zoolandingpage.com.mx"],
            },
            {
              ...hostedZones.zoolandingpageComMx,
              domainNames: zoolandingpageMxProductionAliases,
              nativeCreateOnly: true,
            },
          ],
        },
        {
          id: "zoosite-sulanding",
          domainName: "zoositioweb.com.mx",
          alternateDomainNames: [
            "zoositioweb.com",
            "sulandingpage.com.mx",
            "sulandingpage.com",
            "zoolandingpage.com",
          ],
          customDomainNamesEnabled: productionCustomDomainNamesEnabled,
          auditHostHint: productionCustomDomainNamesEnabled ? undefined : "zoositioweb.com.mx",
          certificateArn: certificates.zoositeAndSulanding,
          aliasRecordGroups: [
            {
              ...hostedZones.zoositiowebComMx,
              domainNames: ["zoositioweb.com.mx"],
            },
            {
              ...hostedZones.zoositiowebCom,
              domainNames: ["zoositioweb.com"],
            },
            {
              ...hostedZones.sulandingpageComMx,
              domainNames: ["sulandingpage.com.mx"],
            },
            {
              ...hostedZones.sulandingpageCom,
              domainNames: ["sulandingpage.com"],
            },
            {
              ...hostedZones.zoolandingpageCom,
              domainNames: ["zoolandingpage.com"],
            },
          ],
        },
        {
          id: "lynx-draft-aliases",
          domainName: "music.lynxpardelle.com",
          alternateDomainNames: ["alecfest-voliii.lynxpardelle.com"],
          customDomainNamesEnabled: productionCustomDomainNamesEnabled,
          auditHostHint: productionCustomDomainNamesEnabled ? undefined : "music.lynxpardelle.com",
          certificateArn: certificates.lynxPardelleWildcard,
          aliasRecordGroups: [
            {
              ...hostedZones.lynxPardelle,
              domainNames: ["music.lynxpardelle.com", "alecfest-voliii.lynxpardelle.com"],
            },
          ],
        },
        {
          id: "erosbarajas",
          domainName: "erosbarajas.com",
          customDomainNamesEnabled: productionCustomDomainNamesEnabled,
          auditHostHint: productionCustomDomainNamesEnabled ? undefined : "erosbarajas.com",
          certificateArn: certificates.erosBarajas,
          aliasRecordGroups: [
            {
              ...hostedZones.erosBarajasCom,
              domainNames: ["erosbarajas.com"],
            },
          ],
        },
        {
          id: "grupoastralegal",
          domainName: "grupoastralegal.com",
          alternateDomainNames: ["www.grupoastralegal.com"],
          customDomainNamesEnabled: true,
          route53RecordsEnabled: true,
          auditHostHint: "grupoastralegal.com",
          redirectAlternateDomainNamesToPrimary: true,
          certificateArn: certificates.grupoAstraLegal,
          aliasRecordGroups: [
            {
              ...hostedZones.grupoAstraLegalCom,
              domainNames: ["grupoastralegal.com", "www.grupoastralegal.com"],
            },
          ],
        },
        zooberiahProductionFrontDoor,
        ...(thnPublicProductionFrontDoor ? [thnPublicProductionFrontDoor] : []),
        ...(thnAdminProductionFrontDoor ? [thnAdminProductionFrontDoor] : []),
        ...(lynxMusicOffersProductionFrontDoor ? [lynxMusicOffersProductionFrontDoor] : []),
      ],
    },
    removalPolicy: "retain",
  },
];

function parseBooleanFlag(value) {
  return String(value || "").toLowerCase() === "true";
}

module.exports = {
  buildLynxMusicOffersProductionFrontDoor,
  buildThnAdminProductionFrontDoor,
  buildThnAdminTestCertificate,
  buildThnAdminTestFrontDoor,
  buildThnPublicProductionFrontDoor,
  buildZooberiahProductionFrontDoor,
  environments,
  expectedAccount,
  defaultRegion,
  hostedZones,
  certificates,
  retiredZoolandingpageComMxAliases,
  unresolvedEc2Aliases,
};
