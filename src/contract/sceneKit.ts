/** The run state at one frame, engine-free; scene parts and hero poses read it. */
export interface RunFrame {
  readonly time: number;
  readonly dt: number;
  readonly travelled: number;
  readonly speed: number;
  readonly lane: number;
  readonly height: number;
  readonly boost: number;
  readonly drift: number;
  readonly sinceHit: number;
}

/** What a scene hook returns: a built part that follows the run and frees its resources. */
export interface ScenePart {
  readonly update?: (frame: RunFrame) => void;
  readonly dispose?: () => void;
}

/** Builds one part of a skin's scene from the engine adapter's context `Ctx`. */
export type SceneHook<Ctx> = (ctx: Ctx) => ScenePart;

/** Builder hooks for a skin's own scene; a part left out keeps the game's default. */
export interface SceneKit<Ctx> {
  readonly ground?: SceneHook<Ctx>;
  readonly cards?: SceneHook<Ctx>;
  readonly ribbons?: SceneHook<Ctx>;
  readonly trails?: SceneHook<Ctx>;
  readonly sky?: SceneHook<Ctx>;
  readonly post?: SceneHook<Ctx>;
}
