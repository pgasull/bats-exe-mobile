import { describe, expect, it } from 'vitest';
import { CampaignDirector } from '../src/game/systems/CampaignDirector';

describe('CampaignDirector', () => {
  it('progresses through all five authored stages in order', () => {
    const campaign = new CampaignDirector();
    campaign.start();

    for (let stage = 1; stage <= 5; stage += 1) {
      expect(campaign.progress.stageNumber).toBe(stage);
      expect(campaign.currentStatus).toBe('stage-intro');
      campaign.beginStage();

      while (campaign.currentStatus === 'wave-ready') {
        campaign.beginWave();
        const status = campaign.completeWave();
        if (status === 'wave-ready') continue;
      }

      expect(campaign.currentStatus).toBe('stage-complete');
      const next = campaign.advanceStage();
      if (stage < 5) expect(next).toBe('stage-intro');
      else expect(next).toBe('campaign-complete');
    }

    expect(campaign.currentStatus).toBe('campaign-complete');
  });

  it('rejects invalid lifecycle transitions', () => {
    const campaign = new CampaignDirector();
    campaign.start();
    expect(() => campaign.beginWave()).toThrow(/Invalid campaign transition/);
  });

  it('reports stage progress from completed authored waves', () => {
    const campaign = new CampaignDirector();
    campaign.start();
    campaign.beginStage();
    campaign.beginWave();
    campaign.completeWave();
    expect(campaign.progress.completedWaves).toBe(1);
    expect(campaign.progress.progress).toBe(1 / campaign.progress.waveCount);
  });
});
