import Plyr from "plyr-react"
import "plyr-react/plyr.css"

const plyrProps = {
  source: {
    type: "video",
    sources: [
      {
        src:
          "/assets/dummyMedia/1.mp4"
      }
    ]
  }, // https://github.com/sampotts/plyr#the-source-setter
  options: {
    seekTime: 5,
    ratio: "16:9",
    fullscreen: {
      enabled: true,
      fallback: true,
      iosNative: true,
      container: false,
      settings:false
    }
  }, // https://github.com/sampotts/plyr#options
  // Direct props for inner video tag (mdn.io/video)
}

function VideoSection() {
  return <Plyr {...plyrProps} />
}

export default VideoSection