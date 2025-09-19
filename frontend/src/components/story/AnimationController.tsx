// Removed store import to avoid proxy issues

/**
 * Animation controller
 * Responsible ONLY for managing the typing animation timing
 */
export class AnimationController {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private isRunning: boolean = false;
  private isCleanedUp: boolean = false;
  private currentIndex: number = 0;
  
  constructor(
    private charSpeed: number = 5,
    private wordSpeed: number = 120
  ) {}

  /**
   * Start animating from current position
   */
  start(
    getText: () => string,
    onProgress: (index: number) => void,
    onComplete: () => void,
    shouldPause?: (index: number) => boolean
  ) {
    if (this.isCleanedUp) {
      console.warn('AnimationController: Cannot start after cleanup');
      return;
    }
    
    this.stop();
    this.isRunning = true;
    this.currentIndex = 0;
    
    const animate = () => {
      // Check if animation was stopped or cleaned up
      if (!this.isRunning || this.isCleanedUp) {
        return;
      }
      
      try {
        const text = getText();
        
        if (this.currentIndex >= text.length) {
          this.isRunning = false;
          onComplete();
          return;
        }
        
        const nextIndex = this.currentIndex + 1;
        if (shouldPause) {
          if (shouldPause(nextIndex)) {
            this.pause();
            onProgress(this.currentIndex);
            return;
          }
        }
        
        this.currentIndex = nextIndex;
        onProgress(nextIndex);
        
        const char = text[this.currentIndex - 1];
        const delay = char === ' ' ? this.wordSpeed : this.charSpeed;
        
        if (this.isRunning) {
          this.timer = setTimeout(animate, delay);
        }
      } catch (error) {
        console.error("Animation error:", error);
        this.isRunning = false;
        this.stop();
      }
    };
    
    this.timer = setTimeout(animate, 100);
  }

  /**
   * Pause animation
   */
  pause() {
    this.isRunning = false;
    this.stop();
  }

  /**
   * Resume animation from current position
   */
  resume(
    getText: () => string,
    onProgress: (index: number) => void,
    onComplete: () => void,
    shouldPause?: (index: number) => boolean
  ) {
    if (this.isCleanedUp) {
      console.warn('AnimationController: Cannot resume after cleanup');
      return;
    }
    
    console.log('AnimationController.resume() called, currentIndex:', this.currentIndex);
    this.stop();
    this.isRunning = true;
    // Don't reset currentIndex - keep it at the current position
    
    const animate = () => {
      // Check if animation was stopped or cleaned up
      if (!this.isRunning || this.isCleanedUp) {
        return;
      }
      
      try {
        const text = getText();
        
        if (this.currentIndex >= text.length) {
          this.isRunning = false;
          onComplete();
          return;
        }
        
        const nextIndex = this.currentIndex + 1;
        if (shouldPause) {
          if (shouldPause(nextIndex)) {
            this.pause();
            onProgress(this.currentIndex);
            return;
          }
        }
        
        this.currentIndex = nextIndex;
        onProgress(nextIndex);
        
        const char = text[this.currentIndex - 1];
        const delay = char === ' ' ? this.wordSpeed : this.charSpeed;
        
        if (this.isRunning) {
          this.timer = setTimeout(animate, delay);
        }
      } catch (error) {
        console.error("Animation error:", error);
        this.isRunning = false;
        this.stop();
      }
    };
    
    this.timer = setTimeout(animate, 100);
  }

  /**
   * Stop and reset animation
   */
  stop() {
    this.isRunning = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  /**
   * Reset animation position
   */
  reset() {
    this.isRunning = false;
    this.currentIndex = 0;
    this.stop();
  }

  /**
   * Set animation position
   */
  setPosition(index: number) {
    this.currentIndex = index;
  }

  /**
   * Get current animation position
   */
  getPosition(): number {
    return this.currentIndex;
  }

  /**
   * Check if paused
   */
  isPausedState(): boolean {
    return !this.isRunning;
  }

  /**
   * Cleanup
   */
  cleanup() {
    this.isRunning = false;
    this.isCleanedUp = true;
    this.stop();
  }
}