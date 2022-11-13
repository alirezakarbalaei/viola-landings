import React from 'react'
import Container from "@mui/material/Container";
import styles from './infography.module.css'


function Infography() {
  return (
    <Container maxWidth="xl" sx={{ my: "70px",border:'1px solid black' }}>
        <div className={styles.infography_container} >


        <div className={styles.circle1} >
          <p className={styles.c1t1}>gkfdsgkl;fd;ghksdfg;gkhd;sfkh</p>
        </div>


        <div className={styles.circle2} >
          <p className={styles.c2t2} >kl;reghdfgdfgdfshgsdghergsdfgsdfghrs</p>
        </div>


        <div className={styles.circle3} >
        <p className={styles.c3t3} >ergkdfkgfkgdflgdfslga</p>
        </div>


        <div className={styles.circle4} >
          <h2>etyrtyh</h2>
        </div>


        </div>
    </Container>
  )
}

export default Infography