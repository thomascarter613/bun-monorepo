module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true }
    },
    {
      name: "apps-must-not-import-apps",
      severity: "error",
      from: { path: "^apps/[^/]+/src" },
      to: { path: "^apps/[^/]+/src" }
    },
    {
      name: "packages-must-not-import-apps",
      severity: "error",
      from: { path: "^packages/[^/]+/src" },
      to: { path: "^apps/[^/]+/src" }
    }
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: { exportsFields: ["exports"] },
    reporterOptions: {
      dot: { collapsePattern: "node_modules/[^/]+" }
    }
  }
};
