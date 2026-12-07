import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';
import { assetUrl } from '../services/api';
import { setSeoMeta } from '../utils/seo';
import { catHref, prodHref } from '../utils/links';

// Old PHP homepage title/description/keywords (also in index.html); the API sends the same.
const HOME_SEO = {
  "title": "Camden cycle shop London | Used, New bicycle | Second hand bicycles, Electric bikes - Camden cycle shop London | Used, New bicycle | Second hand ..",
  "description": "The company has a strong commitment to hard work and provides Top quality new and second-hand bicycles including Racing, Hybrid, Mountain, Folding and electric bicycles in London, and its spare parts. Camden Cycles has set up its green bicycle shops and service center in London. - Camden Cycles Trusted Name in World of Bicycle Repair and Service\r\nThe company has a strong commitment to hard work and provides Top quality new and second-hand bicycles including, Hybrid, Mountain, electric bicycles spare parts and service center in London.",
  "keywords": "New Bicycle, Hybrid Bicycles, MTB Bikes Electric Bikes, Electric Cycles, second hand bicycles,  second hand bicycles in UK, second hand bikes for sale, second hand bike shop, cheap second-hand bikes London, second hand bikes east London, Camden bicycles, new bike, new cycles, new bicycles, hybrid bike, Buy cycle with cycle scheme, cycles UK, cycle store, cycle scheme retailers, cycle solutions, cycles for kids, cycles for women, cycles for sale UK, cycles for all, hybrid bikes for men, hybrid bikes for women, hybrid bikes for sale, hybrid bikes UK, hybrid bike, hybrid bike for women, ,cycle shop, bike shop, cycle scheme bike shop, Camden cycle, second-hand bicycle, second hand bicycle in London, touring bicycle in UK, touring bikes in London, cheap bicycle in London, cheap second hand touring bicycle,bikes shop\r\nbike shop near me\r\ncycle shops near me\r\nbikes repair near me\r\nbikes sale\r\ncycle shop\r\nbicycle shops near me\r\nbicycles stores\r\nbikes mens\r\nladies bikes\r\nrepair bikes\r\nsecondhand bikes\r\nbicycles shop\r\nsale road bikes\r\nbike store\r\nbicycle repairing shop\r\nbikes touring\r\nbicycle services near me\r\nbuy bike\r\ncheap bike\r\nbikes shops london\r\ncycling repairs near me\r\nservice bikes\r\nbicycles repair shop near me\r\nbikes repair shop near me\r\ncycle stores\r\ncycling exchange\r\nbikes london\r\nsecond hand bikes for sale near me\r\ncheap bikes for sale\r\nbicycles repair near me\r\nbicycle near me for sale\r\nmens bike for sale\r\nbikes stores near me\r\ncycles london\r\nused bike on sale\r\nbike online shop uk\r\ncycle store\r\nladies bike for sale\r\nbike shop oxford\r\ncycling repair shop near me\r\nsecond hand bike london\r\nbike shop in uk\r\nsecond hand road bikes\r\nbikes for sale in the uk\r\nbikes shop online\r\nmountain bike second hand\r\nmountain bike shops near me\r\nbike shops near my location\r\nsecondhand bike shops\r\ncycles repair\r\nroad bike uk\r\nbicycles repair\r\nbikes near me\r\ncycle shop london\r\nsecond hand bikes for sale\r\nbicycle second hand\r\nbikes store\r\nmountain bike sales uk\r\nmountain bike sale near me\r\ncyclist store near me\r\nsecond hand bike shop near me\r\ncycles for sale\r\nuk touring bikes\r\nbuy bicycles\r\ntouring bikes best\r\nbike shops local\r\nbicycle services\r\nbike fix near me\r\nbicycle for sale near me\r\nbikes station\r\nbicycle mechanics near me\r\nladies cheap bikes\r\ncycle centre\r\ncamden cycle\r\nbike for sale london\r\nbicycle shops in london\r\nused bicycle for sale\r\nmountain bikes shop\r\ntouring cycle\r\nbikes to sell\r\nmtb shops near me\r\nbike exchange uk\r\nnear bike shop\r\nbicycles london\r\nsecond hand road bike for sale\r\nsecond hand mountain bike for sale\r\ntouring bicycle\r\nbicycles cheap\r\ndiscounted bikes uk\r\ncycling shop online\r\nroad bikes for sale uk\r\nused road bike\r\nbuy a bike online\r\nroad bikes for sale used\r\ncheap bikes mens\r\nbike brands uk"
};

export default function HomePage() {
  const { homeData } = useStore();
  const homeSeo = homeData?.seo || HOME_SEO;
  useEffect(() => {
    setSeoMeta({ ...homeSeo, canonicalPath: '/' });
  }, [homeSeo]);
  const ourBikes = homeData?.ourBikes || [];
  const accessories = homeData?.accessories || [];
  const specialOffers = homeData?.specialOffers || [];

  return (
    <Layout>
      {/* Our Bikes - Title at TOP, Image below (exact Camden PHP order) */}
      <div className="ec-section-heading" style={{ marginTop: 0 }}>
        <span>Our Bikes</span>
        <Link to="/new-cycles/cat_45.php">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-3">
        {ourBikes.map((cat) => (
          <Link key={cat._id} to={catHref(cat)} className="ec-cat-card">
            <span style={{ marginTop: 0, marginBottom: 8 }}>{cat.name}</span>
            <img
              src={assetUrl(cat.image)}
              alt={cat.name}
              onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
            />
          </Link>
        ))}
      </div>

      {/* Accessories - Title at TOP, Image below (exact match) */}
      <div className="ec-section-heading">
        <span>Accessories</span>
        <Link to="/accessories/cat_108.php">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-4">
        {accessories.map((cat) => (
          <Link key={cat._id} to={catHref(cat)} className="ec-cat-card">
            <span style={{ marginTop: 0, marginBottom: 8 }}>{cat.name}</span>
            <img
              src={assetUrl(cat.image)}
              alt={cat.name}
              onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
            />
          </Link>
        ))}
      </div>

      {/* Special Offers */}
      <div className="ec-section-heading">
        <span>Special Offers</span>
        <Link to="/search?special=true">&gt; View All Products</Link>
      </div>
      <div className="ec-grid-4">
        {specialOffers.map((prod) => {
          const hasSale = prod.salePrice > 0 && prod.salePrice < prod.price;
          const displayPrice = hasSale ? prod.salePrice : prod.price;
          return (
            <div key={prod._id} className="ec-prod-card">
              <Link to={prodHref(prod)}>
                <div className="ec-prod-title">{prod.name}</div>
                <img
                  src={assetUrl(prod.image)}
                  alt={prod.name}
                  onError={(e) => { e.currentTarget.src = '/styleImages/catnophoto.gif'; }}
                />
              </Link>
              <div className="ec-prod-price">
                {hasSale ? (
                  <>
                    <span style={{ textDecoration: 'line-through', color: '#da9234', marginRight: 6 }}>
                      £{Number(prod.price).toFixed(2)}
                    </span>
                    <span>£{Number(prod.salePrice).toFixed(2)}</span>
                  </>
                ) : (
                  displayPrice > 0 ? `£${Number(displayPrice).toFixed(2)}` : ''
                )}
              </div>
              <Link to={prodHref(prod)} className="ec-btn-details">
                Details
              </Link>
            </div>
          );
        })}
      </div>

      {/* Welcome Section at bottom matching exact live camdencycles.co.uk */}
      <section className="ec-welcome" style={{ marginTop: 18 }}>
        <h1>Welcome To Camden Cycles</h1>
        <div className="ec-welcome-body">
          <div className="ec-welcome-text">
            <p>
              Camden Cycles A trusted Name in the world of bicycle repair and service. Camden Cycles provides fine
              quality cycles to buyers and they are well-known for their services long-lasting in this field. We have
              different types of bicycles in stock including Raleigh, Roux, Forme, Squish, Ridgeback, Viking, Falcon,
              Tern, Cuda, Claudbutler, Specialized, Dawes, and many more. Our one of the best product is Roux HB 1.0
              Hybrid Suitable for both Gents and Ladies. We also offers a long queue of accessories including lights,
              car racks, helmets, multi-tool, masks, grips, pumps, bells/horns, baskets, pannier bags, locks, Gloves,
              Kid seats, and mudguards.
            </p>
            <p>
              <strong>Commitment to Hard Work:</strong> Camden Cycles has a strong commitment to hard work and provides
              Top quality new and second-hand bicycles, cheap second-hand bikes in London, and its spare parts. Camden
              Cycles has set up its green bicycle shops and service centre&apos;s in London. Camden cycles has committed
              and professional sound technical staff, we can provide you high-quality service and repair to your bicycles.
              We aim to save the resources and keep this world green by providing a high quality of reconditioned cycles
              and the professional repair and services.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
