{#
  exact_sum(expr, over=none, scale=18, filter=none)
  =================================================
  #390: order-independent floating-point SUM, so that a rebuild of the same code
  gives bit-identical values. DuckDB sums DOUBLEs in parallel and in a
  thread-dependent order, so two builds of the same code differ in the last
  bits (observed 2026-12-02: up to 1.5e-10 on a 457,027-resident total, 2.9e-10
  on a city-wide POI stock, 1.1e-13 on a per-area weighted count). Integer
  arithmetic is associative, so this macro casts each term to a fixed-point
  DECIMAL, sums exactly (DuckDB accumulates DECIMAL(38, s) in a HUGEINT), and
  casts the exact total back to DOUBLE. The result depends only on the multiset
  of terms, not on their order.

  Why this is needed on top of round(..., 9) (docs/epic-c/390-rounding-note.md
  section 3): rounding alone (the #363 section 7 / #380 precedent) leaves any value that
  sits within the build noise of a rounding boundary free to land on either
  neighbour. With 18.8M OA values that is ~40 rows per build pair (measured),
  none with a visible effect but not "0 differing rows". The exact sum removes
  the noise at the source, so the later round(..., 9) only has to merge
  mathematically equal values into ties and to pin half-step values.

  Not a new method: per-term quantisation is at 10^-scale (default 1e-18,
  15 orders of magnitude below the 9-decimal publication step), so values move
  by < 1e-12 in the worst case (a sum of ~1e6 terms) and typically by < 1e-15.

  Usage:
    {{ exact_sum("stock") }}                          -- aggregate
    {{ exact_sum("stock", over="partition by a, b") }} -- window
    {{ exact_sum("x", filter="v is not null") }}      -- FILTER (WHERE ...) clause
  NULL terms are skipped exactly as with SUM(); an all-NULL group stays NULL.
  The term must be finite (a DECIMAL cast of NaN/Infinity errors) and below
  10^(38 - scale) in magnitude (2e20 at the default scale).
#}
{% macro exact_sum(expr, over=none, scale=18, filter=none) -%}
    cast(
        sum(cast({{ expr }} as decimal(38, {{ scale }})))
        {%- if filter is not none %} filter (where {{ filter }}){% endif %}
        {%- if over is not none %} over ({{ over }}){% endif %} as double
    )
{%- endmacro %}
