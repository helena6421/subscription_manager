import trainyrbrainImage from '../assets/trainyrbrain.png'
import ynquizImage from '../assets/ynquiz.png'
import finditquizImage from '../assets/finditquiz.png'
import moviequizonlineImage from '../assets/moviequizonline.png'
import findsuperstarImage from '../assets/findsuperstar.png'
import whatcountryImage from '../assets/whatcountry.png'
import sciencesmartImage from '../assets/sciencesmart.png'

type Meta = {
  image: string
  title: string
}

export const Meta: Record<string, Meta> = {
  trainyrbrain: {
    image: trainyrbrainImage,
    title: 'Test your world geography skills',
  },
  ynquiz: {
    image: ynquizImage,
    title:
      'Test your knowledge with our fun and challenging quiz game! Compete, learn, and improve with a wide range of topics.',
  },
  finditquiz: {
    image: finditquizImage,
    title: 'Guess the song from short clips',
  },
  moviequizonline: {
    image: moviequizonlineImage,
    title: 'Identify films from iconic scenes',
  },
  findsuperstar: {
    image: findsuperstarImage,
    title: 'Challenge your historical knowledge',
  },
  whatcountry: {
    image: whatcountryImage,
    title: 'Answer questions on various sports',
  },
  sciencesmart: {
    image: sciencesmartImage,
    title: 'Prove your science smarts',
  },
}
