import review from "../../assets/review.png";
import star from "../../assets/star.png";
import trustpilot from "../../assets/trustpilot-logo.svg";
import reviewmain from "../../assets/review-img-main.png";
import "./review.css";

const Review = () => {

    return (
        <section className="review-main">
            <div className="container">
                <div className="review-inner">
                    <div className="review-content">
                        <h2 className="title">Join 1137+ professionals managing their business with Faces. </h2>
                        <div className="review-main">
                            <img src={review} alt="review" className="review-user" />
                            <img src={star} alt="star" className="star-icon" />
                            <div className="review-count-main">
                                <span className="review-count">4.8</span>
                                <span className="review-text">“Excellent”</span>
                            </div>
                        </div>
                        <div className="trustpilot-main">
                            <p className="text">854 customer reviews on their experiences on</p>
                            <img src={trustpilot} alt="trustpilot" className="trustpilot-img" />
                        </div>
                    </div>
                    <div className="review-image">
                        <img src={reviewmain} alt="reviewmain" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Review;
