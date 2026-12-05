-- test_no_area_level_cuisine_labels.sql
-- Source: docs/epic-c/398-design-consult.md, "Domain decisions" F3a/F4/F5.
-- #398 domain F4 (guards F3; OA-D0 B.3; #366 D5a/D5d): reintroduction guard. No
-- serving export
-- may carry a cuisine label. Scans EVERY mart (transform/models/marts/*.sql, the same
-- set
-- transform/export_serving_parquet.py exports as data/serving/<model>.parquet,
-- derived from the
-- dbt graph, not hand-copied) for
-- (1) any column NAME matching  cuisine|kebab|doner|döner, and
-- (2) any VARCHAR VALUE, lower-cased, matching
-- \b(turkish|arab\w*|kebab|d[öo]ner|migrant|ethnic)\b
-- Word boundaries keep e.g. "Londoner Straße" from matching.
-- Known false positives: street or place names such as 'Arabellastraße' or 'Arabische
-- Straße' also match arab\w*. This is deliberate (fail closed). A mart that
-- legitimately
-- carries such names needs a per-mart allowlist entry here that cites a domain
-- sign-off,
-- never a narrowed pattern. (#405 domain F1)
-- City x snapshot aggregates that D5a explicitly allows are not serving parquets
-- today; if one
-- ever becomes one it needs an allowlist entry here with a sign-off reference.
-- Returns offending (model, column, kind, n_rows) rows. Zero rows = pass.
-- Build ordering: dbt cannot infer refs made inside the graph loop, so every mart is
-- declared here. The coverage check below fails if a new mart is missing from this
-- list.
-- depends_on: {{ ref('dim_area_geometry') }}
-- depends_on: {{ ref('fct_gentrification_change') }}
-- depends_on: {{ ref('fct_gentrification_trajectory') }}
-- depends_on: {{ ref('fct_poi_development') }}
-- depends_on: {{ ref('gentrification_index') }}
-- depends_on: {{ ref('mart_area_amenities') }}
-- depends_on: {{ ref('mart_area_demographics') }}
-- depends_on: {{ ref('mart_area_hierarchy') }}
-- depends_on: {{ ref('mart_area_rollup_stage_mix') }}
-- depends_on: {{ ref('mart_mss_area_aggregate') }}
-- depends_on: {{ ref('mart_ortsteil_plr_crosswalk') }}
-- depends_on: {{ ref('mart_ortsteil_plr_stage_mix') }}
-- depends_on: {{ ref('mart_poi_dominance') }}
-- depends_on: {{ ref('mart_poi_oa_arealevel') }}
-- depends_on: {{ ref('mart_poi_oa_hotspots') }}
-- depends_on: {{ ref('mart_poi_oa_methods') }}
-- depends_on: {{ ref('mart_poi_offering_advantage') }}
-- depends_on: {{ ref('mart_poi_offering_advantage_map') }}
-- depends_on: {{ ref('mart_price_rent_dimension') }}
-- depends_on: {{ ref('mart_price_rent_dimension_pre2021') }}
{% set declared_marts = ['dim_area_geometry', 'fct_gentrification_change', 'fct_gentrification_trajectory', 'fct_poi_development', 'gentrification_index', 'mart_area_amenities', 'mart_area_demographics', 'mart_area_hierarchy', 'mart_area_rollup_stage_mix', 'mart_mss_area_aggregate', 'mart_ortsteil_plr_crosswalk', 'mart_ortsteil_plr_stage_mix', 'mart_poi_dominance', 'mart_poi_oa_arealevel', 'mart_poi_oa_hotspots', 'mart_poi_oa_methods', 'mart_poi_offering_advantage', 'mart_poi_offering_advantage_map', 'mart_price_rent_dimension', 'mart_price_rent_dimension_pre2021'] %}
{% set name_pattern = "cuisine|kebab|doner|döner" %}
{% set value_pattern = "\\b(turkish|arab\\w*|kebab|d[öo]ner|migrant|ethnic)\\b" %}
{% set selects = [] %}
{% if execute %}
    {% for node in graph.nodes.values() %}
        {% set fpath = node.original_file_path | replace('\\', '/') %}
        {% if node.resource_type == 'model'
            and fpath.startswith('models/marts/')
            and '/' not in fpath[13:] %}
            {% set rel = ref(node.name) %}
            {% if node.name not in declared_marts %}
                {% do selects.append(
                    "select '" ~ node.name ~ "' as model_name, 'not in depends_on list' as column_name, "
                    ~ "'undeclared_mart' as kind, 1::bigint as n_rows"
                ) %}
            {% endif %}
            {% for col in adapter.get_columns_in_relation(rel) %}
                {% if modules.re.search(name_pattern, col.name, modules.re.IGNORECASE) %}
                    {% do selects.append(
                        "select '" ~ node.name ~ "' as model_name, '" ~ col.name
                        ~ "' as column_name, 'column_name' as kind, 1::bigint as n_rows"
                    ) %}
                {% endif %}
                {% if col.is_string() %}
                    {% do selects.append(
                        "select '" ~ node.name ~ "' as model_name, '" ~ col.name
                        ~ "' as column_name, 'value' as kind, count(*) as n_rows from "
                        ~ rel ~ " where regexp_matches(lower(\"" ~ col.name ~ "\"), '"
                        ~ value_pattern ~ "') having count(*) > 0"
                    ) %}
                {% endif %}
            {% endfor %}
        {% endif %}
    {% endfor %}
{% endif %}
{% if selects | length > 0 %} {{ selects | join("\nunion all\n") }}
{% else %}
    select
        null::varchar as model_name,
        null::varchar as column_name,
        null::varchar as kind,
        0::bigint as n_rows
    where false
{% endif %}
