{#
  trajectory_type_display.sql
  #376 (Epic G, docs/epic-g/376-trajectory-label-proposal.md §3, domain sign-off
  Verdict: PASS for these exact strings): the single source of truth for the PUBLIC
  display label of a trajectory_type key (fct_gentrification_trajectory). Mirrors the
  #358 typology_stage_display macro: the key stays the data contract, the label is what
  readers see.

  Pure display mapping: it does NOT change the classification. The keys, the CASE order
  and every threshold stay exactly as in fct_gentrification_trajectory.sql
  (index-definition.md §3.5; H-C2 #159 window). Keyed only on the trajectory key plus
  n_editions (for the `mixed` split), so it is city-agnostic and applies unchanged to
  Berlin MSS and Hamburg Sozialmonitoring trajectories (ADR-0005).

  Why these words (proposal §2-§3): the trajectory is the net change in the official D1
  status class between the first and latest edition of a recent window (up to 6 years).
  The labels say only what the rule checks (class rose / fell / stayed in a band / no
  clear direction / too few readings). They avoid 'improving', 'stable', 'established',
  'deprived' and 'long-run' so they cannot be read as the #358 stage labels or the
  status-trend values (Improving / Stable / Worsening), and they describe the indicator
  class, not the residents (Smith 1979; Holm 2010 on the rent-gap misuse of "next to
  gentrify" lists).

  Key -> label:
    improving              -> 'Status class rose'
    declining              -> 'Status class fell'
    stable-established     -> 'Stayed at middle or high status'  (classes 1-2)
    persistently-deprived  -> 'Stayed at low or very low status' (classes 3-4)
    mixed, n_editions >= 2 -> 'No clear direction'
    mixed, n_editions <= 1 -> 'Too few readings'
  A `mixed` key with NULL n_editions yields NULL (no reading count is assumed). Any
  OTHER (unmapped) key also yields NULL, so the not_null / accepted_values tests and
  test_376_trajectory_label_matches_key.sql catch it rather than silently labelling it.
#}
{% macro trajectory_type_label(type_col, n_editions_col) %}
    case
        when {{ type_col }} = 'improving'
        then 'Status class rose'
        when {{ type_col }} = 'declining'
        then 'Status class fell'
        when {{ type_col }} = 'stable-established'
        then 'Stayed at middle or high status'
        when {{ type_col }} = 'persistently-deprived'
        then 'Stayed at low or very low status'
        when {{ type_col }} = 'mixed' and {{ n_editions_col }} >= 2
        then 'No clear direction'
        when {{ type_col }} = 'mixed' and {{ n_editions_col }} <= 1
        then 'Too few readings'
    end
{% endmacro %}
