/**
 * Where the frame of the world of a journey may stand (D-1595), in the pixels of the drawing, whose
 * point 0,0 is the middle of the tile of the camp. The world is no rectangle and may fall into parts far
 * from each other, since a character that wanders reveals nothing. So the frame goes along stops: the
 * middles of the drawn tiles and, where two parts lie apart, points on the straight line between them.
 * Pure, no DOM.
 */

/** A point of the drawing; the place of the frame is the point in its middle. */
export type Point = { x: number; y: number };

/** How far the middle of the frame may go without a change of the stops. */
export type Reach = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

/**
 * The longest way between two stops in a row. It is shorter than half of the smallest frame the
 * stylesheet gives, so from each stop the next one lies within reach.
 */
const STOP_GAP = 72;

/** The points between `from` and `to`, none where they lie within `STOP_GAP`. */
function between(from: Point, to: Point): Point[] {
  const parts = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / STOP_GAP);
  return Array.from({ length: Math.max(0, parts - 1) }, (_, i) => ({
    x: from.x + ((to.x - from.x) * (i + 1)) / parts,
    y: from.y + ((to.y - from.y) * (i + 1)) / parts,
  }));
}

/**
 * The points that join `places` where they lie apart: the shortest tree over them, by Prim's method,
 * which takes each time the place nearest to those joined.
 */
export function joiningPoints(places: readonly Point[]): Point[] {
  const joining: Point[] = [];
  const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
  let apart = places.slice(1).map((place) => ({
    place,
    nearest: places[0],
    way: distance(place, places[0]),
  }));
  while (apart.length > 0) {
    const next = apart.reduce((best, each) =>
      each.way < best.way ? each : best,
    );
    joining.push(...between(next.nearest, next.place));
    apart = apart.filter((each) => each !== next);
    for (const each of apart) {
      const way = distance(each.place, next.place);
      if (way < each.way) Object.assign(each, { nearest: next.place, way });
    }
  }
  return joining;
}

/**
 * The place nearest to `at` from which a frame of the size `half` to each side still holds one of
 * `points`; `at` itself where it does.
 */
export function held(points: readonly Point[], at: Point, half: Point): Point {
  const within = (value: number, middle: number, room: number) =>
    Math.min(Math.max(value, middle - room), middle + room);
  let nearest = at;
  let shortest = Infinity;
  for (const point of points) {
    const place = {
      x: within(at.x, point.x, half.x),
      y: within(at.y, point.y, half.y),
    };
    const way = Math.hypot(place.x - at.x, place.y - at.y);
    if (way < shortest) [nearest, shortest] = [place, way];
    if (way === 0) break;
  }
  return nearest;
}

/**
 * How far a frame at `at` may go each way: up and down to the last stop of those it holds or passes on
 * the way, and the same to the sides. Past it there is nothing left to show, so the scroll ends there
 * and a finger scrolls the page. `shown` is the place whose tiles the frame shows, which between two
 * parts of the world is another one than `at`: the tiles the player sees are within reach too.
 */
export function reachFrom(
  stops: readonly Point[],
  at: Point,
  shown: Point,
  half: Point,
): Reach {
  const reach = { left: at.x, right: at.x, top: at.y, bottom: at.y };
  const along = (value: number, axis: "x" | "y") =>
    [at, shown].some((place) => Math.abs(value - place[axis]) <= half[axis]);
  for (const { x, y } of stops) {
    if (along(y, "y")) {
      reach.left = Math.min(reach.left, x);
      reach.right = Math.max(reach.right, x);
    }
    if (along(x, "x")) {
      reach.top = Math.min(reach.top, y);
      reach.bottom = Math.max(reach.bottom, y);
    }
  }
  // Whole pixels, as a browser keeps the place of a scroll.
  return {
    left: Math.floor(reach.left),
    right: Math.ceil(reach.right),
    top: Math.floor(reach.top),
    bottom: Math.ceil(reach.bottom),
  };
}
