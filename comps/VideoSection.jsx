import Plyr from "plyr-react"
import "plyr-react/plyr.css"
import Box from "@mui/material/Box"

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

const videoContainer = {
  display:'none'
}

function VideoSection() {
  return (
    <Box sx={{position:'relative',overflow:"hidden",borderRadius:'24px',boxShadow:"2px 2px 6px 1px #333"}}>
      <Plyr {...plyrProps} />
    </Box>
  )
}

export default VideoSection