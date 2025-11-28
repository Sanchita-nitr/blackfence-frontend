export default function VideoPlayer({ src }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {!playing && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer rounded-lg"
          onClick={() => setPlaying(true)}
        >
          <svg
            className="w-16 h-16 text-white drop-shadow-lg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <polygon points="5,3 19,12 5,21" />
          </svg>
        </div>
      )}

      <video
        src={src}
        controls={playing}
        autoPlay={playing}
        className="w-full rounded-lg border"
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}
