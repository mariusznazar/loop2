/**
 * The drawing of the loop in the window „Jak myśli {imię}” before the steps of the first map run (D-482): three
 * boxes one under the other with an arrow between each pair, the third one in `running` for the action that
 * is carried out to the end, and under them the line that says the loop begins again. The words are the four lines
 * of the game's data (`HINTS.firstRunWindow.loop`), written as they stand, with their own numbers. The drawing is no
 * control: it takes no click and no key. Its look stands in `tutorial.css`. Nothing runs when the module is imported.
 */
export function TutorialLoop({
  lines,
}: {
  lines: readonly [string, string, string, string];
}) {
  const [first, second, third, again] = lines;
  return (
    <div className="tutorial-loop">
      <ul className="tutorial-loop-steps">
        {[first, second, third].map((line) => (
          <li key={line} className="tutorial-loop-step">
            <span className="tutorial-loop-box">{line}</span>
          </li>
        ))}
      </ul>
      <p className="tutorial-loop-again">{again}</p>
    </div>
  );
}
