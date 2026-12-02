/**
 * =============================================================================
 * CENTRALISED SINGLE-ACTIVE-VIDEO PLAYBACK CONTROLLER — Designmela Studio
 * =============================================================================
 * Ensures:
 * 1. Only ONE video plays at any point across the entire page.
 * 2. Muted autoplay starts at >= 60% viewport visibility and pauses below 30%
 *    visibility (hysteresis prevents play/pause flicker at scroll boundaries).
 * 3. Manual playback pauses all other active/autoplay videos immediately.
 * 4. Background videos pause on browser tab hide or modal/lightbox takeover,
 *    and resume eligible playback cleanly when focus returns.
 * 5. Prefers-reduced-motion disables automatic playback gracefully.
 * =============================================================================
 */

export interface ManagedVideoEntry {
  id: string;
  el: HTMLVideoElement;
  allowAutoplay: boolean;
  ratio: number;
  manualPlaying: boolean;
}

class VideoPlaybackController {
  private entries = new Map<string, ManagedVideoEntry>();
  private activeId: string | null = null;
  private modalOpen = false;
  private listenersAttached = false;

  private ensureGlobalListeners() {
    if (this.listenersAttached || typeof document === "undefined") return;
    this.listenersAttached = true;

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.pauseAll();
      } else {
        this.reconcile();
      }
    });
  }

  private prefersReducedMotion(): boolean {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  private pauseEntry(entry: ManagedVideoEntry) {
    entry.manualPlaying = false;
    if (!entry.el.paused) {
      entry.el.pause();
    }
  }

  pauseAll(exceptId?: string) {
    for (const [id, entry] of this.entries.entries()) {
      if (id === exceptId) continue;
      this.pauseEntry(entry);
    }
    if (!exceptId) {
      this.activeId = null;
    }
  }

  setModalOpen(isOpen: boolean) {
    this.modalOpen = isOpen;
    if (isOpen) {
      this.pauseAll();
    } else {
      this.reconcile();
    }
  }

  register(id: string, el: HTMLVideoElement, allowAutoplay: boolean) {
    this.ensureGlobalListeners();
    this.entries.set(id, {
      id,
      el,
      allowAutoplay,
      ratio: 0,
      manualPlaying: false,
    });
  }

  unregister(id: string) {
    const entry = this.entries.get(id);
    if (entry) {
      this.pauseEntry(entry);
      this.entries.delete(id);
    }
    if (this.activeId === id) {
      this.activeId = null;
      this.reconcile();
    }
  }

  reportVisibility(id: string, ratio: number) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.ratio = ratio;

    // Pause manually triggered or autoplay video once scrolled offscreen (< 30%)
    if (this.activeId === id && ratio < 0.3) {
      this.pauseEntry(entry);
      this.activeId = null;
    }

    this.reconcile();
  }

  notifyManualPlay(id: string) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.manualPlaying = true;
    this.activeId = id;
    this.pauseAll(id);
  }

  notifyPaused(id: string) {
    const entry = this.entries.get(id);
    if (entry) {
      entry.manualPlaying = false;
    }
    if (this.activeId === id) {
      this.activeId = null;
      this.reconcile();
    }
  }

  private reconcile() {
    if (typeof document === "undefined") return;
    if (document.hidden || this.modalOpen) return;

    // If a video was explicitly started by the user and remains sufficiently visible, keep it exclusively
    if (this.activeId) {
      const current = this.entries.get(this.activeId);
      if (current && current.manualPlaying && current.ratio >= 0.25) {
        return;
      }
    }

    if (this.prefersReducedMotion()) return;

    // Choose single highest-visibility autoplay candidate (enter threshold >= 0.60, or maintain active >= 0.30)
    let best: ManagedVideoEntry | null = null;
    for (const entry of this.entries.values()) {
      if (!entry.allowAutoplay) continue;
      const minThreshold = entry.id === this.activeId ? 0.3 : 0.6;
      if (entry.ratio < minThreshold) continue;
      if (!best || entry.ratio > best.ratio) {
        best = entry;
      }
    }

    if (!best) {
      this.pauseAll();
      return;
    }

    if (this.activeId && this.activeId !== best.id) {
      const prev = this.entries.get(this.activeId);
      if (prev) this.pauseEntry(prev);
    }

    this.activeId = best.id;
    best.el.muted = true;
    if (best.el.paused) {
      best.el.play().catch(() => {
        // Browsers may block autoplay; poster frame stays visible cleanly without unhandled errors
      });
    }
  }
}

export const videoPlaybackController = new VideoPlaybackController();
