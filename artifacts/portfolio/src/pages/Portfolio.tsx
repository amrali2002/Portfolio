import { dataportfolio } from "../content_option";

export default function Portfolio() {
  return (
    <div className="About-header">
      <div className="container">
        <div className="row mb-5 mt-3 pt-md-3">
          <div className="col-lg-8">
            <h1 className="display-4 mb-4">Portfolio</h1>
            <hr className="t_border my-4" />
          </div>
        </div>
        <div className="mb-5 po_items_ho">
          {dataportfolio.map((data, i) => (
            <div key={i} className="po_item">
              <img src={data.img} alt={data.description} loading="lazy" />
              <div className="content">
                <p>{data.description}</p>
                <a href={data.link}>view project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
