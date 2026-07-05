import React from 'react'
import PLayVideo from '../Components/PlayVideo/PLayVideo'
import Recomended from '../Components/Recomended/Recomended'
import { useParams } from 'react-router-dom'

function Video() {

    const { categoryId, videoId } = useParams()

  return (
    <>
        <div className='flex gap-x-[20px]'>
            <PLayVideo videoId={videoId} />
            <Recomended/>
        </div>
    </>
  )
}

export default Video