export default function Education() {
  return (
    <section className="s edu" id="education">
      <div className="in">
        <h2 className="big">
          Edu
          <br />
          cat
          <br />
          ion
        </h2>

        <div className="boxes">
          <div className="eb">
            <div>
              MARA University of Technology (UiTM), Jasin, Melaka
              <br />
              October 2023 – Present
            </div>
            <div>
              <span>Bachelor's in Computer Science (Hons.)</span>
              <br />
              <span>Dean List (Semester 1)</span>
            </div>
          </div>

          <div className="eb">
            <div>
              Johor Matriculation College
              <br />
              Tangkak, Johor
              <br />
              July 2022 – May 2023
            </div>
            <div>
              <span>Module 3 Computer Science</span>
              <br />
              <span>CGPA: 3.88</span>
            </div>
          </div>

          <img className="pic group" src="/img/edu.png" alt="Amirul with his classmates" />
        </div>
      </div>
    </section>
  );
}