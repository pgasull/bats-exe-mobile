import { STAGES, type StageDefinition, type WaveDefinition } from '../data/stages';

export type CampaignStatus =
  | 'stage-intro'
  | 'wave-ready'
  | 'wave-active'
  | 'stage-complete'
  | 'campaign-complete';

export interface CampaignProgress {
  stageNumber: number;
  stageCount: number;
  stageTitle: string;
  waveNumber: number;
  waveCount: number;
  completedWaves: number;
  progress: number;
  status: CampaignStatus;
}

/**
 * Owns campaign progression only. It does not create Phaser objects, schedule
 * timers, or decide how a wave is rendered/executed.
 *
 * The scene is responsible for calling the lifecycle methods in response to
 * its intro animation and the active wave becoming empty.
 */
export class CampaignDirector {
  private stageIndex = 0;
  private waveIndex = 0;
  private status: CampaignStatus = 'stage-intro';

  constructor(private readonly stages: readonly StageDefinition[] = STAGES) {
    if (stages.length === 0) {
      throw new Error('A campaign must contain at least one stage.');
    }
    this.validateStages(stages);
  }

  start(): void {
    this.stageIndex = 0;
    this.waveIndex = 0;
    this.status = 'stage-intro';
  }

  get currentStatus(): CampaignStatus {
    return this.status;
  }

  get currentStage(): StageDefinition {
    return this.stages[this.stageIndex];
  }

  get currentWave(): WaveDefinition | null {
    return this.currentStage.waves[this.waveIndex] ?? null;
  }

  get progress(): CampaignProgress {
    const stage = this.currentStage;
    const waveCount = stage.waves.length;
    const completedWaves = this.waveIndex;
    return {
      stageNumber: stage.id,
      stageCount: this.stages.length,
      stageTitle: stage.title,
      waveNumber: Math.min(this.waveIndex + 1, waveCount),
      waveCount,
      completedWaves,
      progress: waveCount === 0 ? 1 : completedWaves / waveCount,
      status: this.status
    };
  }

  /** Called after the STAGE / READY? / GO! presentation has finished. */
  beginStage(): void {
    this.expectStatus('stage-intro');
    this.status = 'wave-ready';
  }

  /** Marks the current authored wave as active and returns its definition. */
  beginWave(): WaveDefinition {
    this.expectStatus('wave-ready');
    const wave = this.currentWave;
    if (!wave) {
      throw new Error('Cannot begin a wave: the current stage has no remaining waves.');
    }
    this.status = 'wave-active';
    return wave;
  }

  /**
   * Called only after all enemies belonging to the active wave are resolved.
   * The returned status tells the scene which transition to present next.
   */
  completeWave(): CampaignStatus {
    this.expectStatus('wave-active');
    this.waveIndex += 1;

    if (this.waveIndex < this.currentStage.waves.length) {
      this.status = 'wave-ready';
    } else {
      this.status = 'stage-complete';
    }
    return this.status;
  }

  /** Advances to the next stage after its completion presentation. */
  advanceStage(): CampaignStatus {
    this.expectStatus('stage-complete');
    if (this.stageIndex === this.stages.length - 1) {
      this.status = 'campaign-complete';
      return this.status;
    }

    this.stageIndex += 1;
    this.waveIndex = 0;
    this.status = 'stage-intro';
    return this.status;
  }

  private expectStatus(expected: CampaignStatus): void {
    if (this.status !== expected) {
      throw new Error(`Invalid campaign transition: expected ${expected}, got ${this.status}.`);
    }
  }

  private validateStages(stages: readonly StageDefinition[]): void {
    const stageIds = new Set<number>();
    for (const stage of stages) {
      if (stageIds.has(stage.id)) {
        throw new Error(`Duplicate campaign stage id: ${stage.id}.`);
      }
      stageIds.add(stage.id);
      if (stage.waves.length === 0) {
        throw new Error(`Stage ${stage.id} must contain at least one wave.`);
      }
      const waveIds = new Set<string>();
      for (const wave of stage.waves) {
        if (waveIds.has(wave.id)) {
          throw new Error(`Duplicate wave id "${wave.id}" in stage ${stage.id}.`);
        }
        waveIds.add(wave.id);
        if (!Number.isInteger(wave.enemyCount) || wave.enemyCount < 1) {
          throw new Error(`Wave "${wave.id}" must contain at least one enemy.`);
        }
        if (wave.diverSlots.some(slot => !Number.isInteger(slot) || slot < 0 || slot >= wave.enemyCount)) {
          throw new Error(`Wave "${wave.id}" contains an invalid diver slot.`);
        }
      }
    }
  }
}
