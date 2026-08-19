import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_HANDLE = "@ranbhumihisar4692";

const YouTube = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

const fetchVideos = async () => {
  try {
    setError(null);

    // ==========================================
    // 1. Get channel + uploads playlist
    // ==========================================

    const channelUrl = new URL(
      "https://www.googleapis.com/youtube/v3/channels"
    );

    channelUrl.searchParams.set("part", "contentDetails");
    channelUrl.searchParams.set("forHandle", CHANNEL_HANDLE);
    channelUrl.searchParams.set("key", API_KEY);

    const channelResponse = await fetch(channelUrl);

    if (!channelResponse.ok) {
      throw new Error("Failed to fetch YouTube channel");
    }

    const channelData = await channelResponse.json();

    const uploadsPlaylistId =
      channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

    if (!uploadsPlaylistId) {
      throw new Error("Uploads playlist not found");
    }

    // ==========================================
    // 2. Get ALL uploads using pagination
    // ==========================================

    let allItems = [];
    let nextPageToken = "";

    do {
      const playlistUrl = new URL(
        "https://www.googleapis.com/youtube/v3/playlistItems"
      );

      playlistUrl.searchParams.set("part", "snippet,contentDetails");
      playlistUrl.searchParams.set("playlistId", uploadsPlaylistId);
      playlistUrl.searchParams.set("maxResults", "50");
      playlistUrl.searchParams.set("key", API_KEY);

      if (nextPageToken) {
        playlistUrl.searchParams.set("pageToken", nextPageToken);
      }

      const playlistResponse = await fetch(playlistUrl);

      if (!playlistResponse.ok) {
        throw new Error("Failed to fetch YouTube uploads");
      }

      const playlistData = await playlistResponse.json();

      allItems.push(...(playlistData.items || []));

      nextPageToken = playlistData.nextPageToken || "";
    } while (nextPageToken);

    // ==========================================
    // 3. Get video IDs
    // ==========================================

    const videoIds = allItems
      .map((item) => item.contentDetails?.videoId)
      .filter(Boolean);

    if (!videoIds.length) {
      setVideos([]);
      return;
    }

    // ==========================================
    // 4. Get video details
    // ==========================================

    const videoDetails = [];

    // YouTube allows max 50 IDs per request
    for (let i = 0; i < videoIds.length; i += 50) {
      const batch = videoIds.slice(i, i + 50);

      const videosUrl = new URL(
        "https://www.googleapis.com/youtube/v3/videos"
      );

      videosUrl.searchParams.set(
        "part",
        "contentDetails,snippet"
      );

      videosUrl.searchParams.set("id", batch.join(","));
      videosUrl.searchParams.set("key", API_KEY);

      const videosResponse = await fetch(videosUrl);

      if (!videosResponse.ok) {
        throw new Error("Failed to fetch video details");
      }

      const videosData = await videosResponse.json();

      videoDetails.push(...(videosData.items || []));
    }

    // ==========================================
    // 5. Convert duration
    // ==========================================

    const parseDuration = (duration) => {
      const match = duration.match(
        /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
      );

      if (!match) return 0;

      const hours = Number(match[1] || 0);
      const minutes = Number(match[2] || 0);
      const seconds = Number(match[3] || 0);

      return hours * 3600 + minutes * 60 + seconds;
    };

    // ==========================================
    // 6. Keep long videos
    // ==========================================

    const longVideos = videoDetails
      .filter((video) => {
        const duration = parseDuration(
          video.contentDetails.duration
        );

        return duration > 180;
      })
      .map((video) => ({
        id: video.id,
        videoId: video.id,
        title: video.snippet.title,
        description: video.snippet.description,

        thumbnail:
          video.snippet.thumbnails?.maxres?.url ||
          video.snippet.thumbnails?.high?.url ||
          video.snippet.thumbnails?.medium?.url ||
          video.snippet.thumbnails?.default?.url,

        publishedAt: video.snippet.publishedAt,
      }));

    setVideos(longVideos);

  } catch (error) {
    console.error("YouTube error:", error);

    setError("Unable to load YouTube videos");
  } finally {
    setLoading(false);
  }
};

  // ==========================================
  // Initial fetch + automatic refresh
  // ==========================================

  useEffect(() => {
    fetchVideos();

    // Check for new videos every 5 minutes
    const interval = setInterval(() => {
      fetchVideos();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
        <div className="container">

          {/* ================= HEADER ================= */}

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">

        

              <h2 className="font-Outfit text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
                Watch Ranbhumi
                <br />

                <span className="text-black/35">
                  in action.
                </span>
              </h2>

              <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
                Explore our campus, meet our students and
                discover the experiences that make Ranbhumi
                different.
              </p>

            </div>

            {/* ================= YOUTUBE BUTTON ================= */}

            <a
              href="https://www.youtube.com/@ranbhumihisar4692"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 font-Poppins text-xs font-semibold text-white transition-all duration-300 hover:bg-black/80"
            >
              Visit YouTube

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* ================= LOADING ================= */}

          {loading && (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-black/40">
                Loading videos...
              </p>
            </div>
          )}

          {/* ================= ERROR ================= */}

          {!loading && error && (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-red-500">
                {error}
              </p>
            </div>
          )}

          {/* ================= NO VIDEOS ================= */}

          {!loading && !error && videos.length === 0 && (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-black/40">
                No long videos available.
              </p>
            </div>
          )}

          {/* ================= VIDEO SLIDER ================= */}

          {!loading && !error && videos.length > 0 && (
            <div className="relative mt-12 md:mt-16">

  <Swiper
  modules={[Navigation]}
  navigation={{
    prevEl: ".youtube-prev",
    nextEl: ".youtube-next",
  }}
  loop={videos.length > 2}
  centeredSlides={true}
  slidesPerView={1.15}
  spaceBetween={20}
  speed={700}
  grabCursor={true}
  breakpoints={{
    640: {
      slidesPerView: 1.1,
      spaceBetween: 20,
    },

    768: {
      slidesPerView: 1.1,
      spaceBetween: 24,
    },

    1024: {
      slidesPerView: 1.1,
      spaceBetween: 28,
    },

    1280: {
      slidesPerView: 1.4,
      spaceBetween: 30,
    },
  }}
  className="youtube-slider"
>
  {videos.map((video) => (
    <SwiperSlide key={video.id}>
      {({ isActive }) => (
        <button
          type="button"
          onClick={() => setSelectedVideo(video)}
          className={`group mx-auto block w-full text-left transition-all duration-700 ${
            isActive
              ? "scale-100 opacity-100"
              : "scale-[0.92] opacity-40"
          }`}
        >
          <div
            className="relative mx-auto  max-w-[1200px] overflow-hidden rounded-[1.5rem] bg-[#111] sm:h-[80vh]"
            
              
            
          >
            {/* VIDEO */}
            <div className="relative  overflow-hidden">
              <img
                src={video.thumbnail}
                alt={video.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/30" />

              {/* PLAY */}
              <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-primary shadow-glow transition-transform duration-300 group-hover:scale-110">
                <Play
                  size={19}
                  fill="currentColor"
                  className="ml-0.5"
                />
              </div>
            </div>

            {/* INFO */}
            <div className="h-[35%] bg-primary px-6 py-6 hidden">
              <div className="flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <h3 className="line-clamp-2 font-Outfit text-2xl font-semibold leading-tight text-white">
                    {video.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 font-Poppins text-sm leading-6 text-white/45">
                    {video.description}
                  </p>
                </div>

                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white sm:flex">
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </div>
          </div>
        </button>
      )}
    </SwiperSlide>
  ))}
</Swiper>

              {/* ================= ARROWS ================= */}

              <button
                type="button"
                aria-label="Previous video"
                className="youtube-prev absolute left-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-primary shadow-lg transition-all duration-300 hover:bg-accent sm:left-4 md:-left-5 md:h-12 md:w-12"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                aria-label="Next video"
                className="youtube-next absolute right-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-primary shadow-lg transition-all duration-300 hover:bg-accent sm:right-4 md:-right-5 md:h-12 md:w-12"
              >
                <ArrowRight size={18} />
              </button>

            </div>
          )}

    

        </div>
      </section>

      {/* =====================================================
          VIDEO MODAL
      ====================================================== */}

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >

          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
              className="absolute -right-1 -top-12 flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-accent"
            >
              <X size={18} />
            </button>

            {/* Video */}

            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">

              <div className="aspect-video">

                <iframe
                  className="sm:h-full w-full"
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

              </div>

            </div>

            {/* Modal Title */}

            <div className="mt-4">

              <h3 className="font-Outfit text-xl font-semibold text-white">
                {selectedVideo.title}
              </h3>

              <p className="mt-1 font-Poppins text-sm text-white/50">
                {selectedVideo.description}
              </p>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default YouTube;