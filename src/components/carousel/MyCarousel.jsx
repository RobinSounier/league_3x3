import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { IMG_CAROUSEL_1, IMG_CAROUSEL_2, IMG_CAROUSEL_3, IMG_FOND } from '../../constants/AppConstants';

const slides = [IMG_CAROUSEL_1, IMG_CAROUSEL_2, IMG_CAROUSEL_3];

export default function MyCarousel() {
  return (
    <div className="w-[calc(100%)]">
      <Carousel showThumbs={false} showStatus={false} infiniteLoop={true}>
        {slides.map((img, i) => (
          <div key={i} className="h-[600px]">
            <img
              src={img}
              alt={`Slide ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
}