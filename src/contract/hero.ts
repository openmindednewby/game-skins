import type { HeroSource } from './heroSource';
import type { AssetRef, MaterialRecipe } from './types';

/** An x, y, z triple in the engine's units. */
export type Vec3 = readonly [x: number, y: number, z: number];

/** A recipe parameter: plain data, so a skin stays serialisable. */
export type HeroParam = number | string | boolean | readonly number[];

/** A hero body loaded from a model file; `materials` repaints its named meshes. */
export interface HeroModel {
  readonly source: HeroSource.Model;
  readonly model: AssetRef;
  readonly materials?: Readonly<Record<string, MaterialRecipe>>;
}

/** A hero body built in code by the engine adapter's builder `builder`, fed `params`. */
export interface HeroRecipe {
  readonly source: HeroSource.Recipe;
  readonly builder: string;
  readonly params: Readonly<Record<string, HeroParam>>;
  readonly materials?: Readonly<Record<string, MaterialRecipe>>;
}

/** One pose: a model clip, bone rotations, recipe channels, or any mix; the adapter blends between poses. */
export interface HeroPose {
  readonly clip?: string;
  readonly bones?: Readonly<Record<string, Vec3>>;
  readonly channels?: Readonly<Record<string, number>>;
  readonly blendSeconds?: number;
}

/** The poses a running hero shows; `jump` falls back to `run` when absent. */
export interface HeroPoses {
  readonly run: HeroPose;
  readonly boost: HeroPose;
  readonly drift: HeroPose;
  readonly hit: HeroPose;
  readonly jump?: HeroPose;
}

/** The player's hero as a skin brings it: body, poses and placement. */
export interface HeroLook {
  readonly body: HeroModel | HeroRecipe;
  readonly poses: HeroPoses;
  readonly scale?: number;
  readonly hover?: number;
  readonly castShadow?: boolean;
}
