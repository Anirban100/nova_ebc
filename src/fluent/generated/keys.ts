import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'c31c08fae51c4b18ad6f71c2e4959e11'
                    }
                    'CEOLens.css': {
                        table: 'sys_ux_theme_asset'
                        id: '79d2794343d847d4bd3f315e9e68696d'
                    }
                    'nova-ai-config': {
                        table: 'sys_properties'
                        id: '6007fdea0ed5493db19b8b0a3909d24c'
                    }
                    'nova-ai-config-ajax': {
                        table: 'sys_script_include'
                        id: 'f8af6c53dc174745b9eb09940a95486f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'c02e04a896ed43a99e023740b07f6848'
                    }
                    'src_server_script-includes_NovAIConfigAjax_js': {
                        table: 'sys_module'
                        id: 'b56a2da378b6457b972eeb9583b2c71e'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '1cf2c6d55b3c430f98388c7c9ebe2063'
                        key: {
                            application_file: '6380c51351ab404d9c5f0f70a8115ba9'
                            source_artifact: '58d247b264cb451fa6c73c3958d1a70a'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '58d247b264cb451fa6c73c3958d1a70a'
                        key: {
                            name: 'x_snc_ab_advisor_nova_fab_demo.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6380c51351ab404d9c5f0f70a8115ba9'
                        key: {
                            name: 'x_snc_ab_advisor/main.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '9bba8c4393ba442fad86d769382a7a2e'
                        key: {
                            application_file: 'ac039f89c18e49e29a39e7b907845075'
                            source_artifact: '58d247b264cb451fa6c73c3958d1a70a'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'a30c42bb6a4c471c8f3d5a525f94a665'
                        key: {
                            name: 'x_snc_ab_advisor_nova_fab.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'a762df87630c4328b71984cee80b983f'
                        key: {
                            application_file: 'dd6f9a087c944d12bb46d797b4cad1fa'
                            source_artifact: '58d247b264cb451fa6c73c3958d1a70a'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'ac039f89c18e49e29a39e7b907845075'
                        key: {
                            name: 'x_snc_ab_advisor/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ad1b8b7fced4411ca2dc746532d0a307'
                        key: {
                            application_file: '6380c51351ab404d9c5f0f70a8115ba9'
                            source_artifact: 'a30c42bb6a4c471c8f3d5a525f94a665'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c3b13547548145fe8db36efc8870e389'
                        key: {
                            application_file: 'ac039f89c18e49e29a39e7b907845075'
                            source_artifact: 'a30c42bb6a4c471c8f3d5a525f94a665'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd5457749aeca494e8270ff72ae55521d'
                        key: {
                            application_file: 'd80f85a2daf9436da7d8df15f653ad6b'
                            source_artifact: 'a30c42bb6a4c471c8f3d5a525f94a665'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'd80f85a2daf9436da7d8df15f653ad6b'
                        key: {
                            endpoint: 'x_snc_ab_advisor_nova_fab.do'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'dd6f9a087c944d12bb46d797b4cad1fa'
                        key: {
                            endpoint: 'x_snc_ab_advisor_nova_fab_demo.do'
                        }
                    },
                ]
            }
        }
    }
}
