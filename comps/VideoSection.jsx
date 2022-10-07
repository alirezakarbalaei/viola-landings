import Plyr from "plyr-react"
import "plyr-react/plyr.css"

const plyrProps = {
  source: '/dummyMedia/1.mp4', // https://github.com/sampotts/plyr#the-source-setter
  options: undefined, // https://github.com/sampotts/plyr#options
  // Direct props for inner video tag (mdn.io/video)
}

function VideoSection() {
  return <Plyr {...plyrProps} />
}

export default VideoSection