import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import page from '../../client/index.html';

export const nova_fab_demo = UiPage({
  $id: Now.ID['nova-fab-demo'],
  endpoint: 'x_snc_ab_advisor_nova_fab_demo.do',
  html: page,
  direct: true
});
