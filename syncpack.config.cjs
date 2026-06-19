/** @type {import('syncpack').RcFile} */
module.exports = {
  source: ["package.json", "apps/*/package.json", "packages/*/package.json", "services/*/package.json", "tools/*/package.json"],
  semverGroups: [
    {
      range: "",
      dependencyTypes: ["local"]
    }
  ],
  versionGroups: [
    {
      label: "Use workspace protocol for local packages",
      dependencies: ["@repo/**"],
      dependencyTypes: ["prod", "dev", "peer"],
      pinVersion: "workspace:*"
    }
  ]
};
