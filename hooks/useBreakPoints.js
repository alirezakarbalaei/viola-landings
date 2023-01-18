import {useState} from 'react'
import { useTheme, useMediaQuery } from '@mui/material'


export const useBreakPoints = () => {
    const currentBreakPoint = useTheme()
    let lessThanMd = useMediaQuery(currentBreakPoint.breakpoints.down('md'))
    
    //these are single brealpoints collection states
    const [xs, setXs] = useState(null)
    const [sm, setSm] = useState(null)
    const [md, setMd] = useState(null)
    const [lg, setLg] = useState(null)
    
    //these are between breakpoints collection states
    const [xsSm , setXsSm] = useState(useMediaQuery(currentBreakPoint.breakpoints.between('xs','sm')))
    const [smMd, setSmMd] = useState(useMediaQuery(currentBreakPoint.breakpoints.between('sm','md')))
    const [mdLg, setMdLg] = useState(useMediaQuery(currentBreakPoint.breakpoints.between('md','lg')))
    const [lgXl, setLgXl] = useState(useMediaQuery(currentBreakPoint.breakpoints.up('lg')))

    return {smMd}   
}



