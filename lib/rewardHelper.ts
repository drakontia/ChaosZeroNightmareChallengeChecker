import { Reward, RewardKey } from "@/types";

const REWARD_MAP: Record<RewardKey, { image: string; altKey: string }> = {
  crystal: {
    image: "/rewards/crystal.png",
    altKey: "rewards.crystal",
  },
  unit: {
    image: "/rewards/unit.png",
    altKey: "rewards.unit",
  },
  support_data: {
    image: "/rewards/support_data.png",
    altKey: "rewards.support_data",
  },
  battle_memory: {
    image: "/rewards/battle_memory.png",
    altKey: "rewards.battle_memory",
  },
  potencial_disk: {
    image: "/rewards/potencial_disk.png",
    altKey: "rewards.potencial_disk",
  },
  universal_support_certificate: {
    image: "/rewards/universal_support_certificate.png",
    altKey: "rewards.universal_support_certificate",
  },
  universal_tactics_certificate: {
    image: "/rewards/universal_tactics_certificate.png",
    altKey: "rewards.universal_tactics_certificate",
  },
  memory_traces: {
    image: "/rewards/memory_traces.png",
    altKey: "rewards.memory_traces",
  },
  memory_particles: {
    image: "/rewards/memory_particles.png",
    altKey: "rewards.memory_particles",
  },
  flawless_melody: {
    image: "/rewards/season3/flawless_melody.png",
    altKey: "rewards.season3.flawless_melody",
  },
  hidemarie_sword: {
    image: "/rewards/season3/hidemarie_sword.png",
    altKey: "rewards.season3.hidemarie_sword",
  },
  auroras_coat_of_arms: {
    image: "/rewards/season3/auroras_coat_of_arms.png",
    altKey: "rewards.season3.auroras_coat_of_arms",
  },
  hidemarie: {
    image: "/rewards/season3/hidemarie.png",
    altKey: "rewards.season3.hidemarie",
  },
  perfect_method: {
    image: "/rewards/season3/perfect_method.png",
    altKey: "rewards.season3.perfect_method",
  },
  song_of_light_and_darkness: {
    image: "/rewards/season3/song_of_light_and_darkness.png",
    altKey: "rewards.season3.song_of_light_and_darkness",
  },
  all_collector: {
    image: "/rewards/season3/all_collector.png",
    altKey: "rewards.season3.all_collector",
  },
  singing_voice_resonates_across_the_galaxy: {
    image: "/rewards/season3/singing_voice_resonates_across_the_galaxy.png",
    altKey: "rewards.season3.singing_voice_resonates_across_the_galaxy",
  },
  glory_of_elinad: {
    image: "/rewards/season3/glory_of_elinad.png",
    altKey: "rewards.season3.glory_of_elinad",
  },
  nameless_artist: {
    image: "/rewards/season3/nameless_artist.png",
    altKey: "rewards.season3.nameless_artist",
  },
  unknown_audition: {
    image: "/rewards/season3/unknown_audition.png",
    altKey: "rewards.season3.unknown_audition",
  },
  credit_collector: {
    image: "/rewards/season3/credit_collector.png",
    altKey: "rewards.season3.credit_collector",
  },
  release_of_the_curtain_call: {
    image: "/rewards/season3/release_of_the_curtain_call.png",
    altKey: "rewards.season3.release_of_the_curtain_call",
  },
  thousand_faces: {
    image: "/rewards/season3/thousand_faces.png",
    altKey: "rewards.season3.thousand_faces",
  },
  monopoly_on_stage: {
    image: "/rewards/season3/monopoly_on_stage.png",
    altKey: "rewards.season3.monopoly_on_stage",
  },
  tit_in_a_fairy_tale: {
    image: "/rewards/season3/tit_in_a_fairy_tale.png",
    altKey: "rewards.season3.tit_in_a_fairy_tale",
  },
  claras_wand: {
    image: "/rewards/season3/claras_wand.png",
    altKey: "rewards.season3.claras_wand",
  },
  adelheid: {
    image: "/rewards/season3/adelheid.png",
    altKey: "rewards.season3.adelheid",
  },
  collapsed_elinad: {
    image: "/rewards/season3/collapsed_elinad.png",
    altKey: "rewards.season3.collapsed_elinad",
  },
  collapsed_elinad_profile: {
    image: "/rewards/season3/collapsed_elinad_profile.png",
    altKey: "rewards.season3.collapsed_elinad_profile",
  },
  aria_penlight: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.aria_penlight",
  },
  tenebrea_penlight: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.tenebrea_penlight",
  },
  singing_voice_tenebrea: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.singing_voice_tenebrea",
  },
  edinity_profile: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.edinity_profile",
  },
  edinity: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.edinity",
  },
  phantom_theater_profile: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.phantom_theater_profile",
  },
  phantom_theater: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season3.phantom_theater",
  },
  // season 4
  ecstatic_crystal: {
    image: "/rewards/season4/ecstatic_crystal.png",
    altKey: "rewards.season4.ecstatic_crystal",
  },
  hildes_bow: {
    image: "/rewards/season4/hildes_bow.png",
    altKey: "rewards.season4.hildes_bow",
  },
  unis_gatling_gun: {
    image: "/rewards/season4/unis_gatling_gun.png",
    altKey: "rewards.season4.unis_gatling_gun",
  },
  shattered_light_hilde: {
    image: "/rewards/season4/shattered_light_hilde.png",
    altKey: "rewards.season4.shattered_light_hilde",
  },
  cute_snake_ornament: {
    image: "/rewards/season4/cute_snake_ornament.png",
    altKey: "rewards.season4.cute_snake_ornament",
  },
  black_panther_ears: {
    image: "/rewards/season4/black_panther_ears.png",
    altKey: "rewards.season4.black_panther_ears",
  },
  shattered_light_arabella: {
    image: "/rewards/season4/shattered_light_arabella.png",
    altKey: "rewards.season4.shattered_light_arabella",
  },
  prism_lens: {
    image: "/rewards/season4/prism_lens.png",
    altKey: "rewards.season4.prism_lens",
  },
  desire_guidepost: {
    image: "/rewards/season4/desire_guidepost.png",
    altKey: "rewards.season4.desire_guidepost",
  },
  greed_without_price: {
    image: "/rewards/season4/greed_without_price.png",
    altKey: "rewards.season4.greed_without_price",
  },
  shattered_light_and_claw: {
    image: "/rewards/season4/shattered_light_and_claw.png",
    altKey: "rewards.season4.shattered_light_and_claw",
  },
  abyssal_survivor: {
    image: "/rewards/season4/abyssal_survivor.png",
    altKey: "rewards.season4.abyssal_survivor",
  },
  pagna_invader: {
    image: "/rewards/season4/pagna_invader.png",
    altKey: "rewards.season4.pagna_invader",
  },
  unknown_ecosystem: {
    image: "/rewards/season4/unknown_ecosystem.png",
    altKey: "rewards.season4.unknown_ecosystem",
  },
  glorious_metamorphosis: {
    image: "/rewards/season4/glorious_metamorphosis.png",
    altKey: "rewards.season4.glorious_metamorphosis",
  },
  prism_of_all_things: {
    image: "/rewards/season4/prism_of_all_things.png",
    altKey: "rewards.season4.prism_of_all_things",
  },
  condensed_world: {
    image: "/rewards/season4/condensed_world.png",
    altKey: "rewards.season4.condensed_world",
  },
  perfect_taxidermy: {
    image: "/rewards/season4/perfect_taxidermy.png",
    altKey: "rewards.season4.perfect_taxidermy",
  },
  proof_of_the_fittest: {
    image: "/rewards/season4/proof_of_the_fittest.png",
    altKey: "rewards.season4.proof_of_the_fittest",
  },
  // season 4 part 3 (issue #51) — dedicated art not available yet, using placeholder image
  greed_scythe: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.greed_scythe",
  },
  shattered_light_olga: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.shattered_light_olga",
  },
  emilys_sword: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.emilys_sword",
  },
  shattered_light_anes: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.shattered_light_anes",
  },
  id_card_pagna: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.id_card_pagna",
  },
  save_data_pagna: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.save_data_pagna",
  },
  petit_anes: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.petit_anes",
  },
  id_card_kaleidoscope_hatchery: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.id_card_kaleidoscope_hatchery",
  },
  save_data_kaleidoscope_hatchery: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season4.save_data_kaleidoscope_hatchery",
  },
  // season 5 — dedicated art is not available yet, so use the existing placeholder.
  completed_memory: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.completed_memory",
  },
  trace_of_glorious_past: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.trace_of_glorious_past",
  },
  protected_promise: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.protected_promise",
  },
  unfading_memory: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.unfading_memory",
  },
  guidepost_in_blizzard: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.guidepost_in_blizzard",
  },
  promise_exchanged_in_snow: {
    image: "/rewards/season5/promise_exchanged_in_snow.png",
    altKey: "rewards.season5.promise_exchanged_in_snow",
  },
  promise_exchanged_in_snow_hilde: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.promise_exchanged_in_snow_hilde",
  },
  ruler_of_snowfield: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.ruler_of_snowfield",
  },
  unfrozen_will: {
    image: "/rewards/season5/unfrozen_will.png",
    altKey: "rewards.season5.unfrozen_will",
  },
  frozen_civilization_legacy: {
    image: "/rewards/season5/frozen_civilization_legacy.png",
    altKey: "rewards.season5.frozen_civilization_legacy",
  },
  promise_exchanged_in_snow_blazebell: {
    image: "/rewards/season5/promise_exchanged_in_snow_blazebell.png",
    altKey: "rewards.season5.promise_exchanged_in_snow_blazebell",
  },
  vivians_horn: {
    image: "/rewards/season5/vivians_horn.png",
    altKey: "rewards.season5.vivians_horn",
  },
  blaze_bells_horn: {
    image: "/rewards/season5/blaze_bells_horn.png",
    altKey: "rewards.season5.blaze_bells_horn",
  },
  id_card_tree_of_wishes: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.id_card_tree_of_wishes",
  },
  save_data_tree_of_wishes: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.save_data_tree_of_wishes",
  },
  rossweisse_dual_swords: {
    image: "/rewards/season5/rossweisse_dual_swords.png",
    altKey: "rewards.season5.rossweisse_dual_swords",
  },
  sig_ornament: {
    image: "/rewards/season5/sig_ornament.png",
    altKey: "rewards.season5.sig_ornament",
  },
  promise_exchanged_in_snow_rossweisse: {
    image: "/rewards/season5/promise_exchanged_in_snow_rossweisse.png",
    altKey: "rewards.season5.promise_exchanged_in_snow_rossweisse",
  },
  edelines_rifle: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.edelines_rifle",
  },
  darias_telekinetic_cannon: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.darias_telekinetic_cannon",
  },
  promise_exchanged_in_snow_daria: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.promise_exchanged_in_snow_daria",
  },
  promise_exchanged_in_snow_waltraute: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.promise_exchanged_in_snow_waltraute",
  },
  id_card_ceiling_wall: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.id_card_ceiling_wall",
  },
  save_data_ceiling_wall: {
    image: "/rewards/crystal.png",
    altKey: "rewards.season5.save_data_ceiling_wall",
  },
};

export function rewardOf(key: RewardKey, amount?: number): Reward {
  const { image, altKey } = REWARD_MAP[key];
  return amount !== undefined ? { image, altKey, amount } : { image, altKey };
}
