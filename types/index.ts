export type ChallengeCategory =
  | "weekly-score"
  | "mission-log"
  | "chaos-analysis"
  | "battle-report"
  | "annihilation";

export type ChallengeStatus = "manual" | "derived";

export type RewardKey =
  | "crystal"
  | "unit"
  | "support_data"
  | "battle_memory"
  | "memory_particles"
  | "memory_traces"
  | "potencial_disk"
  | "universal_support_certificate"
  | "universal_tactics_certificate"
  | "flawless_melody"
  | "hidemarie_sword"
  | "auroras_coat_of_arms"
  | "hidemarie"
  | "perfect_method"
  | "song_of_light_and_darkness"
  | "all_collector"
  | "singing_voice_resonates_across_the_galaxy"
  | "glory_of_elinad"
  | "nameless_artist"
  | "unknown_audition"
  | "credit_collector"
  | "release_of_the_curtain_call"
  | "thousand_faces"
  | "monopoly_on_stage"
  | "tit_in_a_fairy_tale"
  | "claras_wand"
  | "adelheid"
  | "collapsed_elinad"
  | "collapsed_elinad_profile"
  | "aria_penlight"
  | "tenebrea_penlight"
  | "singing_voice_tenebrea"
  | "edinity_profile"
  | "edinity"
  | "phantom_theater_profile"
  | "phantom_theater"
  // season 4
  | "ecstatic_crystal"
  | "hildes_bow"
  | "unis_gatling_gun"
  | "shattered_light_hilde"
  | "cute_snake_ornament"
  | "black_panther_ears"
  | "shattered_light_arabella"
  | "prism_lens"
  | "desire_guidepost"
  | "greed_without_price"
  | "shattered_light_and_claw"
  | "abyssal_survivor"
  | "pagna_invader"
  | "unknown_ecosystem"
  | "glorious_metamorphosis"
  | "prism_of_all_things"
  | "condensed_world"
  | "perfect_taxidermy"
  | "proof_of_the_fittest"
  | "greed_scythe"
  | "shattered_light_olga"
  | "emilys_sword"
  | "shattered_light_anes"
  | "id_card_pagna"
  | "save_data_pagna"
  | "petit_anes"
  | "id_card_kaleidoscope_hatchery"
  | "save_data_kaleidoscope_hatchery"
  // season 5
  | "completed_memory"
  | "trace_of_glorious_past"
  | "protected_promise"
  | "unfading_memory"
  | "guidepost_in_blizzard"
  | "promise_exchanged_in_snow"
  | "promise_exchanged_in_snow_hilde"
  | "ruler_of_snowfield"
  | "unfrozen_will"
  | "frozen_civilization_legacy"
  | "promise_exchanged_in_snow_blazebell"
  | "vivians_horn"
  | "blaze_bells_horn"
  | "id_card_tree_of_wishes"
  | "save_data_tree_of_wishes"
  | "rossweisse_dual_swords"
  | "sig_ornament"
  | "promise_exchanged_in_snow_rossweisse"
  | "edelines_rifle"
  | "darias_telekinetic_cannon"
  | "promise_exchanged_in_snow_daria"
  | "promise_exchanged_in_snow_waltraute"
  | "id_card_ceiling_wall"
  | "save_data_ceiling_wall";

export interface Reward {
  image: string;
  altKey: string;
  amount?: number;
}

export interface ChallengeTask {
  id: string;
  status: ChallengeStatus;
  titleKey: string;
  descriptionKey: string;
  rewards?: Reward[];
  progressMax?: number;
  isChild?: boolean;
  childIds?: string[];
}

export interface SeasonCategory {
  id: ChallengeCategory;
  tasks: ChallengeTask[];
}

export interface Season {
  id: string;
  nameKey: string;
  categories: SeasonCategory[];
}

export interface ChallengeTab {
  id: ChallengeCategory;
  labelKey: string;
}

export interface TabCompletion {
  completed: number;
  total: number;
  rate: number;
}
