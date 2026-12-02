<!--
  #376: the status-trajectory legend, wording from docs/epic-g/376-trajectory-label-proposal.md
  §5 L3 (domain sign-off Verdict: PASS for those strings), AMENDED by the #376 geo-DS review (two
  wording changes: "a higher-status class (a lower number) or a lower-status class (a higher
  number)" because a bare "higher class" read as more deprived on the 1 = least deprived scale, and
  the interim "better/worse" wording was rejected on the domain re-check (it contradicts the
  displacement caveat and stigmatises); and the broader "No clear direction" sentence because
  `mixed` also covers same-class-at-both-ends areas that fail the average-class condition).
  The domain expert re-checks the amended strings; any further change needs a domain re-check.
  Shown wherever a trajectory label (`fct_gentrification_trajectory.trajectory_label`) appears:
  both area profiles, both area-detail spotlights and both time-series pages. The text names no
  city and no years (the years are in each title), so the same component serves both cities
  (ADR-0005). "least deprived ... most deprived" is the site-wide scale decoder (storytelling guide
  rule 7), describing the scale, not an area. Styled like StatusTrendLegend.
  Evidence auto-imports components under web/components/, so pages use the component tag.
-->
<p class="trajectory-legend">
	<b>Status trajectory</b> compares an area's official status class (1 = least deprived … 4 = most
	deprived) at the first and the latest edition of a recent window of up to six years, given with
	the years. It is a different measure from the stage. The stage combines the current status class
	with the current official trend. The trajectory shows only where the status class ended up
	compared with where it started, so the two can disagree. <i>Status class rose</i> or
	<i>fell</i>: the latest class is a higher-status class (a lower number) or a lower-status class (a higher number) than the first. <i>Stayed at middle or high
	status</i> or <i>Stayed at low or very low status</i>: the same class at both ends, never more
	than one class away in between. <i>No clear direction</i>: none of the above, for example back in
	its starting class after a larger swing, or not consistently in one band. <i>Too few readings</i>: only one edition in the window. Status is measured
	relative to the whole city. A trajectory says nothing about who moved, why, or whether anyone
	was displaced, and it does not describe the area before the window.
</p>

<style>
	.trajectory-legend {
		font-size: 0.875rem;
		line-height: 1.45;
		margin: 0.5rem 0 1rem;
		padding-left: 0.75rem;
		border-left: 3px solid rgba(127, 127, 127, 0.35);
	}
</style>
