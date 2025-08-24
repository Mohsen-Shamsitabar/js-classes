import clamp from "../utility/clamp.js";
import { Rect, RectProps } from "./Rect.js";

class PlayerProps extends RectProps {
  /**
   * @type {DOMRect}
   */
  canvasContainerBounds;
}

class Player extends Rect {
  #PLAYER_SPEED = 30;

  /**
   * @type {DOMRect}
   */
  canvasContainerBounds;

  //=== == == == ===//

  /**
   * @param {PlayerProps} options
   */
  constructor(options) {
    const { canvasContainerBounds, ...rectProps } = options;

    super(rectProps);

    this.canvasContainerBounds = canvasContainerBounds;

    this.#initControls();
  }

  #initControls() {
    const PLAYER_KEYS = {
      RIGHT: "d",
      LEFT: "a",
    };

    /**
     * @param {KeyboardEvent} event
     */
    const handleKeyPress = event => {
      const { key } = event;

      switch (key) {
        case PLAYER_KEYS.LEFT: {
          this.#moveLeft();

          return;
        }
        case PLAYER_KEYS.RIGHT: {
          this.#moveRight();

          return;
        }
        default: {
          return;
        }
      }
    };

    document.addEventListener("keypress", handleKeyPress);
  }

  #moveLeft() {
    this.x = clamp(
      0,
      this.canvasContainerBounds.width,
      this.x - this.#PLAYER_SPEED,
    );

    super.updateBounds();
  }

  #moveRight() {
    this.x = clamp(
      0,
      this.canvasContainerBounds.width - this.width,
      this.x + this.#PLAYER_SPEED,
    );

    super.updateBounds();
  }
}

export default Player;
