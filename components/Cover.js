export default function Cover() {
  return (
    <section className="s cover" id="top">
      <div className="in">
        <div className="disc">
          <span>PHOTOGRAPHY</span>
          <span>VIDEOGRAPHY</span>
          <span>GRAPHIC DESIGN</span>
          <span>VIDEO EDITING</span>
        </div>

        <h1>Creative portfolio</h1>
        <p className="byline">BY MUHAMMAD AMIRUL IQMAL BIN ZAINI</p>

        <div className="three">
          <img className="pic" src="/img/flower.png" alt="Macro photo of a red flower" />
          <img className="pic" src="/img/asmak.png" alt="Mountain bike rider passing a flag" />
          <img className="pic" src="/img/ziyad.png" alt="KMDY Ziyad mountain bike challenge poster" />
        </div>
         
      </div>
    </section>
  );
}