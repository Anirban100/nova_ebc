import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import novaFabPage from "../../client/index.html";

export const nova_fab = UiPage({
  $id: Now.ID["nova-fab-page"],
  endpoint: "x_snc_ab_advisor_nova_fab.do",
  html: novaFabPage,
  direct: true
});
