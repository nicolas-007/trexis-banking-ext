import {
  __spreadProps,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/domain-workspace-sdk/fesm2022/trexis-domain-workspace-sdk.mjs
function coerceName(item) {
  return item.name ?? item.displayName ?? null ?? null;
}
function toWorkspace(item) {
  return {
    id: item.id,
    name: coerceName(item),
    metadata: item
  };
}
function mapUserWorkspaces(result) {
  const list = result?.listWorkspaces;
  const items = (list?.workspaces ?? []).filter((w) => !!w).map((w) => toWorkspace(w));
  return {
    defaultId: list?.defaultId ?? null,
    items
  };
}
function mapUserWorkspacesWithBalances(result) {
  const balanceData = result?.getTotalWorkspaceBalances;
  const items = (balanceData?.workspaces ?? []).filter((w) => !!w).map((w) => {
    const workspace = toWorkspace(w);
    if (w.totalBalance) {
      workspace.metadata = __spreadProps(__spreadValues({}, workspace.metadata), {
        accountCount: w.totalBalance.count || 0,
        totalAmount: w.totalBalance.availableBalance || 0,
        currency: "USD",
        // Default currency, could be dynamic
        asOfDateTime: w.totalBalance.asOfDateTime
      });
    }
    return workspace;
  });
  return {
    defaultId: null,
    // Balance query doesn't return defaultId, could be enhanced
    items
  };
}
function mapEmployeeWorkspaces(result) {
  const list = result?.listEmployeeWorkspaces;
  const items = (list?.workspaces ?? []).filter((w) => !!w).map((w) => toWorkspace(w));
  return {
    defaultId: list?.defaultId ?? null,
    items
  };
}
function pickInitialWorkspaceId(list, persistedId) {
  if (persistedId && list.items.some((w) => w.id === persistedId)) return persistedId;
  if (list.defaultId && list.items.some((w) => w.id === list.defaultId)) return list.defaultId;
  if (list.items.length === 1) return list.items[0].id;
  return null;
}
export {
  mapEmployeeWorkspaces,
  mapUserWorkspaces,
  mapUserWorkspacesWithBalances,
  pickInitialWorkspaceId
};
//# sourceMappingURL=_trexis_domain_workspace_sdk.Rk7vFHEsg--dev.js.map
