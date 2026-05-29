// Mapping of exercises to their corresponding 3D images

import barre_au_front from '../assets/exercises/barre_au_front.png';
import bird_dog from '../assets/exercises/bird_dog.png';
import box_jumps from '../assets/exercises/box_jumps.png';
import burpees from '../assets/exercises/burpees.png';
import chest_press_machine from '../assets/exercises/chest_press_machine.png';
import corde_a_sauter from '../assets/exercises/corde_a_sauter.png';
import course_a_pied from '../assets/exercises/course_a_pied.png';
import crunch from '../assets/exercises/crunch.png';
import crunch_poulie_haute from '../assets/exercises/crunch_poulie_haute.png';
import curl_barre_ez from '../assets/exercises/curl_barre_ez.png';
import curl_concentre from '../assets/exercises/curl_concentre.png';
import curl_halteres_alternes from '../assets/exercises/curl_halteres_alternes.png';
import curl_marteau from '../assets/exercises/curl_marteau.png';
import developpe_couche_barre from '../assets/exercises/developpe_couche_barre.png';
import developpe_decline_barre from '../assets/exercises/developpe_decline_barre.png';
import developpe_halteres_assis from '../assets/exercises/developpe_halteres_assis.png';
import developpe_incline_halteres from '../assets/exercises/developpe_incline_halteres.png';
import developpe_militaire_barre from '../assets/exercises/developpe_militaire_barre.png';
import dips_banc from '../assets/exercises/dips_banc.png';
import dips_pectoraux from '../assets/exercises/dips_pectoraux.png';
import ecarte_halteres from '../assets/exercises/ecarte_halteres.png';
import ecarte_poulie_vis_a_vis from '../assets/exercises/ecarte_poulie_vis_a_vis.png';
import elevations_frontales from '../assets/exercises/elevations_frontales.png';
import elevations_laterales from '../assets/exercises/elevations_laterales.png';
import extension_triceps_haltere_nuque from '../assets/exercises/extension_triceps_haltere_nuque.png';
import extensions_lombaires_banc from '../assets/exercises/extensions_lombaires_banc.png';
import extensions_mollets_assis from '../assets/exercises/extensions_mollets_assis.png';
import extensions_mollets_debout from '../assets/exercises/extensions_mollets_debout.png';
import extensions_triceps_poulie_haute from '../assets/exercises/extensions_triceps_poulie_haute.png';
import face_pull from '../assets/exercises/face_pull.png';
import fentes_halteres from '../assets/exercises/fentes_halteres.png';
import flexion_laterale_haltere from '../assets/exercises/flexion_laterale_haltere.png';
import gainage_planche from '../assets/exercises/gainage_planche.png';
import good_morning from '../assets/exercises/good_morning.png';
import hip_thrust from '../assets/exercises/hip_thrust.png';
import kettlebell_swing from '../assets/exercises/kettlebell_swing.png';
import leg_curl_allonge from '../assets/exercises/leg_curl_allonge.png';
import leg_extension from '../assets/exercises/leg_extension.png';
import mountain_climber from '../assets/exercises/mountain_climber.png';
import natation from '../assets/exercises/natation.png';
import oiseau_rear_delt_fly from '../assets/exercises/oiseau_rear_delt_fly.png';
import pompes from '../assets/exercises/pompes.png';
import presse_a_cuisses from '../assets/exercises/presse_a_cuisses.png';
import releve_de_bassin_sol from '../assets/exercises/releve_de_bassin_sol.png';
import releve_de_jambes_allonge from '../assets/exercises/releve_de_jambes_allonge.png';
import releve_de_jambes_suspendu from '../assets/exercises/releve_de_jambes_suspendu.png';
import rameur from '../assets/exercises/rameur.png';
import roulette_abdominale from '../assets/exercises/roulette_abdominale.png';
import rowing_barre from '../assets/exercises/rowing_barre.png';
import rowing_haltere_unilateral from '../assets/exercises/rowing_haltere_unilateral.png';
import russian_twist from '../assets/exercises/russian_twist.png';
import shrugs_halteres from '../assets/exercises/shrugs_halteres.png';
import souleve_de_terre from '../assets/exercises/souleve_de_terre.png';
import souleve_de_terre_jambes_tendues from '../assets/exercises/souleve_de_terre_jambes_tendues.png';
import squat_barre from '../assets/exercises/squat_barre.png';
import squat_bulgare from '../assets/exercises/squat_bulgare.png';
import superman_allonge from '../assets/exercises/superman_allonge.png';
import tirage_horizontal_poulie_basse from '../assets/exercises/tirage_horizontal_poulie_basse.png';
import tirage_vertical_poulie_haute from '../assets/exercises/tirage_vertical_poulie_haute.png';
import thrusters from '../assets/exercises/thrusters.png';
import tractions_lestees from '../assets/exercises/tractions_lestees.png';
import tractions_pronation from '../assets/exercises/tractions_pronation.png';
import tractions_supination from '../assets/exercises/tractions_supination.png';
import v_up from '../assets/exercises/v_up.png';
import woodchopper_poulie from '../assets/exercises/woodchopper_poulie.png';
import velo_cyclisme from '../assets/exercises/velo_cyclisme.png';

const exerciseImages: Record<string, string> = {
  barre_au_front,
  bird_dog,
  box_jumps,
  burpees,
  chest_press_machine,
  corde_a_sauter,
  course_a_pied,
  crunch,
  crunch_poulie_haute,
  curl_barre_ez,
  curl_concentre,
  curl_halteres_alternes,
  curl_marteau,
  developpe_couche_barre,
  developpe_decline_barre,
  developpe_halteres_assis,
  developpe_incline_halteres,
  developpe_militaire_barre,
  dips_banc,
  dips_pectoraux,
  ecarte_halteres,
  ecarte_poulie_vis_a_vis,
  elevations_frontales,
  elevations_laterales,
  extension_triceps_haltere_nuque,
  extensions_lombaires_banc,
  extensions_mollets_assis,
  extensions_mollets_debout,
  extensions_triceps_poulie_haute,
  face_pull,
  fentes_halteres,
  flexion_laterale_haltere,
  gainage_planche,
  good_morning,
  hip_thrust,
  kettlebell_swing,
  leg_curl_allonge,
  leg_extension,
  mountain_climber,
  natation,
  oiseau_rear_delt_fly,
  pompes,
  presse_a_cuisses,
  releve_de_bassin_sol,
  releve_de_jambes_allonge,
  releve_de_jambes_suspendu,
  rameur,
  roulette_abdominale,
  rowing_barre,
  rowing_haltere_unilateral,
  russian_twist,
  shrugs_halteres,
  souleve_de_terre,
  souleve_de_terre_jambes_tendues,
  squat_barre,
  squat_bulgare,
  superman_allonge,
  tirage_horizontal_poulie_basse,
  tirage_vertical_poulie_haute,
  thrusters,
  tractions_lestees,
  tractions_pronation,
  tractions_supination,
  v_up,
  velo_cyclisme,
  woodchopper_poulie
};

export function getExerciseImage(exerciseName: string | undefined): string | null {
  if (!exerciseName) return null;

  // 1. Exact match via aliases
  const aliases: Record<string, string> = {
    'dips (pectoraux)': 'dips_pectoraux',
    'oiseau (rear delt fly)': 'oiseau_rear_delt_fly',
    'dips triceps (banc)': 'dips_banc',
    'barre au front (skull crusher)': 'barre_au_front',
    'extension triceps haltère au-dessus': 'extension_triceps_haltere_nuque',
    'leg curl': 'leg_curl_allonge',
    'soulevé de terre roumain': 'souleve_de_terre_jambes_tendues',
    'mollets debout (machine)': 'extensions_mollets_debout',
    'fentes marchées': 'fentes_halteres',
    'planche (gainage)': 'gainage_planche',
    'ab wheel (roue abdominale)': 'roulette_abdominale',
    'mountain climbers': 'mountain_climber'
  };

  const lowerName = exerciseName.toLowerCase().trim();
  if (aliases[lowerName] && exerciseImages[aliases[lowerName]]) {
    return exerciseImages[aliases[lowerName]];
  }

  // 2. Normalize string to snake case
  const normalizedKey = lowerName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^a-z0-9]+/g, '_') // replace non alpha-numeric characters with underscores
    .replace(/^_+|_+$/g, ''); // trim starting and ending underscores

  // Fallback direct matching
  if (exerciseImages[normalizedKey]) {
    return exerciseImages[normalizedKey];
  }

  // Find a close match if exact match fails
  const availableKeys = Object.keys(exerciseImages);
  const matchedKey = availableKeys.find(key => key.includes(normalizedKey) || normalizedKey.includes(key));
  if (matchedKey) {
    return exerciseImages[matchedKey];
  }

  return null;
}
