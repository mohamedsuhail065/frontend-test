import style from "./Hero.module.css";
import heroImage from "../../assets/first_div.png";
import Navbar from "../Layout/Navbar";

const Hero = () => {
  return (
    <>
      <div className={style.hero}>
        <img src={heroImage} alt="Hero" className={style.heroImage} />
        <Navbar />
        <div className={style.heroContent}>
          <div className={style.heroWrapper}>
            <div className={style.heroLeft}>
              <h1 className={style.heroTitle}>
                BIG LIPS,
                <br />
                BIGGER ENERGY
              </h1>

              <p className={style.heroDescription}>
                Our famous lip liner lines, fills and plumps so you can cheat
                your way to an instant lip lift.
              </p>

              <button className={style.heroBtn}>SHOP PLUMP & FILL</button>
            </div>
          </div>
        </div>
      </div>
   
    </>
  );
};

export default Hero;
