import './Cards.css'

function Card() {
  return (
    <>
      <div className="card-item">
        <div className="section-name">
          <p>Geology Division</p>
        </div>
        <div className="section-items">
          <div className='img-div'>
            <img src="" alt="" />
          </div>
          <div>
            <p className="employee">LO Delos Reyes</p>
            <p className='position'>Chief Mine Geologist</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
