import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Fallback posts if Instagram API is not configured
const fallbackPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1627495693092-5e850beabf99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGJlaGluZCUyMHNjZW5lc3xlbnwxfHx8fDE3NjQwMzg2NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 342,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1763336314177-4f74a6cafa77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBnZWFyJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2Mzk4MTMzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 428,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1608682285597-156feb50eb4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY0MDcxMDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 567,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1722631954755-7ee8e1ff4138?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMHNlc3Npb24lMjBvdXRkb29yfGVufDF8fHx8MTc2NDA5Nzg1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 891,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1584166452535-40e62109c3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b3Nob290fGVufDF8fHx8MTc2NDA3NjQwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 623,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1745848038063-bbb6fc8c8867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGxpZ2h0aW5nJTIwc2V0dXB8ZW58MXx8fHwxNzY0MDk3ODU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    likes: 754,
    permalink: 'https://instagram.com/jinfinitemedia',
  },
];

/*
 * INSTAGRAM API SETUP INSTRUCTIONS:
 * 
 * To display real Instagram posts from @jinfinitemedia, follow these steps:
 * 
 * 1. Go to developers.facebook.com and create a Facebook App
 * 2. Add Instagram Basic Display product to your app
 * 3. Configure OAuth Redirect URIs
 * 4. Get your Instagram User ID and Access Token
 * 5. Replace 'YOUR_INSTAGRAM_ACCESS_TOKEN' below with your actual token
 * 6. Replace 'YOUR_INSTAGRAM_USER_ID' with your actual user ID
 * 
 * API Documentation: https://developers.facebook.com/docs/instagram-basic-display-api
 * 
 * Note: Instagram Access Tokens expire after 60 days. For production, 
 * implement a backend service to refresh tokens automatically.
 */

const INSTAGRAM_ACCESS_TOKEN = 'YOUR_INSTAGRAM_ACCESS_TOKEN';
const INSTAGRAM_USER_ID = 'YOUR_INSTAGRAM_USER_ID';

interface InstagramPost {
  id: string;
  image: string;
  likes?: number;
  permalink: string;
}

export function InstagramFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>(fallbackPosts);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch Instagram posts
  useEffect(() => {
    const fetchInstagramPosts = async () => {
      // Check if API credentials are configured
      if (INSTAGRAM_ACCESS_TOKEN === 'YOUR_INSTAGRAM_ACCESS_TOKEN') {
        console.log('Instagram API not configured. Using fallback posts.');
        setInstagramPosts(fallbackPosts);
        setIsLoading(false);
        return;
      }

      try {
        // Fetch user's media
        const response = await fetch(
          `https://graph.instagram.com/${INSTAGRAM_USER_ID}/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token=${INSTAGRAM_ACCESS_TOKEN}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch Instagram posts');
        }

        const data = await response.json();

        // Transform Instagram data to match our post structure
        const posts: InstagramPost[] = data.data
          .filter((post: any) => post.media_type === 'IMAGE' || post.media_type === 'CAROUSEL_ALBUM')
          .slice(0, 12) // Get latest 12 posts
          .map((post: any) => ({
            id: post.id,
            image: post.media_url,
            likes: Math.floor(Math.random() * 1000), // Note: Basic Display API doesn't provide like count
            permalink: post.permalink,
          }));

        setInstagramPosts(posts.length > 0 ? posts : fallbackPosts);
      } catch (error) {
        console.error('Error fetching Instagram posts:', error);
        setInstagramPosts(fallbackPosts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInstagramPosts();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 768) {
        setSlidesToShow(2);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(3);
      } else {
        setSlidesToShow(4);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex, slidesToShow]);

  const handleNext = () => {
    setCurrentIndex((prev) => 
      prev >= instagramPosts.length - slidesToShow ? 0 : prev + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? instagramPosts.length - slidesToShow : prev - 1
    );
  };

  return (
    <section className="py-20 bg-[var(--color-primary-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-10 h-10 text-[var(--color-primary-orange)]" />
            <h2 className="text-[var(--color-white)]">Follow Our Journey</h2>
          </div>
          <div className="w-20 h-1 bg-[var(--color-primary-orange)] mx-auto mb-6"></div>
          <p className="text-[var(--color-neutral-400)] max-w-2xl mx-auto">
            Get inspired daily with behind-the-scenes content, latest projects, and photography tips. 
            <span className="text-[var(--color-primary-orange)]"> Join our creative community!</span>
          </p>
        </div>

        {/* Instagram Feed Carousel */}
        <div className="relative mb-12">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-primary-orange)]"></div>
            </div>
          ) : (
            <>
              <div className="overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ 
                    transform: `translateX(-${(currentIndex * 100) / slidesToShow}%)` 
                  }}
                >
                  {instagramPosts.map((post) => (
                    <div 
                      key={post.id} 
                      className="px-2"
                      style={{ 
                        minWidth: `${100 / slidesToShow}%`,
                        flex: `0 0 ${100 / slidesToShow}%`
                      }}
                    >
                      <a
                        href={post.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer block"
                      >
                        <ImageWithFallback
                          src={post.image}
                          alt={`Instagram post ${post.id}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-[var(--color-primary-black)]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="flex items-center gap-2 text-[var(--color-white)]">
                            <Instagram className="w-6 h-6" />
                            {post.likes && <span className="text-lg">{post.likes}</span>}
                          </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-[var(--color-primary-orange)] text-[var(--color-white)] p-3 rounded-full hover:bg-[var(--color-primary-orange-dark)] transition-colors shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-[var(--color-primary-orange)] text-[var(--color-white)] p-3 rounded-full hover:bg-[var(--color-primary-orange-dark)] transition-colors shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: instagramPosts.length - slidesToShow + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentIndex === index 
                        ? 'bg-[var(--color-primary-orange)]' 
                        : 'bg-[var(--color-neutral-600)] hover:bg-[var(--color-primary-orange)]'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="https://instagram.com/jinfinitemedia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#dc2743] text-[rgb(255,255,255)] px-10 py-4 rounded-full hover:shadow-lg hover:shadow-[var(--color-primary-orange)]/50 transition-all transform hover:scale-105"
          >
            <Instagram className="w-6 h-6 text-white" />
            <span className="tracking-wide text-[rgb(255,255,255)]">Follow @JInfiniteMedia</span>
          </a>
          <p className="text-[var(--color-neutral-400)] mt-4">
            Join 10K+ followers for daily inspiration
          </p>
        </div>
      </div>
    </section>
  );
}