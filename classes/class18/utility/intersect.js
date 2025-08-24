import Ball from "../classes/Ball.js";
import { Rect } from "../classes/Rect.js";

/**
 * @param {Ball} ball
 * @param {Rect} rect
 */
const ballRectIntersect = (ball, rect) => {
  /// get box closest point to sphere center by clamping

  const x = Math.max(rect.bounds.left, Math.min(ball.x, rect.bounds.right));

  const y = Math.max(rect.bounds.top, Math.min(ball.y, rect.bounds.bottom));

  // this is the same as isPointInsideSphere

  const distance = Math.sqrt(
    (x - ball.x) * (x - ball.x) + (y - ball.y) * (y - ball.y),
  );

  return distance < ball.radius;
};

/**
 * @param {Ball} ball1
 * @param {Ball} ball2
 */
const ballBallIntersect = (ball1, ball2) => {
  // we are using multiplications because it's faster than calling Math.pow
  const distance = Math.sqrt(
    (ball1.x - ball2.x) * (ball1.x - ball2.x) +
      (ball1.y - ball2.y) * (ball1.y - ball2.y),
  );

  return distance < ball1.radius + ball2.radius;
};

/**
 *
 * @param {Rect} rect1
 * @param {Rect} rect2
 * @returns
 */
const rectRectIntersect = (rect1, rect2) => {
  return (
    rect1.bounds.left <= rect2.bounds.right &&
    rect1.bounds.right >= rect2.bounds.left &&
    rect1.bounds.top <= rect2.bounds.bottom &&
    rect1.bounds.bottom >= rect2.bounds.top
  );
};

/**
 * @param {Ball | Rect} object1
 * @param {Ball | Rect} object2
 */
const intersect = (object1, object2) => {
  // handle other possibilities

  if (object1 instanceof Ball && object2 instanceof Rect) {
    return ballRectIntersect(object1, object2);
  } else if (object1 instanceof Rect && object2 instanceof Ball) {
    return ballRectIntersect(object2, object1);
  }
};

export default intersect;
