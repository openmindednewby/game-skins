import { HeroSource, MaterialKind } from '../index';
import type { HeroLook, RunFrame, SceneKit, ScenePart, SkinBinding } from '../index';
import { toySkin } from '../testing/toySkin';

type ToyRole = 'hero' | 'ground';

interface ToyCtx { readonly built: string[] }

const FRAME: RunFrame = { time: 1, dt: 0.016, travelled: 40, speed: 14, lane: 0, height: 0, boost: 0, drift: 0, sinceHit: -1 };

const part = (name: string) => (ctx: ToyCtx): ScenePart => {
  ctx.built.push(name);
  return { update: (frame) => ctx.built.push(`${name}@${frame.travelled}`) };
};

const recipeHero: HeroLook = {
  body: { source: HeroSource.Recipe, builder: 'sphere', params: { radius: 0.5, halo: 1.6, tint: [0.1, 0.2, 0.1] } },
  poses: { run: { channels: { bob: 0.05 } }, boost: { channels: { tail: 2 } }, drift: { channels: { lag: 0.4 } }, hit: { channels: { burst: 1 } } },
};

const realmSkin = (scene: SceneKit<ToyCtx>): SkinBinding<ToyRole, string, ToyCtx> => ({ ...toySkin(), id: 'realm', hero: recipeHero, scene });

describe('SkinBinding', () => {
  it('with a scene kit, builds each part from the game context and updates it with the run frame', () => {
    const ctx: ToyCtx = { built: [] };
    const skin = realmSkin({ ground: part('ground'), cards: part('cards'), ribbons: part('ribbons'), trails: part('trails'), sky: part('sky'), post: part('post') });
    const hooks = Object.values(skin.scene ?? {});

    hooks.map((hook) => hook(ctx)).forEach((p) => p.update?.(FRAME));

    expect(ctx.built).toEqual(['ground', 'cards', 'ribbons', 'trails', 'sky', 'post', 'ground@40', 'cards@40', 'ribbons@40', 'trails@40', 'sky@40', 'post@40']);
  });

  it('with a model hero, keeps its rig poses and the jump fallback slot empty', () => {
    const hero: HeroLook = {
      body: { source: HeroSource.Model, model: { path: 'hero.glb' }, materials: { body: { kind: MaterialKind.Standard, color: 0x223344 } } },
      poses: { run: { clip: 'run', bones: { spine: [0, 0.1, 0] } }, boost: { clip: 'boost' }, drift: { bones: { spine: [0, 0, 0.3] } }, hit: { clip: 'hit', blendSeconds: 0.05 } },
      scale: 1.2,
    };

    const skin: SkinBinding<ToyRole> = { ...toySkin(), hero };

    expect([skin.hero?.body.source, skin.hero?.poses.jump]).toEqual([HeroSource.Model, undefined]);
  });

  it('without a hero or scene kit, keeps an existing skin as it was', () => {
    const skin: SkinBinding<ToyRole> = toySkin();

    const extras = [skin.hero, skin.scene];

    expect(extras).toEqual([undefined, undefined]);
  });

  it('with the hero source enum, keeps the string values saved skins depend on', () => {
    const values = [HeroSource.Model, HeroSource.Recipe];

    expect(values).toEqual(['model', 'recipe']);
  });
});
