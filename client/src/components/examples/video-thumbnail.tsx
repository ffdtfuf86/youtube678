import { VideoThumbnail } from "../video-thumbnail";

export default function VideoThumbnailExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4 max-w-2xl">
      <VideoThumbnail
        peerId="peer1"
        displayName="Alex Johnson"
        isMuted={false}
        isCameraOff={false}
        onMuteToggle={() => console.log("Mute toggled for peer1")}
      />
      <VideoThumbnail
        peerId="peer2"
        displayName="Priya Sharma"
        isMuted={true}
        isCameraOff={false}
        onMuteToggle={() => console.log("Mute toggled for peer2")}
        isActiveSpeaker={true}
      />
      <VideoThumbnail
        peerId="peer3"
        displayName="John Smith"
        isMuted={false}
        isCameraOff={true}
        onMuteToggle={() => console.log("Mute toggled for peer3")}
      />
    </div>
  );
}
