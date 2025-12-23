import "./banner.css";

const Banner = () => {

  return (
    <section className="banner-main">
      <div className="container">
        <div className="banner-content">
            <h1 className="title">All-in-one Aesthetics solution</h1>
            <p className="disc">Faces helps you attract more clients, streamline bookings, manage consent forms, and purchase products to supercharge your business.</p>
            <button className="btn">Get Faces for Free</button>
            <div className="bottom-text">
                <p>✌️No credit card needed. Completely free!</p>
                <p>Start using Faces today and receive £50 to spend in the marketplace.</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
