/**
 * Общий контракт персонажа.
 *
 * Игра не должна знать, что внутри — старая процедурная модель (Character)
 * или живое тело MakeHuman (HumanCharacter). Оба класса обязаны уметь одно и
 * то же, поэтому вся логика города, диалогов и камеры типизируется через Actor.
 */
import type * as THREE from 'three';
import type { CharacterOptions, Emotion } from './character';

export interface Actor {
  readonly group: THREE.Group;
  readonly options: CharacterOptions;
  readonly height: number;
  shadow: THREE.Mesh;
  shootPose: number;
  /** Скиннированное тело готово (для живой модели) — иначе ещё грузится. */
  readonly ready?: boolean;
  /**
   * Дальний LOD: погасить контурные обводки (они стоят примерно половину
   * треугольников персонажа). Живая модель умеет, процедурный запас — нет.
   */
  setOutlines?(on: boolean): boolean;

  update(dt: number, moving: boolean, speed?: number): void;
  setEmotion(e: Emotion): void;
  setTalking(talking: boolean): void;
  stopTalking(): void;
  wave(): void;
  lookAtPoint(point: THREE.Vector3 | null): void;
  faceTowards(target: THREE.Vector3, dt: number, rate?: number): void;
}
