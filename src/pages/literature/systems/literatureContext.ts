import { createContext, useContext } from "react";
import type { LetterPhysics } from "./letterPhysics.ts";

/**
 * Shared state for one visit to the Literature page.
 * - physics:  the letter world (set by PhysicsLetterSystem, gone after leaving)
 * - dragging: true while a fragment is being dragged, so nothing scatters meanwhile
 */
export class LiteratureRuntime {
  private physicsWorld: LetterPhysics | null = null;
  private isDragging = false;
  private isArmed = false;

  get physics(): LetterPhysics | null {
    return this.physicsWorld;
  }

  get dragging(): boolean {
    return this.isDragging;
  }

  /**
   * False until the visitor really moves the pointer (or touches the screen) on
   * this page. Content appearing under a resting cursor must not scatter, so a
   * returning visitor always sees the text whole first.
   */
  get armed(): boolean {
    return this.isArmed;
  }

  arm(): void {
    this.isArmed = true;
  }

  attachPhysics(physics: LetterPhysics | null): void {
    this.physicsWorld = physics;
  }

  setDragging(dragging: boolean): void {
    this.isDragging = dragging;
  }
}

export const LiteratureContext = createContext<LiteratureRuntime | null>(null);

export function useLiteratureRuntime(): LiteratureRuntime {
  const runtime = useContext(LiteratureContext);
  if (!runtime) throw new Error("useLiteratureRuntime must be used inside LiteraturePage");
  return runtime;
}
