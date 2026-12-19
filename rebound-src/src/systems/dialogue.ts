import type { UI } from './ui';
import type { AudioEngine } from '../core/audio';
import { getLang, ls } from '../core/i18n';
import type { DChoice, DNode, SpeakerId } from '../story/types';
import { SPEAKERS } from '../story/types';
import { getNode } from '../story/dialogue';

export interface DialogueHooks {
  onLineStart?: (who: SpeakerId, emo: string | undefined, text: string) => void;
  onLineEnd?: () => void;
  onChoice?: (choice: DChoice) => void;
  onDialogEnd?: () => void;
  isVoiceEnabled: () => boolean;
}

export class DialogueSystem {
  active = false;
  private node: DNode | null = null;
  private lineIndex = 0;
  private onDone: (() => void) | null = null;
  private resolved: DNode | null = null;
  private waitingChoice = false;

  constructor(private ui: UI, private audio: AudioEngine, private hooks: DialogueHooks) {}

  get currentSpeaker(): SpeakerId | null {
    if (!this.active || !this.node) return null;
    const line = this.node.lines[this.lineIndex];
    return line ? line.who : null;
  }

  start(nodeId: string, onDone?: () => void) {
    const node = getNode(nodeId);
    if (!node) {
      console.warn('Missing dialogue node', nodeId);
      onDone?.();
      return;
    }
    this.node = node;
    this.onDone = onDone ?? null;
    this.active = true;
    this.lineIndex = 0;
    this.waitingChoice = false;
    this.ui.showDialogue();
    this.showLine();
  }

  private showLine() {
    if (!this.node) return;
    const line = this.node.lines[this.lineIndex];
    if (!line) { this.afterLines(); return; }
    const sp = SPEAKERS[line.who];
    const isNarr = line.who === 'narr';
    this.ui.showLine(
      isNarr ? '' : ls(sp.name),
      sp.plate,
      ls(line.text),
      undefined,
    );
    this.hooks.onLineStart?.(line.who, line.emo, ls(line.text));
    const lang = getLang();
    const voiceOn = this.hooks.isVoiceEnabled();
    if (voiceOn) {
      this.audio.stopVoice();
      if (line.vo && this.audio.hasClip(lang, line.vo)) {
        void this.audio.playClip(lang, line.vo);
      } else {
        this.audio.speak(ls(line.text), lang, { pitch: sp.pitch, rate: sp.rate });
      }
    }
  }

  /** Called on tap / E / Space. */
  advance() {
    if (!this.active || !this.node || this.waitingChoice) return;
    if (this.ui.isTyping()) {
      this.ui.finishTyping();
      return;
    }
    this.hooks.onLineEnd?.();
    this.audio.stopVoice();
    this.lineIndex++;
    if (this.lineIndex < this.node.lines.length) {
      this.showLine();
    } else {
      this.afterLines();
    }
  }

  private afterLines() {
    const node = this.node;
    if (!node) return;
    if (node.choices && node.choices.length) {
      this.waitingChoice = true;
      this.ui.showChoices(
        node.choices.map((c) => ({ label: ls(c.text) })),
        (index) => this.pickChoice(index),
      );
      return;
    }
    const next = node.next;
    if (next) {
      this.start(next, this.onDone ?? undefined);
      return;
    }
    this.finish();
  }

  private pickChoice(index: number) {
    const node = this.node;
    if (!node?.choices) return;
    const choice = node.choices[index];
    this.waitingChoice = false;
    this.hooks.onChoice?.(choice);
    if (choice.next) {
      this.start(choice.next, this.onDone ?? undefined);
    } else {
      this.finish();
    }
  }

  private finish() {
    this.active = false;
    this.node = null;
    this.ui.hideDialogue();
    this.audio.stopVoice();
    this.hooks.onLineEnd?.();
    this.hooks.onDialogEnd?.();
    const cb = this.onDone;
    this.onDone = null;
    cb?.();
  }

  stop() {
    if (!this.active) return;
    this.active = false;
    this.node = null;
    this.ui.hideDialogue();
    this.audio.stopVoice();
    this.onDone = null;
  }

  get nodeId() { return this.node?.id ?? this.resolved?.id ?? null; }
}
