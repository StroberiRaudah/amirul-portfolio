import { chapters } from "../lib/data";

export default function Involvement() {
  return (
    <section className="s ov" id="involvement">
      <div className="in">
        <h2>
          Creative
          <br />
          involvement
        </h2>

        <div className="cards">
          {chapters.map((c, i) => (
            <a key={c.id} href={`#${c.id}`}>
              <b>{i + 1}</b>
              {c.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}