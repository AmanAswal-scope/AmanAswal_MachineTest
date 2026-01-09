import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import PromoCard from "../components/PromoCard";
import Footer from "../components/Footer";
import promo1 from "../assets/images/promo1.png";
import promo2 from "../assets/images/promo2.png";
import CtaCards from "../components/CtaCards";
import SocialMediaBar from "../components/SocialMediaBar";
import GameCard from "../components/GameCard";
import game1 from "../assets/images/game1.png";
import game2 from "../assets/images/game2.png";
import game3 from "../assets/images/game3.png";
import game4 from "../assets/images/game4.png";
import game5 from "../assets/images/game5.png";
import game6 from "../assets/images/game6.png";
import game7 from "../assets/images/game7.png";
import game8 from "../assets/images/game8.png";
import game9 from "../assets/images/game9.png";
import game10 from "../assets/images/game10.png";
import OffMarketBanner from "../components/OffMarketBanner";
import WelcomeMarquee from "../components/WelcomeMarquee";






function Home() {
  return (
    <>
      <Header />
      <HeroSection />
<WelcomeMarquee />
      {/* Promo Section */}
    <div className="container py-5">
  <div className="row g-4">
    <div className="col-md-6">
      <PromoCard
       bgImage={promo2}
        title="Refer Your Friend"
        description="Refer your friend and earn rewards."
        button="Refer Now"
       
      />
    </div>

    <div className="col-md-6">
      <PromoCard
        title="Follow the Excitement"
        description="Follow the excitement, win more rewards."
        button="Follow Now"
        bgImage={promo1}
      />
    </div>
  </div>
</div>

<OffMarketBanner />
      {/* Popular Games Section */}
      <div className="container py-5">
  <h4 className="text-white mb-4 text-center">
    Popular Games
  </h4>
 <div className="games-grid">
    <GameCard title="Hit The Route" image={game1} />
    <GameCard title="Lucky Dama Huerta" image={game2} />
    <GameCard title="Lucky Dama Huerta" image={game3} />
    <GameCard title="Lucky Blue" image={game4} />
    <GameCard title="Luck & Magic" image={game5} />
    <GameCard title="Hit The Route" image={game6} />
    <GameCard title="Lucky Dama Huerta" image={game7} />
    <GameCard title="Lucky Dama Huerta" image={game8} />
    <GameCard title="Lucky Blue" image={game9} />
    <GameCard title="Luck & Magic" image={game10} />
    {/* add more */}
  </div>
      </div>
      <CtaCards />
<SocialMediaBar />
<Footer />

    </>
  );
}

export default Home;
