/* The ten deal stages (life.stages) grouped into four phases (life.phases), by stage index.
   Shared by the wheel, which names the phase of the current stage, and the overview below it. */
export const PHASES = [[0, 1, 2], [3, 4], [5, 6], [7, 8, 9]]

export const phaseOf = (stage) => PHASES.findIndex((ids) => ids.includes(stage))
