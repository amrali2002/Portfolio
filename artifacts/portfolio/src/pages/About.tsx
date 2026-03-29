import { dataabout, worktimeline, skills, services } from "../content_option";

export default function About() {
  return (
    <div className="About-header">
      <div className="container">
        <div className="row mb-5 mt-3 pt-md-3">
          <div className="col-lg-8">
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4" />
          </div>
        </div>

        <div className="row sec_sp">
          <div className="col-lg-5">
            <h3 className="color_sec py-4">{dataabout.title}</h3>
          </div>
          <div className="col-lg-7" style={{ display: "flex", alignItems: "center" }}>
            <div>
              <p>{dataabout.aboutme}</p>
            </div>
          </div>
        </div>

        <div className="row sec_sp">
          <div className="col-lg-5">
            <h3 className="color_sec py-4">Work Timeline</h3>
          </div>
          <div className="col-lg-7">
            <table className="table">
              <tbody>
                {worktimeline.map((data, i) => (
                  <tr key={i}>
                    <th scope="row">{data.jobtitle}</th>
                    <td>{data.where}</td>
                    <td>{data.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="row sec_sp">
          <div className="col-lg-5">
            <h3 className="color_sec py-4">Skills</h3>
          </div>
          <div className="col-lg-7">
            {skills.map((data, i) => (
              <div key={i}>
                <h3 className="progress-title">{data.name}</h3>
                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${data.value}%` }}
                    role="progressbar"
                  >
                    <div className="progress-value">{data.value}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="row sec_sp">
          <div className="col-lg-5">
            <h3 className="color_sec py-4">Services</h3>
          </div>
          <div className="col-lg-7">
            {services.map((data, i) => (
              <div key={i} style={{ marginBottom: "1.5rem" }}>
                <h5 className="service__title">{data.title}</h5>
                <p>{data.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
