var NovAIConfigAjax = Class.create();
NovAIConfigAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
  getAIConfig: function() {
    var gr = new GlideRecord('sys_properties');
    gr.addQuery('name', 'x_snc_ab_advisor.nova.ai.config');
    gr.query();
    if (gr.next()) {
      return gr.getValue('value');
    }
    return '';
  },
  type: 'NovAIConfigAjax'
});
