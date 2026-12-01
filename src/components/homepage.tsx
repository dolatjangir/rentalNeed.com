import BrowseByPropertyType from "./homePageSections/BrowseByPropertyType";
import ExploreJaipurByLocality from "./homePageSections/ExploreJaipurByLocality";
import FeaturedRentals from "./homePageSections/FeaturedRentals";
import RentalHero from "./homePageSections/hero";
import PropertyOwnerBanner from "./homePageSections/PropertyOwnerBanner";
import RentalQuestions from "./homePageSections/RentalQuestions";


export default function HomePage() {
  return (
    <main>
      <RentalHero />
      <BrowseByPropertyType/>
      <FeaturedRentals/>
      <ExploreJaipurByLocality/>
      <PropertyOwnerBanner/>
      <RentalQuestions/>
    </main>
  );
}