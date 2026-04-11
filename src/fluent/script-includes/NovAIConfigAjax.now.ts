import { ScriptInclude } from '@servicenow/sdk/core';

export const NovAIConfigAjax = ScriptInclude({
  $id: Now.ID['nova-ai-config-ajax'],
  name: 'NovAIConfigAjax',
  script: Now.include('../../server/script-includes/NovAIConfigAjax.js'),
  description: 'Client-callable Script Include to fetch NOVA AI config from sys_properties.',
  clientCallable: true,
  active: true,
  accessibleFrom: 'public'
});
