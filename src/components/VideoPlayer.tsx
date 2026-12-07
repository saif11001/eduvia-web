interface VideoPlayerProps {
    url: string;
    title?: string;
    autoPlay?: boolean;
    onEnded?: () => void;
}

const isYouTube = (url: string) => url.startsWith("https://www.youtube.com/embed/");

const VideoPlayer = ({ url, title = "Lecture video", autoPlay = false, onEnded }: VideoPlayerProps) =>
    isYouTube(url) ? (
        <iframe
            key={url}
            src={autoPlay ? `${url}?autoplay=1` : url}
            title={title}
            className="w-full h-full"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
        />
    ) : (
        <video key={url} src={url} controls autoPlay={autoPlay} onEnded={onEnded} className="w-full h-full object-contain" />
    );

export default VideoPlayer;