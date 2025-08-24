import { Rect, RectProps } from "./Rect.js";

class BlickProps extends RectProps {}

class Blick extends Rect {
  /**
   * @param {BlickProps} options
   */
  constructor(options) {
    super(options);
  }
}

export default Blick;
