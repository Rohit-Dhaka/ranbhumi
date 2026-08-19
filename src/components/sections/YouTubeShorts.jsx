import { useEffect, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_HANDLE = "@ranbhumihisar4692";

const YouTubeShorts = () => {
  const [shorts, setShorts] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log("shorts", shorts);

  const fetchShorts = async () => {
    try {
      setError(null);

      // ==========================================
      // 1. Get channel + uploads playlist
      // ==========================================

      const channelUrl = new URL(
        "https://www.googleapis.com/youtube/v3/channels",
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
          "https://www.googleapis.com/youtube/v3/playlistItems",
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
        setShorts([]);
        return;
      }

      // ==========================================
      // 4. Get video details
      // ==========================================

      const videoDetails = [];

      // YouTube accepts max 50 IDs per request
      for (let i = 0; i < videoIds.length; i += 50) {
        const batch = videoIds.slice(i, i + 50);

        const videosUrl = new URL(
          "https://www.googleapis.com/youtube/v3/videos",
        );

        videosUrl.searchParams.set("part", "contentDetails,snippet");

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
      // 5. Convert ISO duration → seconds
      // ==========================================

      const parseDuration = (duration) => {
        const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

        if (!match) return 0;

        const hours = Number(match[1] || 0);
        const minutes = Number(match[2] || 0);
        const seconds = Number(match[3] || 0);

        return hours * 3600 + minutes * 60 + seconds;
      };

      // ==========================================
      // 6. Keep ALL short-form videos
      // ==========================================

      const shortVideos = videoDetails
        .filter((video) => {
          const duration = parseDuration(video.contentDetails.duration);

          return duration <= 180;
        })
        .map((video) => ({
          id: video.id,
          videoId: video.id,
          title: video.snippet.title,

          thumbnail:
            video.snippet.thumbnails?.maxres?.url ||
            video.snippet.thumbnails?.high?.url ||
            video.snippet.thumbnails?.medium?.url ||
            video.snippet.thumbnails?.default?.url,

          publishedAt: video.snippet.publishedAt,
        }));

      setShorts(shortVideos);
    } catch (error) {
      console.error("YouTube error:", error);
      setError("Unable to load YouTube Shorts");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Initial fetch + automatic refresh
  // ==========================================

  useEffect(() => {
    fetchShorts();

    // Check for new uploads every 5 minutes
    const interval = setInterval(
      () => {
        fetchShorts();
      },
      5 * 60 * 1000,
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32 relative">
        {/* ================= HEADER ================= */}

        <div className="container">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
           

              <h2 className="font-Outfit text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
                Ranbhumi in
                <br />
                <span className="text-black/35">short.</span>
              </h2>

              <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
                Discover campus moments, student experiences, events, and
                everyday life at Ranbhumi through our latest YouTube Shorts.
              </p>
            </div>

            {/* YouTube Button */}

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
        </div>

        {/* ================= LOADING ================= */}

        {loading && (
          <div className="container">
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-black/40">
                Loading Shorts...
              </p>
            </div>
          </div>
        )}

        {/* ================= ERROR ================= */}

        {!loading && error && (
          <div className="container">
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-red-500">{error}</p>
            </div>
          </div>
        )}

        {/* ================= EMPTY ================= */}

        {!loading && !error && shorts.length === 0 && (
          <div className="container">
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-Poppins text-sm text-black/40">
                No Shorts available.
              </p>
            </div>
          </div>
        )}

        {/* ================= SWIPER ================= */}

        {!loading && !error && shorts.length > 0 && (
          <div className="relative">
            <Swiper
              modules={[Autoplay]}
              loop={shorts.length > 5}
              grabCursor={true}
              speed={5000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                stopOnLastSlide: false,
              }}
              breakpoints={{
                320: {
                  slidesPerView: 1.4,
                  spaceBetween: 14,
                },

                480: {
                  slidesPerView: 2.1,
                  spaceBetween: 16,
                },

                640: {
                  slidesPerView: 2.8,
                  spaceBetween: 18,
                },

                768: {
                  slidesPerView: 3.4,
                  spaceBetween: 20,
                },

                1024: {
                  slidesPerView: 4.2,
                  spaceBetween: 22,
                },

                1280: {
                  slidesPerView: 5,
                  spaceBetween: 24,
                },
              }}
              className="!overflow-visible"
            >
              {shorts.map((short) => (
                <SwiperSlide key={short.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(short)}
                    className="group block w-full text-left"
                  >
                    <div className="relative overflow-hidden rounded-[1.5rem] bg-black">
                      <div className="relative aspect-[9/14] overflow-hidden">
                        {/* Thumbnail */}

                        <img
                          src={short.thumbnail}
                          alt={short.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Gradient */}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        {/* Label */}

                        <div className="absolute left-4 top-4">
                          {/* <span className="rounded-full bg-black/30 px-2.5 py-1 font-Poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                            YouTube Short
                          </span> */}
                        </div>

                        {/* Content */}

                        <div className="absolute bottom-0 left-0 right-0 p-5 flex justify-between items-end">
                          <h3 className="font-Outfit text-md font-semibold leading-tight text-white line-clamp-4   w-[80%]">
                            {short.title}
                          </h3>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary">
                            <Play size={13} fill="currentColor" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {/* ================= BOTTOM CTA ================= */}

       
      </section>

      {/* ================= VIDEO MODAL ================= */}

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className=" w-full max-w-[420px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}

            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
              className="absolute  top-5 right-5  z-10 flex h-9 w-9 items-center justify-center rounded-full bg-red text-black transition-colors bg-accent"
            >
              <X size={18} />
            </button>

            {/* YouTube Short */}

            <div className="overflow-hidden rounded-xl bg-black shadow-2xl h-[96vh] ">
              <div className="aspect-[9/16]">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default YouTubeShorts;
