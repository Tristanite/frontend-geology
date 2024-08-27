import Cards from '../../components/Cards/Cards'
import "./Home.css";

function Home() {
  return (
    <>
      <div className="home-items">
        <div>
          <h1>Mine Geology Division</h1>
        </div>
        <div className="org-chart">
          <Cards />
          <div>insert line here</div>
          <div className='second-row'>
            <div>
              <Cards />
            </div>
            <div>
              <Cards />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
