const skills = [
  ["sk-ps", "Adobe Photoshop"],
  ["sk-ai", "Adobe Illustrator"],
  ["sk-lr", "Adobe Lightroom"],
  ["sk-capcut", "CapCut"],
  ["sk-canva", "Canva"],
];

export default function About() {
  return (
    <section className="s about" id="about">
      <div className="in">
        <div className="txt">
          <p className="hey">HELLO, I'M</p>
          <p className="name">
            Muhammad Amirul
            <br />
            Iqmal bin Zaini
          </p>
          <p>
            An undergraduate student at Universiti Teknologi MARA (UiTM) with hands-on experience in graphic design, multimedia production, and social media management. Proficient in Adobe Photoshop, Canva, and CapCut, with proven experience in content planning, event coverage, promotional campaigns, and creative team coordination. Seeking a creative or multimedia position where I can contribute my design capabilities, creativity, and collaborative skills.
          </p>
        </div>

        <div className="trio">
          <span className="A" aria-hidden="true">About me</span>
          <img className="lineup" src="/img/mirulsineup.png" alt="Muhammad Amirul Iqmal bin Zaini" />

          <div className="rib">
            <p className="sk">Software skill</p>
            <span className="bar-line" aria-hidden="true"></span>
            <div className="icons">
              {skills.map(([file, name]) => (
                <img key={file} src={`/img/${file}.webp`} alt={name} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}